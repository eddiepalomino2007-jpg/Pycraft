import { Flame, Loader2, Menu, RotateCcw } from 'lucide-react';
import type { SectionKey } from '../types/curriculum';
import type { EngineStatus } from '../lib/pyodideEngine';

interface TopBarProps {
  activeSection: SectionKey;
  onSelectSection: (section: SectionKey) => void;
  streakDays: number;
  completedCount: number;
  totalCount: number;
  failedCount: number;
  engineStatus: EngineStatus;
  onRetryEngine: () => void;
  onToggleMobileMenu: () => void;
  showMenuButton: boolean;
}

export function TopBar({
  activeSection,
  onSelectSection,
  streakDays,
  completedCount,
  totalCount,
  failedCount,
  engineStatus,
  onRetryEngine,
  onToggleMobileMenu,
  showMenuButton,
}: TopBarProps) {
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const navItems: { key: SectionKey; label: string; mobileLabel: string; count?: number }[] = [
    { key: 'basic', label: 'Ruta Básica', mobileLabel: 'Ruta Básica' },
    { key: 'business', label: 'Casos de Negocio', mobileLabel: 'Negocio' },
    { key: 'review', label: 'Repasar fallos', mobileLabel: 'Fallos', count: failedCount },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#1E2634] bg-[#0D1117]/95 backdrop-blur-sm">
      <div className="flex h-13 items-center justify-between gap-4 px-3 sm:px-5">
        {/* Zone 1: Brand + optional mobile curriculum trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          {showMenuButton && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label="Abrir temario"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#9BA7B8] hover:bg-[#161C28] hover:text-[#E6EDF3] focus-visible:outline-2 focus-visible:outline-blue-500 lg:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          )}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              onSelectSection('basic');
            }}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 text-[17px] font-bold tracking-tight text-[#F0F6FC] focus-visible:outline-2 focus-visible:outline-blue-500 rounded-sm"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-blue-500 shrink-0"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8" />
              <path
                d="M9 8.5L6.5 12L9 15.5M15 8.5L17.5 12L15 15.5M13 7.5L11 16.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>PyCraft</span>
          </a>
        </div>

        {/* Zone 2: Desktop section navigation */}
        <nav aria-label="Secciones de aprendizaje" className="hidden md:flex items-center gap-1 rounded-lg bg-[#111620] p-1 border border-[#1E2634]">
          {navItems.map((item) => {
            const isActive = activeSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectSection(item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500 ${
                  isActive
                    ? 'bg-[#1D2535] text-[#F0F6FC]'
                    : 'text-[#8B98AB] hover:text-[#E6EDF3]'
                }`}
              >
                <span>{item.label}</span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="ml-1.5 font-mono text-[12px] text-rose-400 tabular-nums">
                    ({item.count})
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Engine status, streak & overall progress */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          {engineStatus === 'loading' && (
            <span
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-1.5 text-xs text-amber-300/90 whitespace-nowrap shrink-0"
            >
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span className="hidden sm:inline">Cargando motor Python...</span>
              <span className="sm:hidden">Python...</span>
            </span>
          )}
          {engineStatus === 'error' && (
            <button
              type="button"
              onClick={onRetryEngine}
              className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reintentar Python</span>
            </button>
          )}
          {engineStatus === 'ready' && (
            <span className="hidden xl:inline text-xs text-[#6E7C91] whitespace-nowrap shrink-0">
              Python 3.12 listo
            </span>
          )}

          {/* Streak */}
          <div
            className="flex items-center gap-1 text-[13px] font-medium text-[#E6EDF3] whitespace-nowrap shrink-0 tabular-nums"
            title="Racha diaria de práctica completada"
          >
            <Flame className={`h-3.5 w-3.5 ${streakDays > 0 ? 'text-amber-400' : 'text-[#546175]'}`} aria-hidden="true" />
            <span>
              {streakDays} {streakDays === 1 ? 'día' : 'días'}
            </span>
          </div>

          {/* Progress bar */}
          <div
            className="flex items-center gap-2 shrink-0"
            aria-label={`Progreso general: ${completedCount} de ${totalCount} completados (${percent}%)`}
          >
            <div className="hidden sm:block h-1.5 w-20 overflow-hidden rounded-full bg-[#1E2634]">
              <div
                className="h-full bg-blue-500 transition-[width] duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="font-mono text-xs text-[#9BA7B8] tabular-nums whitespace-nowrap">
              {completedCount}/{totalCount}
            </span>
          </div>
        </div>
      </div>

      {/* Compact mobile section switcher (keeps total mobile header <= 94px, < 12% viewport) */}
      <nav
        aria-label="Secciones en móvil"
        className="flex md:hidden items-center justify-between gap-1 border-t border-[#1E2634] bg-[#0B0E14] px-2 py-1"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectSection(item.key)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex-1 py-1.5 text-center text-xs font-medium rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-500 ${
                isActive ? 'bg-[#1A2232] text-[#F0F6FC]' : 'text-[#8B98AB]'
              }`}
            >
              <span>{item.mobileLabel}</span>
              {typeof item.count === 'number' && item.count > 0 && (
                <span className="ml-1 font-mono text-[11px] text-rose-400 tabular-nums">({item.count})</span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
