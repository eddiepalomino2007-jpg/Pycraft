import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOverallProgress,
  createInitialProgress,
  daysBetweenDateKeys,
  getDisplayStreak,
  recordEvaluationOutcome,
  updateStreakOnActivity,
} from './progress';
import { MODULES, ALL_MODULE_EXERCISES } from '../data/modules';
import { BUSINESS_CASES } from '../data/businessCases';

test('streak starts at 1 on first activity and preserves count on same day', () => {
  const initial = { current: 0, lastActiveDate: null };
  const day1 = updateStreakOnActivity(initial, '2026-12-10');
  assert.deepEqual(day1, { current: 1, lastActiveDate: '2026-12-10' });

  const sameDay = updateStreakOnActivity(day1, '2026-12-10');
  assert.deepEqual(sameDay, { current: 1, lastActiveDate: '2026-12-10' });
});

test('streak increments on consecutive days and resets after a gap', () => {
  const day1 = { current: 2, lastActiveDate: '2026-12-09' };
  const day2 = updateStreakOnActivity(day1, '2026-12-10');
  assert.deepEqual(day2, { current: 3, lastActiveDate: '2026-12-10' });

  const afterGap = updateStreakOnActivity(day2, '2026-12-13');
  assert.deepEqual(afterGap, { current: 1, lastActiveDate: '2026-12-13' });
});

test('display streak returns 0 when last activity was more than 1 day ago', () => {
  assert.equal(daysBetweenDateKeys('2026-12-09', '2026-12-10'), 1);
  assert.equal(getDisplayStreak({ current: 4, lastActiveDate: '2026-12-09' }, '2026-12-10'), 4);
  assert.equal(getDisplayStreak({ current: 4, lastActiveDate: '2026-12-08' }, '2026-12-10'), 0);
});

test('failing adds exercise to review queue and passing clears it and updates progress', () => {
  let state = createInitialProgress();

  state = recordEvaluationOutcome(state, 'mod1-debug', false, 'TypeError: str and float', '2026-12-10', '2026-12-10T10:00:00Z');
  assert.deepEqual(state.failedIds, ['mod1-debug']);
  assert.equal(state.failureRecords['mod1-debug'].attempts, 1);
  assert.equal(state.streak.current, 0);

  state = recordEvaluationOutcome(state, 'mod1-debug', false, 'Valor esperado 208.8', '2026-12-10', '2026-12-10T10:05:00Z');
  assert.equal(state.failureRecords['mod1-debug'].attempts, 2);

  state = recordEvaluationOutcome(state, 'mod1-debug', true, '', '2026-12-10', '2026-12-10T10:10:00Z');
  assert.deepEqual(state.failedIds, []);
  assert.deepEqual(state.completedIds, ['mod1-debug']);
  assert.equal(state.failureRecords['mod1-debug'], undefined);
  assert.equal(state.streak.current, 1);

  const summary = calculateOverallProgress(state.completedIds, ['mod1-predict', 'mod1-debug', 'mod1-complete', 'mod1-scratch']);
  assert.deepEqual(summary, { completed: 1, total: 4, percent: 25 });
});

test('curriculum data structure satisfies all module and business case requirements', () => {
  assert.equal(MODULES.length, 7);
  assert.equal(MODULES[0].status, 'available');
  assert.equal(MODULES[0].exercises.length, 4);

  const mod1Kinds = MODULES[0].exercises.map((e) => e.kind);
  assert.deepEqual(mod1Kinds, ['predict', 'debug', 'complete', 'scratch']);
  assert.equal(MODULES[0].exercises[3].tests.length, 3);

  assert.equal(MODULES[1].status, 'available');
  assert.equal(MODULES[1].exercises.length, 5);
  const mod2Kinds = MODULES[1].exercises.map((e) => e.kind);
  assert.deepEqual(mod2Kinds, ['predict', 'debug', 'complete', 'scratch', 'scratch']);
  assert.equal(MODULES[1].exercises[3].tests.length, 3);
  assert.equal(MODULES[1].exercises[4].tests.length, 3);

  assert.equal(MODULES[2].status, 'available');
  assert.equal(MODULES[2].exercises.length, 5);
  const mod3Kinds = MODULES[2].exercises.map((e) => e.kind);
  assert.deepEqual(mod3Kinds, ['predict', 'debug', 'complete', 'scratch', 'scratch']);
  assert.equal(MODULES[2].exercises[3].tests.length, 3);
  assert.equal(MODULES[2].exercises[4].tests.length, 3);

  assert.equal(MODULES[3].status, 'available');
  assert.equal(MODULES[3].exercises.length, 5);
  const mod4Kinds = MODULES[3].exercises.map((e) => e.kind);
  assert.deepEqual(mod4Kinds, ['predict', 'debug', 'complete', 'scratch', 'scratch']);
  assert.equal(MODULES[3].exercises[3].tests.length, 3);
  assert.equal(MODULES[3].exercises[4].tests.length, 3);

  assert.equal(MODULES[4].status, 'available');
  assert.equal(MODULES[4].exercises.length, 5);
  const mod5Kinds = MODULES[4].exercises.map((e) => e.kind);
  assert.deepEqual(mod5Kinds, ['predict', 'debug', 'complete', 'scratch', 'scratch']);
  assert.equal(MODULES[4].exercises[3].tests.length, 3);
  assert.equal(MODULES[4].exercises[4].tests.length, 3);

  assert.equal(MODULES[5].status, 'available');
  assert.equal(MODULES[5].exercises.length, 5);
  const mod6Kinds = MODULES[5].exercises.map((e) => e.kind);
  assert.deepEqual(mod6Kinds, ['predict', 'debug', 'complete', 'scratch', 'scratch']);
  assert.equal(MODULES[5].exercises[3].tests.length, 3);
  assert.equal(MODULES[5].exercises[4].tests.length, 3);

  assert.equal(MODULES[6].status, 'available');
  assert.equal(MODULES[6].exercises.length, 5);
  const mod7Kinds = MODULES[6].exercises.map((e) => e.kind);
  assert.deepEqual(mod7Kinds, ['predict', 'debug', 'complete', 'scratch', 'scratch']);
  assert.equal(MODULES[6].exercises[3].tests.length, 3);
  assert.equal(MODULES[6].exercises[4].tests.length, 3);

  assert.equal(BUSINESS_CASES.length, 5);
  for (const bc of BUSINESS_CASES) {
    assert.equal(bc.tests.length, 4);
    assert.ok(bc.tests.some((t) => t.hidden === true));
    assert.ok(bc.architectureHints && bc.architectureHints.length >= 3);
  }

  assert.equal(ALL_MODULE_EXERCISES.length + BUSINESS_CASES.length, 39);
});
