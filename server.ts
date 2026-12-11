import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

interface FailedTestSummary {
  name: string;
  expected?: string;
  actual?: string;
  error?: string;
  hidden?: boolean;
}

interface TutorRequestBody {
  title?: string;
  concept?: string;
  statement?: string;
  rules?: string[];
  userCode?: string;
  errorOutput?: string;
  stdout?: string;
  failedTests?: FailedTestSummary[];
  prediction?: string;
}

const TUTOR_SYSTEM_INSTRUCTION = `Eres el Tutor Conceptual de PyCraft, una plataforma seria de aprendizaje práctico de Python.
Reglas estrictas e inquebrantables:
1. NUNCA entregues la solución completa ni escribas el código corregido ni fragmentos listos para copiar y pegar.
2. Responde SIEMPRE en español neutro, claro, técnico y conciso (máximo 3 a 4 oraciones cortas, sin listas largas ni saludos innecesarios).
3. Explica brevemente la causa conceptual del error de Python o del fallo en los tests (por ejemplo: tipos incompatibles, precedencia de operadores, mutabilidad, división por cero, falta de normalización o caso borde no cubierto).
4. Termina con UNA pregunta guía o dirección concreta que ayude al estudiante a deducir la corrección por sí mismo.
5. Si algún test fallido está marcado como oculto, no reveles sus datos de entrada exactos; solo orienta hacia el tipo de caso borde conceptual que debe contemplar.`;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.post('/api/tutor', async (req, res) => {
  try {
    const body = (req.body || {}) as TutorRequestBody;
    const title = typeof body.title === 'string' ? body.title.slice(0, 200) : 'Ejercicio de Python';
    const statement = typeof body.statement === 'string' ? body.statement.slice(0, 2000) : '';
    const userCode = typeof body.userCode === 'string' ? body.userCode.slice(0, 6000) : '';
    const errorOutput = typeof body.errorOutput === 'string' ? body.errorOutput.slice(0, 2000) : '';
    const stdout = typeof body.stdout === 'string' ? body.stdout.slice(0, 1000) : '';
    const prediction = typeof body.prediction === 'string' ? body.prediction.slice(0, 500) : '';
    const rules = Array.isArray(body.rules) ? body.rules.slice(0, 10).map((r) => String(r).slice(0, 300)) : [];
    const failedTests = Array.isArray(body.failedTests) ? body.failedTests.slice(0, 6) : [];

    if (!statement && !userCode) {
      res.status(400).json({ error: 'Faltan el enunciado y el código para analizar.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'El Tutor IA requiere una clave GEMINI_API_KEY configurada en Settings > Secrets para analizar tu código.',
      });
      return;
    }

    const failedTestsBlock =
      failedTests.length > 0
        ? failedTests
            .map((t) => {
              if (t.hidden) {
                return `- Test oculto "${t.name}": falló${t.error ? ` (${t.error})` : ''}.`;
              }
              return `- Test "${t.name}": esperado=${t.expected ?? 'N/A'} | obtenido=${t.actual ?? 'N/A'}${t.error ? ` | error=${t.error}` : ''}`;
            })
            .join('\n')
        : 'Ningún test específico fallido reportado.';

    const prompt = [
      `Ejercicio: ${title}`,
      body.concept ? `Concepto: ${String(body.concept).slice(0, 300)}` : '',
      `Enunciado:\n${statement}`,
      rules.length > 0 ? `Reglas y casos borde:\n- ${rules.join('\n- ')}` : '',
      prediction ? `Predicción escrita por el estudiante:\n${prediction}` : '',
      `Código actual del estudiante:\n\`\`\`python\n${userCode}\n\`\`\``,
      stdout ? `Salida estándar obtenida:\n${stdout}` : '',
      errorOutput ? `Error real de Python:\n${errorOutput}` : 'Sin excepción de Python.',
      `Resumen de tests fallidos:\n${failedTestsBlock}`,
      'Da una única pista conceptual breve sin dar la solución ni escribir código corregido.',
    ]
      .filter(Boolean)
      .join('\n\n');

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const hint = (response.text ?? '').trim();
    if (!hint) {
      res.status(502).json({ error: 'El tutor no devolvió una pista utilizable. Intenta de nuevo.' });
      return;
    }

    res.json({ hint });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error desconocido al consultar Gemini.';
    const status =
      message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')
        ? 403
        : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;

    if (status === 403) {
      res.status(403).json({
        error: 'La clave de Gemini no es válida o no tiene permisos. Revisa Settings > Secrets.',
      });
      return;
    }
    if (status === 429) {
      res.status(429).json({
        error: 'Se alcanzó el límite temporal de consultas del Tutor IA. Espera unos segundos e inténtalo de nuevo.',
      });
      return;
    }

    res.status(500).json({
      error: `No se pudo obtener la pista del Tutor IA: ${message}`,
    });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PyCraft server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start PyCraft server:', err);
  process.exit(1);
});
