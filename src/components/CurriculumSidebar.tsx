import { Check, Lock, X } from 'lucide-react';
import type { CurriculumModule, PracticeItem, SectionKey } from '../types/curriculum';

interface CurriculumSidebarProps {
  section: Exclude<SectionKey, 'review'>;
  modules: CurriculumModule[];
  businessCases: PracticeItem[];
  activeItemId: string;
  completedIds: string[];
  failedIds: string[];
  onSelectItem: (item: PracticeItem) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function CurriculumSidebar({
  section,
  modules,
  businessCases,
  activeItemId,
  completedIds,
  failedIds,
  onSelectItem,
  mobileOpen,
  onCloseMobile,
}: CurriculumSidebarProps) {
  const completedSet = new Set(completedIds);
  const failedSet = new Set(failedIds);

  const renderStatusIcon = (itemId: string) => {
    if (completedSet.has(itemId)) {
      return (
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400" aria-label="Completado">
          <Check className="h-3 w-3 stroke-[2.5]" />
        </span>
      );
    }
    if (failedSet.has(itemId)) {
      return (
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-400" aria-label="Pendiente de repaso">
          <X className="h-3 w-3 stroke-[2.5]" />
        </span>
      );
    }
    return (
      <span
        className="block h-3.5 w-3.5 shrink-0 rounded-full border border-[#3B475C]"
        aria-hidden="true"
      />
    );
  };

  const content = (
    <div className="flex h-full flex-col bg-[#0D1117]">
      <div className="flex items-center justify-between border-b border-[#1E2634] px-4 py-3">
        <div>
          <p className="text-[13px] font-semibold text-[#E6EDF3]">
            {section === 'basic' ? 'Ruta Básica' : 'Casos de Negocio'}
          </p>
          <p className="text-xs text-[#7D8A9E]">
            {section === 'basic' ? '7 módulos · Fase 1 activa' : 'Nivel Extremo · Python puro'}
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Cerrar temario"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#8B98AB] hover:bg-[#161C28] hover:text-[#E6EDF3] lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {section === 'basic' ? (
          modules.map((mod) => {
            const isAvailable = mod.status === 'available';
            const modCompleted = mod.exercises.filter((ex) => completedSet.has(ex.id)).length;

            return (
              <div key={mod.id} className="space-y-1.5">
                {isAvailable ? (
                  <div className="flex items-baseline justify-between gap-2 px-2 py-1">
                    <p className="text-xs font-semibold text-[#E6EDF3] leading-snug">
                      0{mod.number}. {mod.title}
                    </p>
                    <span className="font-mono text-[11px] text-[#7D8A9E] tabular-nums shrink-0">
                      {modCompleted}/{mod.exercises.length}
                    </span>
                  </div>
                ) : (
                  <div className="px-2 pt-1 space-y-0.5">
                    <p className="text-xs font-medium text-[#707D92] leading-snug">
                      0{mod.number}. {mod.title}
                    </p>
                    <p className="inline-flex items-center gap-1 text-[11px] text-[#556277]">
                      <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                      <span>Próximamente</span>
                    </p>
                  </div>
                )}

                {isAvailable ? (
                  <ul className="space-y-1">
                    {mod.exercises.map((ex) => {
                      const isActive = ex.id === activeItemId;
                      return (
                        <li key={ex.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectItem(ex);
                              onCloseMobile();
                            }}
                            aria-current={isActive ? 'true' : undefined}
                            className={`w-full rounded-md px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-500 ${
                              isActive
                                ? 'bg-[#162032] text-[#F0F6FC]'
                                : 'text-[#A5B2C4] hover:bg-[#131924] hover:text-[#E6EDF3]'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <div className="mt-0.5 shrink-0">{renderStatusIcon(ex.id)}</div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[13px] font-medium leading-snug">
                                  <span className="font-mono text-[#7D8A9E] mr-1.5">{ex.code}</span>
                                  <span>{ex.title}</span>
                                </p>
                                <p className="mt-0.5 text-[11px] text-[#738096]">
                                  {ex.kindLabel}
                                </p>
                              </div>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="px-2 pb-1 text-[11px] leading-relaxed text-[#4F5B6E]">
                    {mod.summary}
                  </p>
                )}
              </div>
            );
          })
        ) : (
          <ul className="space-y-2">
            {businessCases.map((bc) => {
              const isActive = bc.id === activeItemId;
              return (
                <li key={bc.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectItem(bc);
                      onCloseMobile();
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full rounded-md border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-500 ${
                      isActive
                        ? 'border-blue-500/40 bg-[#151F30] text-[#F0F6FC]'
                        : 'border-[#1E2634] bg-[#10151F] text-[#A5B2C4] hover:border-[#2C384D] hover:text-[#E6EDF3]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5">{renderStatusIcon(bc.id)}</div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-mono text-[#7D8A9E]">{bc.code} · Nivel Extremo</p>
                        <p className="mt-0.5 text-[13px] font-semibold leading-snug text-[#E6EDF3]">
                          {bc.title}
                        </p>
                        <p className="mt-1 text-[11px] text-[#7D8A9E]">
                          {bc.tests.length} tests automáticos · casos borde ocultos
                        </p>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside
        aria-label="Temario de PyCraft"
        className="hidden lg:block w-64 xl:w-68 shrink-0 border-r border-[#1E2634] h-full overflow-hidden"
      >
        {content}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Temario">
          <div className="fixed inset-0 bg-black/65" onClick={onCloseMobile} />
          <div className="relative z-10 w-76 max-w-[85vw] h-full border-r border-[#1E2634] shadow-2xl">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
