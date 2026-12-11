import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import type { FailureRecord, PracticeItem } from '../types/curriculum';

interface ReviewMistakesViewProps {
  failedItems: PracticeItem[];
  failureRecords: Record<string, FailureRecord>;
  onOpenItem: (item: PracticeItem) => void;
  onReturnToPractice: () => void;
}

export function ReviewMistakesView({
  failedItems,
  failureRecords,
  onOpenItem,
  onReturnToPractice,
}: ReviewMistakesViewProps) {
  return (
    <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E2634] pb-5">
          <div>
            <p className="text-xs text-[#7D8A9E]">Repetición espaciada · Guardado en localStorage</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#F0F6FC]">
              Repasar fallos
            </h1>
            <p className="mt-1.5 text-sm text-[#9BA7B8]">
              Cada reto que falle tests o lance un error se registra aquí hasta que logres aprobarlo al 100%.
            </p>
          </div>
          <span className="font-mono text-xs text-[#8B98AB] tabular-nums">
            {failedItems.length} {failedItems.length === 1 ? 'pendiente' : 'pendientes'}
          </span>
        </div>

        {failedItems.length === 0 ? (
          <div className="rounded-lg border border-[#1E2634] bg-[#10151F] p-10 text-center space-y-4">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base font-semibold text-[#E6EDF3]">Sin fallos pendientes</h2>
              <p className="mx-auto max-w-md text-sm text-[#8B98AB]">
                Tu bandeja de repaso está limpia. Cuando evalúes un ejercicio o caso de negocio y falle algún test, aparecerá aquí con su último diagnóstico.
              </p>
            </div>
            <button
              type="button"
              onClick={onReturnToPractice}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <span>Ir a Ruta Básica</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-[#1E2634] rounded-lg border border-[#1E2634] bg-[#10151F]">
            {failedItems.map((item) => {
              const record = failureRecords[item.id];
              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#7D8A9E]">
                      <span className="font-mono text-[#A5B2C4]">{item.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.section === 'basic' ? 'Ruta Básica' : 'Casos de Negocio'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.kindLabel}</span>
                      {record && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {record.attempts} {record.attempts === 1 ? 'intento fallido' : 'intentos fallidos'}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="text-[15px] font-semibold text-[#F0F6FC]">{item.title}</h2>
                    {record?.lastError && (
                      <p className="font-mono text-xs text-rose-300/90 bg-[#0B0E14] border border-[#1E2634] rounded px-3 py-2 break-words">
                        {record.lastError}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenItem(item)}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#2C384D] bg-[#161E2E] px-4 py-2 text-xs font-medium text-[#E6EDF3] hover:bg-[#1E293D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Repasar ahora</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
