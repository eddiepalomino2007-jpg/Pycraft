import { useCallback, useEffect, useMemo, useState } from 'react';
import { MODULES, ALL_MODULE_EXERCISES } from './data/modules';
import { BUSINESS_CASES } from './data/businessCases';
import {
  calculateOverallProgress,
  getDisplayStreak,
  loadProgress,
  recordEvaluationOutcome,
  saveProgress,
} from './lib/progress';
import {
  ensurePyodideLoaded,
  evaluatePythonTests,
  runPythonCode,
  type EngineStatus,
} from './lib/pyodideEngine';
import type {
  EvaluationResult,
  ExecutionResult,
  PracticeItem,
  PyCraftProgress,
  SectionKey,
} from './types/curriculum';
import { TopBar } from './components/TopBar';
import { CurriculumSidebar } from './components/CurriculumSidebar';
import { ExercisePanel } from './components/ExercisePanel';
import { EditorConsolePanel } from './components/EditorConsolePanel';
import { ReviewMistakesView } from './components/ReviewMistakesView';

const ALL_ITEMS: PracticeItem[] = [...ALL_MODULE_EXERCISES, ...BUSINESS_CASES];

export default function App() {
  const [progress, setProgress] = useState<PyCraftProgress>(() => loadProgress());
  const [activeSection, setActiveSection] = useState<SectionKey>('basic');
  const [activeBasicId, setActiveBasicId] = useState<string>(ALL_MODULE_EXERCISES[0].id);
  const [activeBusinessId, setActiveBusinessId] = useState<string>(BUSINESS_CASES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'prompt' | 'editor'>('prompt');

  // Pyodide runtime state
  const [engineStatus, setEngineStatus] = useState<EngineStatus>('loading');
  const [engineError, setEngineError] = useState<string | null>(null);

  // Per-item execution / evaluation / tutor state
  const [executionsById, setExecutionsById] = useState<Record<string, ExecutionResult | null>>({});
  const [evaluationsById, setEvaluationsById] = useState<Record<string, EvaluationResult | null>>({});
  const [tutorHintsById, setTutorHintsById] = useState<Record<string, string | null>>({});
  const [tutorErrorsById, setTutorErrorsById] = useState<Record<string, string | null>>({});
  const [predictionWarning, setPredictionWarning] = useState<string | null>(null);

  const [isRunning, setIsRunning] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isTutorLoading, setIsTutorLoading] = useState(false);

  // Persist progress changes to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Boot Pyodide on mount
  const initEngine = useCallback(() => {
    setEngineStatus('loading');
    setEngineError(null);
    ensurePyodideLoaded()
      .then(() => {
        setEngineStatus('ready');
      })
      .catch((err: unknown) => {
        setEngineStatus('error');
        setEngineError(
          err instanceof Error ? err.message : 'No se pudo cargar el motor Pyodide.'
        );
      });
  }, []);

  useEffect(() => {
    initEngine();
  }, [initEngine]);

  const activeItem: PracticeItem = useMemo(() => {
    if (activeSection === 'business') {
      return BUSINESS_CASES.find((c) => c.id === activeBusinessId) ?? BUSINESS_CASES[0];
    }
    return ALL_MODULE_EXERCISES.find((e) => e.id === activeBasicId) ?? ALL_MODULE_EXERCISES[0];
  }, [activeSection, activeBasicId, activeBusinessId]);

  const currentCode = progress.savedCode[activeItem.id] ?? activeItem.starterCode;
  const currentPrediction = progress.savedPredictions[activeItem.id] ?? '';
  const currentExecution = executionsById[activeItem.id] ?? null;
  const currentEvaluation = evaluationsById[activeItem.id] ?? null;
  const currentTutorHint = tutorHintsById[activeItem.id] ?? null;
  const currentTutorError = tutorErrorsById[activeItem.id] ?? null;

  const overallProgress = useMemo(
    () =>
      calculateOverallProgress(
        progress.completedIds,
        ALL_ITEMS.map((i) => i.id)
      ),
    [progress.completedIds]
  );

  const displayStreak = useMemo(() => getDisplayStreak(progress.streak), [progress.streak]);

  const failedItems = useMemo(
    () => ALL_ITEMS.filter((item) => progress.failedIds.includes(item.id)),
    [progress.failedIds]
  );

  const currentSectionItems = activeSection === 'business' ? BUSINESS_CASES : ALL_MODULE_EXERCISES;
  const currentIndex = currentSectionItems.findIndex((item) => item.id === activeItem.id);
  const hasNextItem = currentIndex >= 0 && currentIndex < currentSectionItems.length - 1;

  const handleSelectItem = (item: PracticeItem) => {
    setPredictionWarning(null);
    if (item.section === 'business') {
      setActiveBusinessId(item.id);
      setActiveSection('business');
    } else {
      setActiveBasicId(item.id);
      setActiveSection('basic');
    }
    setMobilePane('prompt');
  };

  const handleCodeChange = (nextCode: string) => {
    setProgress((prev) => ({
      ...prev,
      savedCode: {
        ...prev.savedCode,
        [activeItem.id]: nextCode,
      },
    }));
  };

  const handlePredictionChange = (val: string) => {
    setPredictionWarning(null);
    setProgress((prev) => ({
      ...prev,
      savedPredictions: {
        ...prev.savedPredictions,
        [activeItem.id]: val,
      },
    }));
  };

  const handleResetCode = () => {
    setPredictionWarning(null);
    setProgress((prev) => {
      const nextSaved = { ...prev.savedCode };
      delete nextSaved[activeItem.id];
      return { ...prev, savedCode: nextSaved };
    });
    setExecutionsById((prev) => ({ ...prev, [activeItem.id]: null }));
    setEvaluationsById((prev) => ({ ...prev, [activeItem.id]: null }));
    setTutorHintsById((prev) => ({ ...prev, [activeItem.id]: null }));
    setTutorErrorsById((prev) => ({ ...prev, [activeItem.id]: null }));
  };

  const handleRunCode = async () => {
    if (engineStatus !== 'ready' || isRunning || isEvaluating) return;
    setIsRunning(true);
    try {
      const result = await runPythonCode(currentCode);
      setExecutionsById((prev) => ({ ...prev, [activeItem.id]: result }));
    } catch (err: unknown) {
      setExecutionsById((prev) => ({
        ...prev,
        [activeItem.id]: {
          stdout: '',
          stderr: '',
          error: err instanceof Error ? err.message : 'Error al ejecutar Python.',
          durationMs: 0,
        },
      }));
    } finally {
      setIsRunning(false);
    }
  };

  const handleEvaluateTests = async () => {
    if (engineStatus !== 'ready' || isRunning || isEvaluating) return;

    if (activeItem.kind === 'predict' && !currentPrediction.trim()) {
      setPredictionWarning('Escribe tu predicción de salida antes de evaluar los tests.');
      setMobilePane('prompt');
      return;
    }

    setPredictionWarning(null);
    setIsEvaluating(true);
    try {
      const result = await evaluatePythonTests(activeItem, currentCode, currentPrediction);
      setEvaluationsById((prev) => ({ ...prev, [activeItem.id]: result }));
      setExecutionsById((prev) => ({
        ...prev,
        [activeItem.id]: {
          stdout: result.stdout,
          stderr: result.stderr,
          error: result.error,
          durationMs: result.durationMs,
        },
      }));

      const firstFailed = result.tests.find((t) => !t.passed);
      const summary = result.error
        ? result.error.split('\n').filter(Boolean).slice(-1)[0] ?? result.error
        : firstFailed
          ? `Falló "${firstFailed.name}": obtenido ${firstFailed.actual}`
          : '';

      setProgress((prev) =>
        recordEvaluationOutcome(prev, activeItem.id, result.allPassed, summary)
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error al evaluar los tests.';
      setExecutionsById((prev) => ({
        ...prev,
        [activeItem.id]: { stdout: '', stderr: '', error: msg, durationMs: 0 },
      }));
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleAskTutor = async () => {
    if (isTutorLoading) return;
    setIsTutorLoading(true);
    setTutorErrorsById((prev) => ({ ...prev, [activeItem.id]: null }));

    try {
      const failedTests = currentEvaluation
        ? currentEvaluation.tests
            .filter((t) => !t.passed)
            .map((t) => ({
              name: t.name,
              expected: t.hidden ? undefined : t.expected,
              actual: t.hidden ? undefined : t.actual,
              error: t.error,
              hidden: t.hidden,
            }))
        : [];

      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: activeItem.title,
          concept: activeItem.conceptTitle,
          statement: activeItem.statement,
          rules: activeItem.rules,
          userCode: currentCode,
          errorOutput: currentExecution?.error ?? '',
          stdout: currentExecution?.stdout ?? '',
          failedTests,
          prediction: activeItem.kind === 'predict' ? currentPrediction : undefined,
        }),
      });

      const data = (await response.json()) as { hint?: string; error?: string };
      if (!response.ok || !data.hint) {
        throw new Error(data.error || 'No se pudo obtener respuesta del Tutor IA.');
      }

      setTutorHintsById((prev) => ({ ...prev, [activeItem.id]: data.hint ?? null }));
    } catch (err: unknown) {
      setTutorErrorsById((prev) => ({
        ...prev,
        [activeItem.id]:
          err instanceof Error
            ? err.message
            : 'Ocurrió un error al consultar al Tutor IA.',
      }));
    } finally {
      setIsTutorLoading(false);
    }
  };

  const hasFailure = Boolean(
    currentExecution?.error ||
      (currentEvaluation && !currentEvaluation.allPassed) ||
      progress.failedIds.includes(activeItem.id)
  );

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#0B0E14] text-[#E6EDF3]">
      <TopBar
        activeSection={activeSection}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          setMobileMenuOpen(false);
        }}
        streakDays={displayStreak}
        completedCount={overallProgress.completed}
        totalCount={overallProgress.total}
        failedCount={failedItems.length}
        engineStatus={engineStatus}
        onRetryEngine={initEngine}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        showMenuButton={activeSection !== 'review'}
      />

      {activeSection === 'review' ? (
        <ReviewMistakesView
          failedItems={failedItems}
          failureRecords={progress.failureRecords}
          onOpenItem={handleSelectItem}
          onReturnToPractice={() => setActiveSection('basic')}
        />
      ) : (
        <div className="flex flex-1 min-h-0 overflow-hidden">
          <CurriculumSidebar
            section={activeSection}
            modules={MODULES}
            businessCases={BUSINESS_CASES}
            activeItemId={activeItem.id}
            completedIds={progress.completedIds}
            failedIds={progress.failedIds}
            onSelectItem={handleSelectItem}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <main className="flex flex-1 min-w-0 flex-col overflow-hidden">
            {/* Mobile pane switcher (< lg) so split workspace stays clean and readable on phones */}
            <div className="flex items-center border-b border-[#1E2634] bg-[#0D1117] px-3 py-1.5 gap-1 lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobilePane('prompt')}
                className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                  mobilePane === 'prompt'
                    ? 'bg-[#1A2232] text-[#F0F6FC]'
                    : 'text-[#8B98AB]'
                }`}
              >
                Enunciado y tests
              </button>
              <button
                type="button"
                onClick={() => setMobilePane('editor')}
                className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                  mobilePane === 'editor'
                    ? 'bg-[#1A2232] text-[#F0F6FC]'
                    : 'text-[#8B98AB]'
                }`}
              >
                Editor y consola
              </button>
            </div>

            {/* Split-Screen Practice Workspace */}
            <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 overflow-hidden">
              <div
                className={`min-h-0 lg:col-span-5 xl:col-span-5 h-full overflow-hidden ${
                  mobilePane === 'prompt' ? 'block' : 'hidden lg:block'
                }`}
              >
                <ExercisePanel
                  item={activeItem}
                  isCompleted={progress.completedIds.includes(activeItem.id)}
                  prediction={currentPrediction}
                  predictionWarning={predictionWarning}
                  onChangePrediction={handlePredictionChange}
                  evaluation={currentEvaluation}
                  tutorHint={currentTutorHint}
                  tutorError={currentTutorError}
                  tutorLoading={isTutorLoading}
                  hasFailure={hasFailure}
                  onAskTutor={handleAskTutor}
                  hasNextItem={hasNextItem}
                  onNextItem={() => {
                    if (hasNextItem) {
                      handleSelectItem(currentSectionItems[currentIndex + 1]);
                    }
                  }}
                />
              </div>

              <div
                className={`min-h-0 lg:col-span-7 xl:col-span-7 h-full overflow-hidden ${
                  mobilePane === 'editor' ? 'block' : 'hidden lg:block'
                }`}
              >
                <EditorConsolePanel
                  code={currentCode}
                  onChangeCode={handleCodeChange}
                  onResetCode={handleResetCode}
                  onRunCode={handleRunCode}
                  onEvaluateTests={handleEvaluateTests}
                  onClearConsole={() =>
                    setExecutionsById((prev) => ({ ...prev, [activeItem.id]: null }))
                  }
                  engineStatus={engineStatus}
                  engineError={engineError}
                  onRetryEngine={initEngine}
                  isRunning={isRunning}
                  isEvaluating={isEvaluating}
                  execution={currentExecution}
                  isPredictMode={activeItem.kind === 'predict'}
                />
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
