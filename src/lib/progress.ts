import type { PyCraftProgress } from '../types/curriculum';

export const STORAGE_KEY = 'pycraft_progress_v1';

export function createInitialProgress(): PyCraftProgress {
  return {
    completedIds: [],
    failedIds: [],
    failureRecords: {},
    savedCode: {},
    savedPredictions: {},
    streak: {
      current: 0,
      lastActiveDate: null,
    },
  };
}

export function getDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function daysBetweenDateKeys(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  const fromUtc = Date.UTC(fy, fm - 1, fd);
  const toUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((toUtc - fromUtc) / (1000 * 60 * 60 * 24));
}

export function updateStreakOnActivity(
  streak: PyCraftProgress['streak'],
  todayKey: string = getDateKey()
): PyCraftProgress['streak'] {
  if (!streak.lastActiveDate) {
    return { current: 1, lastActiveDate: todayKey };
  }

  const diff = daysBetweenDateKeys(streak.lastActiveDate, todayKey);
  if (diff <= 0) {
    return {
      current: Math.max(1, streak.current),
      lastActiveDate: streak.lastActiveDate,
    };
  }
  if (diff === 1) {
    return {
      current: streak.current + 1,
      lastActiveDate: todayKey,
    };
  }
  return {
    current: 1,
    lastActiveDate: todayKey,
  };
}

export function getDisplayStreak(
  streak: PyCraftProgress['streak'],
  todayKey: string = getDateKey()
): number {
  if (!streak.lastActiveDate || streak.current <= 0) {
    return 0;
  }
  const diff = daysBetweenDateKeys(streak.lastActiveDate, todayKey);
  return diff <= 1 ? streak.current : 0;
}

export function recordEvaluationOutcome(
  progress: PyCraftProgress,
  itemId: string,
  allPassed: boolean,
  errorSummary: string,
  todayKey: string = getDateKey(),
  nowIso: string = new Date().toISOString()
): PyCraftProgress {
  const completedSet = new Set(progress.completedIds);
  const failedSet = new Set(progress.failedIds);
  const failureRecords = { ...progress.failureRecords };

  if (allPassed) {
    completedSet.add(itemId);
    failedSet.delete(itemId);
    delete failureRecords[itemId];
    return {
      ...progress,
      completedIds: Array.from(completedSet),
      failedIds: Array.from(failedSet),
      failureRecords,
      streak: updateStreakOnActivity(progress.streak, todayKey),
    };
  }

  failedSet.add(itemId);
  const prev = failureRecords[itemId];
  failureRecords[itemId] = {
    lastError: errorSummary || 'Uno o más tests automáticos fallaron.',
    lastAttemptAt: nowIso,
    attempts: (prev?.attempts ?? 0) + 1,
  };

  return {
    ...progress,
    completedIds: Array.from(completedSet),
    failedIds: Array.from(failedSet),
    failureRecords,
  };
}

export function calculateOverallProgress(
  completedIds: string[],
  validItemIds: string[]
): { completed: number; total: number; percent: number } {
  const validSet = new Set(validItemIds);
  const completed = completedIds.filter((id) => validSet.has(id)).length;
  const total = validItemIds.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percent };
}

export function loadProgress(): PyCraftProgress {
  if (typeof window === 'undefined') {
    return createInitialProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PyCraftProgress>;
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      failedIds: Array.isArray(parsed.failedIds) ? parsed.failedIds : [],
      failureRecords: parsed.failureRecords && typeof parsed.failureRecords === 'object' ? parsed.failureRecords : {},
      savedCode: parsed.savedCode && typeof parsed.savedCode === 'object' ? parsed.savedCode : {},
      savedPredictions:
        parsed.savedPredictions && typeof parsed.savedPredictions === 'object' ? parsed.savedPredictions : {},
      streak:
        parsed.streak && typeof parsed.streak === 'object'
          ? {
              current: typeof parsed.streak.current === 'number' ? parsed.streak.current : 0,
              lastActiveDate: typeof parsed.streak.lastActiveDate === 'string' ? parsed.streak.lastActiveDate : null,
            }
          : { current: 0, lastActiveDate: null },
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PyCraftProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
