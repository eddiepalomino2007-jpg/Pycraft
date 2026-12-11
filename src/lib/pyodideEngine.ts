import type { EvaluationResult, ExecutionResult, PracticeItem, TestResult } from '../types/curriculum';

export type EngineStatus = 'idle' | 'loading' | 'ready' | 'error';

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (key: string, value: unknown) => void;
    delete: (key: string) => void;
  };
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

let pyodideInstance: PyodideInstance | null = null;
let loadPromise: Promise<PyodideInstance> | null = null;

function injectPyodideScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Pyodide solo está disponible en el navegador.'));
      return;
    }
    if (typeof window.loadPyodide === 'function') {
      resolve();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-pycraft-pyodide="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => reject(new Error('No se pudo descargar el script de Pyodide desde el CDN.')),
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = PYODIDE_SCRIPT_URL;
    script.async = true;
    script.dataset.pycraftPyodide = 'true';
    script.onload = () => resolve();
    script.onerror = () =>
      reject(new Error('No se pudo cargar Pyodide desde el CDN. Verifica tu conexión a internet.'));
    document.head.appendChild(script);
  });
}

export async function ensurePyodideLoaded(): Promise<PyodideInstance> {
  if (pyodideInstance) return pyodideInstance;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    await injectPyodideScript();
    if (typeof window.loadPyodide !== 'function') {
      throw new Error('window.loadPyodide no se inicializó correctamente.');
    }
    const instance = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
    pyodideInstance = instance;
    return instance;
  })().catch((err) => {
    loadPromise = null;
    throw err;
  });

  return loadPromise;
}

const PYTHON_EXEC_HARNESS = `
import io
import json
import sys
import traceback

def __pycraft_format_exception(exc):
    tb_lines = traceback.format_exception(type(exc), exc, exc.__traceback__)
    cleaned = []
    skip_internal = True
    for line in tb_lines:
        if 'File "main.py"' in line:
            skip_internal = False
        if not skip_internal or line.startswith(type(exc).__name__):
            cleaned.append(line)
    if not cleaned:
        return "".join(tb_lines).strip()
    return "".join(cleaned).strip()

def __pycraft_run_code(user_code):
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    old_stdout, old_stderr = sys.stdout, sys.stderr
    sys.stdout, sys.stderr = stdout_buf, stderr_buf
    namespace = {"__name__": "__main__"}
    error_text = None
    try:
        compiled = compile(user_code, "main.py", "exec")
        exec(compiled, namespace)
    except Exception as exc:
        error_text = __pycraft_format_exception(exc)
    finally:
        sys.stdout, sys.stderr = old_stdout, old_stderr
    return json.dumps({
        "stdout": stdout_buf.getvalue(),
        "stderr": stderr_buf.getvalue(),
        "error": error_text,
    })

def __pycraft_evaluate(user_code, tests_json, prediction_text):
    tests = json.loads(tests_json)
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    old_stdout, old_stderr = sys.stdout, sys.stderr
    sys.stdout, sys.stderr = stdout_buf, stderr_buf
    namespace = {"__name__": "__main__"}
    exec_error = None
    try:
        compiled = compile(user_code, "main.py", "exec")
        exec(compiled, namespace)
    except Exception as exc:
        exec_error = __pycraft_format_exception(exc)
    finally:
        sys.stdout, sys.stderr = old_stdout, old_stderr

    actual_stdout = stdout_buf.getvalue()
    results = []

    if exec_error is not None:
        short_err = exec_error.splitlines()[-1] if exec_error.splitlines() else exec_error
        for t in tests:
            results.append({
                "id": t["id"],
                "name": t["name"],
                "description": t["description"],
                "passed": False,
                "expected": "Ejecución sin errores" if t.get("hidden") else t.get("expectedDisplay") or t["expectedExpr"],
                "actual": short_err,
                "hidden": bool(t.get("hidden", False)),
                "error": short_err,
            })
        return json.dumps({
            "stdout": actual_stdout,
            "stderr": stderr_buf.getvalue(),
            "error": exec_error,
            "tests": results,
            "allPassed": False,
        })

    namespace["__prediction__"] = prediction_text
    namespace["__actual_stdout__"] = actual_stdout

    all_passed = True
    for t in tests:
        hidden = bool(t.get("hidden", False))
        try:
            expected_val = eval(t["expectedExpr"], namespace)
            actual_val = eval(t["actualExpr"], namespace)
            passed = (actual_val == expected_val) and (type(actual_val) is type(expected_val) or (isinstance(actual_val, (int, float)) and isinstance(expected_val, (int, float)) and not isinstance(actual_val, bool) and not isinstance(expected_val, bool)))
            if not passed:
                all_passed = False
            results.append({
                "id": t["id"],
                "name": t["name"],
                "description": t["description"],
                "passed": bool(passed),
                "expected": "(Caso borde oculto)" if hidden and not passed else repr(expected_val),
                "actual": "(No cumple el caso borde)" if hidden and not passed else repr(actual_val),
                "hidden": hidden,
            })
        except Exception as exc:
            all_passed = False
            short_err = f"{type(exc).__name__}: {exc}"
            results.append({
                "id": t["id"],
                "name": t["name"],
                "description": t["description"],
                "passed": False,
                "expected": "(Caso borde oculto)" if hidden else t.get("expectedDisplay") or t["expectedExpr"],
                "actual": short_err,
                "hidden": hidden,
                "error": short_err,
            })

    return json.dumps({
        "stdout": actual_stdout,
        "stderr": stderr_buf.getvalue(),
        "error": None,
        "tests": results,
        "allPassed": all_passed,
    })
`;

let harnessInstalled = false;

async function getReadyPyodide(): Promise<PyodideInstance> {
  const py = await ensurePyodideLoaded();
  if (!harnessInstalled) {
    await py.runPythonAsync(PYTHON_EXEC_HARNESS);
    harnessInstalled = true;
  }
  return py;
}

export async function runPythonCode(code: string): Promise<ExecutionResult> {
  const start = performance.now();
  const py = await getReadyPyodide();
  py.globals.set('__pycraft_user_code', code);
  try {
    const raw = (await py.runPythonAsync('__pycraft_run_code(__pycraft_user_code)')) as string;
    const parsed = JSON.parse(raw) as { stdout: string; stderr: string; error: string | null };
    return {
      stdout: parsed.stdout,
      stderr: parsed.stderr,
      error: parsed.error,
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  } finally {
    py.globals.delete('__pycraft_user_code');
  }
}

export async function evaluatePythonTests(
  item: PracticeItem,
  userCode: string,
  predictionText: string = ''
): Promise<EvaluationResult> {
  const start = performance.now();
  const py = await getReadyPyodide();
  const codeToRun = item.kind === 'predict' ? item.starterCode : userCode;
  py.globals.set('__pycraft_user_code', codeToRun);
  py.globals.set('__pycraft_tests_json', JSON.stringify(item.tests));
  py.globals.set('__pycraft_prediction', predictionText);
  try {
    const raw = (await py.runPythonAsync(
      '__pycraft_evaluate(__pycraft_user_code, __pycraft_tests_json, __pycraft_prediction)'
    )) as string;
    const parsed = JSON.parse(raw) as {
      stdout: string;
      stderr: string;
      error: string | null;
      tests: TestResult[];
      allPassed: boolean;
    };
    return {
      stdout: parsed.stdout,
      stderr: parsed.stderr,
      error: parsed.error,
      tests: parsed.tests,
      allPassed: parsed.allPassed,
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  } finally {
    py.globals.delete('__pycraft_user_code');
    py.globals.delete('__pycraft_tests_json');
    py.globals.delete('__pycraft_prediction');
  }
}
