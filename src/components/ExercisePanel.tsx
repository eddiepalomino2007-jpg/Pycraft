import { useState, useEffect } from 'react';
import { Check, ChevronDown, ChevronRight, EyeOff, Layers } from 'lucide-react';
import type { EvaluationResult, PracticeItem } from '../types/curriculum';
import { TutorPanel } from './TutorPanel';

interface ExercisePanelProps {
  item: PracticeItem;
  isCompleted: boolean;
  prediction: string;
  predictionWarning: string | null;
  onChangePrediction: (val: string) => void;
  evaluation: EvaluationResult | null;
  tutorHint: string | null;
  tutorError: string | null;
  tutorLoading: boolean;
  hasFailure: boolean;
  onAskTutor: () => void;
  onNextItem?: () => void;
  hasNextItem?: boolean;
}

export function ExercisePanel({
  item,
  isCompleted,
  prediction,
  predictionWarning,
  onChangePrediction,
  evaluation,
  tutorHint,
  tutorError,
  tutorLoading,
  hasFailure,
  onAskTutor,
  onNextItem,
  hasNextItem,
}: ExercisePanelProps) {
  const [hintsOpen, setHintsOpen] = useState(false);

  // Collapse architecture hints when switching business case
  useEffect(() => {
    setHintsOpen(false);
  }, [item.id]);

  const passedCount = evaluation ? evaluation.tests.filter((t) => t.passed).length : 0;

  return (
    <section
      aria-label="Enunciado y resultados de tests"
      className="flex h-full flex-col overflow-y-auto bg-[#0B0E14] px-5 py-6 sm:px-6 lg:border-r lg:border-[#1E2634]"
    >
      <div className="space-y-6 pb-8">
        {/* Header metadata — zero-pill unboxed typography */}
        <header className="space-y-2 border-b border-[#1E2634] pb-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#7D8A9E]">
            <span className="font-mono text-[#A5B2C4]">{item.code}</span>
            <span aria-hidden="true">·</span>
            <span>{item.kindLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{item.difficulty}</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Completado</span>
                </span>
              </>
            )}
          </div>
          <h1 className="text-[21px] font-semibold tracking-tight text-[#F0F6FC] leading-snug [text-wrap:balance]">
            {item.title}
          </h1>
        </header>

        {/* Business Context (Business Cases only) */}
        {item.businessContext && (
          <div className="rounded-lg border border-[#1E2634] bg-[#10151F] p-4 space-y-1.5">
            <h2 className="text-xs font-semibold text-blue-300">Contexto empresarial</h2>
            <p className="text-[14px] leading-relaxed text-[#C7D2E0]">{item.businessContext}</p>
          </div>
        )}

        {/* Micro-explanation */}
        <div className="space-y-1.5">
          <h2 className="text-xs font-semibold text-[#8B98AB]">Concepto: {item.conceptTitle}</h2>
          <p className="text-[14px] leading-relaxed text-[#BCC7D6]">{item.microExplanation}</p>
        </div>

        {/* Challenge Statement */}
        <div className="space-y-1.5">
          <h2 className="text-xs font-semibold text-[#8B98AB]">Enunciado del reto</h2>
          <p className="text-[14.5px] leading-relaxed text-[#E6EDF3]">{item.statement}</p>
        </div>

        {/* Rules & Edge Cases */}
        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-[#8B98AB]">Reglas y casos borde</h2>
          <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#B6C2D2]">
            {item.rules.map((rule, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-[#64748B] mt-0.5 tabular-nums select-none">
                  {index + 1}.
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Predict Output Input (only for 'predict' exercise) */}
        {item.kind === 'predict' && (
          <div className="rounded-lg border border-[#243247] bg-[#10151F] p-4 space-y-2.5">
            <label htmlFor="prediction-input" className="block text-xs font-semibold text-[#E6EDF3]">
              Tu predicción exacta de salida
            </label>
            <input
              id="prediction-input"
              type="text"
              value={prediction}
              onChange={(e) => onChangePrediction(e.target.value)}
              placeholder="Ej. 20|2|18.0"
              spellCheck={false}
              autoComplete="off"
              className="w-full rounded-md border border-[#2C384D] bg-[#0B0E14] px-3 py-2 font-mono text-sm text-[#F0F6FC] placeholder:text-[#4E5B70] focus:border-blue-500 focus:outline-none"
            />
            {predictionWarning ? (
              <p role="alert" className="text-xs text-amber-300">
                {predictionWarning}
              </p>
            ) : (
              <p className="text-xs text-[#7D8A9E]">
                Escribe exactamente lo que imprimirá <code className="text-[#C7D2E0]">print(...)</code> y pulsa «Evaluar Tests».
              </p>
            )}
          </div>
        )}

        {/* Collapsible Architecture Hints (Business Cases only) */}
        {item.architectureHints && item.architectureHints.length > 0 && (
          <div className="rounded-lg border border-[#1E2634] bg-[#0F141D] overflow-hidden">
            <button
              type="button"
              onClick={() => setHintsOpen((prev) => !prev)}
              aria-expanded={hintsOpen}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-[#DCE6F2] hover:bg-[#141B27] transition-colors focus-visible:outline-2 focus-visible:outline-blue-500"
            >
              <span className="inline-flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>Pistas de arquitectura ({item.architectureHints.length})</span>
              </span>
              {hintsOpen ? (
                <ChevronDown className="h-4 w-4 text-[#7D8A9E]" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4 text-[#7D8A9E]" aria-hidden="true" />
              )}
            </button>

            {hintsOpen && (
              <div className="border-t border-[#1E2634] px-4 py-3.5 space-y-3">
                {item.architectureHints.map((hint, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="text-xs font-semibold text-[#E6EDF3]">{hint.title}</p>
                    <p className="text-xs leading-relaxed text-[#9BA7B8]">{hint.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Automated Tests Section */}
        <div className="space-y-3 pt-2 border-t border-[#1E2634]" data-testid="tests-panel">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#E6EDF3]">Tests automáticos</h2>
            <span className="font-mono text-xs text-[#8B98AB] tabular-nums">
              {evaluation
                ? `${passedCount}/${evaluation.tests.length} aprobados`
                : `${item.tests.length} tests configurados`}
            </span>
          </div>

          {evaluation?.allPassed && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-500/30 bg-emerald-950/25 px-4 py-3"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Todos los tests pasaron correctamente. Progreso guardado.</span>
              </div>
              {hasNextItem && onNextItem && (
                <button
                  type="button"
                  onClick={onNextItem}
                  className="rounded-md bg-emerald-600/20 border border-emerald-500/40 px-3 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-600/30 transition-colors whitespace-nowrap"
                >
                  Siguiente reto
                </button>
              )}
            </div>
          )}

          <ul className="space-y-2.5">
            {item.tests.map((testDef) => {
              const result = evaluation?.tests.find((t) => t.id === testDef.id);
              const status = !result ? 'pending' : result.passed ? 'passed' : 'failed';

              return (
                <li
                  key={testDef.id}
                  className={`rounded-lg border p-3.5 space-y-2 ${
                    status === 'passed'
                      ? 'border-emerald-500/25 bg-[#0E1716]'
                      : status === 'failed'
                        ? 'border-rose-500/30 bg-[#191014]'
                        : 'border-[#1E2634] bg-[#10151F]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-medium text-[#E6EDF3] leading-snug flex items-center gap-1.5">
                        {testDef.hidden && (
                          <EyeOff className="h-3.5 w-3.5 text-[#7D8A9E] shrink-0" aria-hidden="true" />
                        )}
                        <span>{testDef.name}</span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#8B98AB]">{testDef.description}</p>
                    </div>

                    <span
                      className={`inline-flex items-center font-mono text-xs font-medium whitespace-nowrap shrink-0 ${
                        status === 'passed'
                          ? 'text-emerald-400'
                          : status === 'failed'
                            ? 'text-rose-400'
                            : 'text-[#64748B]'
                      }`}
                    >
                      {status === 'passed' && '✓ Pasó'}
                      {status === 'failed' && '✗ Falló'}
                      {status === 'pending' && 'Pendiente'}
                    </span>
                  </div>

                  {result && !result.passed && (
                    <div className="grid grid-cols-1 gap-2 pt-2 border-t border-white/5 text-xs font-mono">
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-sans text-[#8B98AB]">Esperado</span>
                        <pre className="overflow-x-auto rounded bg-[#0B0E14] px-2.5 py-1.5 text-emerald-300/90 whitespace-pre-wrap break-words">
                          {result.expected}
                        </pre>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-sans text-[#8B98AB]">Obtenido</span>
                        <pre className="overflow-x-auto rounded bg-[#0B0E14] px-2.5 py-1.5 text-rose-300 whitespace-pre-wrap break-words">
                          {result.actual}
                        </pre>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Conceptual AI Tutor */}
        <TutorPanel
          hint={tutorHint}
          error={tutorError}
          loading={tutorLoading}
          canAsk={true}
          hasFailure={hasFailure}
          onAskTutor={onAskTutor}
        />
      </div>
    </section>
  );
}
