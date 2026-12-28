import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_QUESTIONS,
  TOTAL_QUESTIONS_EXPECTED,
  getQuestionsByGroup,
  validateQuestionBank,
} from './questions';
import { STIMULUS_GROUPS } from './stimuli';
import { getMotivationForSlide } from './motivations';

test('question bank integrity validator passes with exact PDF count (20)', () => {
  const report = validateQuestionBank();
  assert.equal(report.valid, true, report.issues.join('; '));
  assert.equal(report.totalQuestions, TOTAL_QUESTIONS_EXPECTED);
  assert.equal(ALL_QUESTIONS.length, 20);
});

test('stimulus grouping strictly matches PDF layout (Q1-12 and Q13-20)', () => {
  assert.equal(STIMULUS_GROUPS.length, 2);
  const g1 = getQuestionsByGroup('passage-1');
  const g2 = getQuestionsByGroup('passage-2');
  assert.deepEqual(
    g1.map((q) => q.number),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  );
  assert.deepEqual(
    g2.map((q) => q.number),
    [13, 14, 15, 16, 17, 18, 19, 20]
  );
});

test('adjacent slides receive distinct header and footer motivational messages', () => {
  const m0 = getMotivationForSlide(0);
  const m1 = getMotivationForSlide(1);
  assert.notEqual(m0.header, m1.header);
  assert.notEqual(m0.footer, m1.footer);
  assert.notEqual(m0.header, m0.footer);
});
