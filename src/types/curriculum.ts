export type SectionKey = 'basic' | 'business' | 'review';

export type ExerciseKind = 'predict' | 'debug' | 'complete' | 'scratch';

export interface AutomatedTestCase {
  id: string;
  name: string;
  description: string;
  /** Python expression evaluated inside the student's execution namespace (must evaluate to the actual value) */
  actualExpr: string;
  /** Python expression representing the expected value */
  expectedExpr: string;
  /** Optional display override for expected value */
  expectedDisplay?: string;
  /** Hidden edge-case tests mask exact inputs/expected details on failure */
  hidden?: boolean;
}

export interface PracticeItem {
  id: string;
  section: 'basic' | 'business';
  moduleId?: string;
  code: string;
  title: string;
  kind?: ExerciseKind;
  kindLabel: string;
  difficulty: string;
  conceptTitle: string;
  microExplanation: string;
  statement: string;
  businessContext?: string;
  rules: string[];
  starterCode: string;
  /** Used only for 'predict' exercises: the exact reference stdout expected */
  expectedStdout?: string;
  /** Reference solution used exclusively for internal curriculum validation */
  architectureHints?: {
    title: string;
    detail: string;
  }[];
  tests: AutomatedTestCase[];
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  summary: string;
  status: 'available' | 'coming_soon';
  exercises: PracticeItem[];
}

export interface TestResult {
  id: string;
  name: string;
  description: string;
  passed: boolean;
  expected: string;
  actual: string;
  hidden?: boolean;
  error?: string;
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  error: string | null;
  durationMs: number;
}

export interface EvaluationResult extends ExecutionResult {
  tests: TestResult[];
  allPassed: boolean;
}

export interface FailureRecord {
  lastError: string;
  lastAttemptAt: string;
  attempts: number;
}

export interface PyCraftProgress {
  completedIds: string[];
  failedIds: string[];
  failureRecords: Record<string, FailureRecord>;
  savedCode: Record<string, string>;
  savedPredictions: Record<string, string>;
  streak: {
    current: number;
    lastActiveDate: string | null;
  };
}
