import { useRef, type KeyboardEvent } from 'react';
import { CheckCheck, Loader2, Play, RotateCcw, Terminal, Trash2 } from 'lucide-react';
import type { EngineStatus } from '../lib/pyodideEngine';
import type { ExecutionResult } from '../types/curriculum';

interface EditorConsolePanelProps {
  code: string;
  onChangeCode: (nextCode: string) => void;
  onResetCode: () => void;
  onRunCode: () => void;
  onEvaluateTests: () => void;
  onClearConsole: () => void;
  engineStatus: EngineStatus;
  engineError: string | null;
  onRetryEngine: () => void;
  isRunning: boolean;
  isEvaluating: boolean;
  execution: ExecutionResult | null;
  isPredictMode?: boolean;
}

export function EditorConsolePanel({
  code,
  onChangeCode,
  onResetCode,
  onRunCode,
  onEvaluateTests,
  onClearConsole,
  engineStatus,
  engineError,
  onRetryEngine,
  isRunning,
  isEvaluating,
  execution,
}: EditorConsolePanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  const lineCount = Math.max(12, code.split('\n').length);
  const engineReady = engineStatus === 'ready';
  const busy = isRunning || isEvaluating || !engineReady;

  const syncScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    // Ctrl/Cmd + Enter executes code
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!busy) {
        onRunCode();
      }
      return;
    }

    // Tab inserts 4 spaces; Shift+Tab removes up to 4 leading spaces on current line
    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) {
        const lineStart = code.lastIndexOf('\n', start - 1) + 1;
        const linePrefix = code.slice(lineStart, lineStart + 4);
        let removeCount = 0;
        while (removeCount < linePrefix.length && linePrefix[removeCount] === ' ') {
          removeCount++;
        }
        if (removeCount > 0) {
          const next = code.slice(0, lineStart) + code.slice(lineStart + removeCount);
          onChangeCode(next);
          requestAnimationFrame(() => {
            if (textareaRef.current) {
              const newPos = Math.max(lineStart, start - removeCount);
              textareaRef.current.selectionStart = newPos;
              textareaRef.current.selectionEnd = Math.max(lineStart, end - removeCount);
            }
          });
        }
      } else {
        const next = code.slice(0, start) + '    ' + code.slice(end);
        onChangeCode(next);
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            textareaRef.current.selectionStart = start + 4;
            textareaRef.current.selectionEnd = start + 4;
          }
        });
      }
      return;
    }

    // Auto-indent on Enter
    if (e.key === 'Enter') {
      const lineStart = code.lastIndexOf('\n', start - 1) + 1;
      const currentLine = code.slice(lineStart, start);
      const indentMatch = currentLine.match(/^(\s*)/);
      const baseIndent = indentMatch ? indentMatch[1] : '';
      const extraIndent = currentLine.trimEnd().endsWith(':') ? '    ' : '';
      const insertion = `\n${baseIndent}${extraIndent}`;
      e.preventDefault();
      const next = code.slice(0, start) + insertion + code.slice(end);
      onChangeCode(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          const cursor = start + insertion.length;
          textareaRef.current.selectionStart = cursor;
          textareaRef.current.selectionEnd = cursor;
        }
      });
    }
  };

  return (
    <section
      aria-label="Editor de código Python y consola"
      className="flex h-full min-h-0 flex-col bg-[#0D1117]"
    >
      {/* Editor Toolbar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#1E2634] bg-[#111620] px-4 py-2.5 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-mono text-xs font-medium text-[#CBD5E1] whitespace-nowrap">
            main.py
          </span>
          <button
            type="button"
            onClick={onResetCode}
            title="Restablecer código inicial"
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-[#8B98AB] hover:bg-[#1A2232] hover:text-[#E6EDF3] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Restablecer</span>
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onRunCode}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2C384D] bg-[#161E2E] px-3.5 py-1.5 text-xs font-medium text-[#E6EDF3] hover:bg-[#1F2A3F] transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            {isRunning ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            )}
            <span>Ejecutar</span>
          </button>

          <button
            type="button"
            onClick={onEvaluateTests}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-500 transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            {isEvaluating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>Evaluar Tests</span>
          </button>
        </div>
      </div>

      {/* Monospace Code Editor with synchronized line numbers */}
      <div className="relative flex flex-1 min-h-[240px] overflow-hidden bg-[#0D1117]">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-12 shrink-0 overflow-hidden border-r border-[#1A2230] bg-[#0B0E14] py-4 pr-3 text-right font-mono text-[13px] leading-[1.65] text-[#4E5B70] select-none tabular-nums"
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChangeCode(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={syncScroll}
          aria-label="Editor de código Python"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          className="code-input flex-1 resize-none overflow-auto bg-transparent px-4 py-4 font-mono text-[13.5px] leading-[1.65] text-[#E6EDF3] caret-blue-400 focus:outline-none whitespace-pre"
        />
      </div>

      {/* Bottom Output Console */}
      <div
        aria-label="Consola de salida de Python"
        data-testid="python-console"
        className="flex h-52 sm:h-56 shrink-0 flex-col border-t border-[#1E2634] bg-[#080B10]"
      >
        <div className="flex items-center justify-between border-b border-[#171E2B] px-4 py-2 shrink-0">
          <div className="flex items-center gap-2 text-xs font-medium text-[#9BA7B8]">
            <Terminal className="h-3.5 w-3.5 text-[#6E7C91]" aria-hidden="true" />
            <span>Consola Python</span>
            {execution && (
              <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                · {execution.durationMs} ms
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClearConsole}
            disabled={!execution}
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-[#7D8A9E] hover:bg-[#131924] hover:text-[#CBD5E1] disabled:opacity-40 transition-colors"
          >
            <Trash2 className="h-3 w-3" aria-hidden="true" />
            <span>Limpiar</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed">
          {engineStatus === 'loading' && (
            <div className="flex items-center gap-2 text-amber-300/90">
              <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />
              <span>Cargando motor Python... (Pyodide WebAssembly)</span>
            </div>
          )}

          {engineStatus === 'error' && (
            <div className="space-y-2 text-rose-300">
              <p>{engineError || 'No se pudo inicializar el motor Python.'}</p>
              <button
                type="button"
                onClick={onRetryEngine}
                className="rounded border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-200 hover:bg-rose-500/20"
              >
                Reintentar carga de Pyodide
              </button>
            </div>
          )}

          {engineStatus === 'ready' && !execution && (
            <p className="text-[#5C697E]">
              Pulsa «Ejecutar» (Ctrl+Enter) para correr Python real o «Evaluar Tests» para verificar tu solución. Usa Tab para indentar 4 espacios.
            </p>
          )}

          {execution && (
            <div className="space-y-3">
              {execution.stdout && (
                <pre className="whitespace-pre-wrap break-words text-[#E6EDF3]">{execution.stdout}</pre>
              )}

              {execution.stderr && (
                <pre className="whitespace-pre-wrap break-words text-amber-300">{execution.stderr}</pre>
              )}

              {execution.error && (
                <div className="space-y-1">
                  <p className="font-sans text-[11px] font-semibold text-rose-400">Error real de Python</p>
                  <pre className="whitespace-pre-wrap break-words text-rose-300">{execution.error}</pre>
                </div>
              )}

              {!execution.stdout && !execution.stderr && !execution.error && (
                <p className="text-[#6E7C91]">(Ejecución completada sin salida en print)</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
