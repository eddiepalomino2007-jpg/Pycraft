import { HelpCircle, Loader2, AlertCircle } from 'lucide-react';

interface TutorPanelProps {
  hint: string | null;
  error: string | null;
  loading: boolean;
  canAsk: boolean;
  hasFailure: boolean;
  onAskTutor: () => void;
}

function renderFormattedHint(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-[#1B2538] px-1.5 py-0.5 font-mono text-[12px] text-blue-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function TutorPanel({ hint, error, loading, canAsk, hasFailure, onAskTutor }: TutorPanelProps) {
  return (
    <section aria-label="Tutor conceptual IA" className="pt-5 border-t border-[#1E2634] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[#E6EDF3]">Tutor conceptual</h2>
          <p className="text-xs text-[#7D8A9E]">
            Recibe una pista conceptual breve sin revelar la solución.
          </p>
        </div>

        <button
          type="button"
          onClick={onAskTutor}
          disabled={loading || !canAsk}
          className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${
            hasFailure
              ? 'border border-amber-500/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/15'
              : 'border border-[#2A3548] bg-[#131924] text-[#CBD5E1] hover:bg-[#1A2232] hover:text-[#F0F6FC]'
          }`}
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <HelpCircle className="h-3.5 w-3.5" />}
          <span>{loading ? 'Analizando fallo...' : '¿Por qué falló mi código?'}</span>
        </button>
      </div>

      {hint && (
        <div className="rounded-lg border border-[#243247] bg-[#111827] p-4 text-[13.5px] leading-relaxed text-[#DCE6F2]">
          <p className="text-xs font-medium text-blue-300 mb-1.5">Pista conceptual</p>
          <p className="whitespace-pre-line">{renderFormattedHint(hint)}</p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-rose-500/30 bg-rose-950/25 p-3.5 text-xs leading-relaxed text-rose-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </section>
  );
}
