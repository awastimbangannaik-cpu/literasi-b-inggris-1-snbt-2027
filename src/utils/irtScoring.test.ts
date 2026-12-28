import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateIRTResult, estimateTheta, probability2PL, thetaToScaledScore } from './irtScoring';
import { ALL_QUESTIONS } from '../data/questions';
import type { OptionKey } from '../types/quiz';

test('probability2PL stays finite and strictly within (0, 1)', () => {
  const low = probability2PL(-5, 1.5, 2.0);
  const mid = probability2PL(0, 1.2, 0);
  const high = probability2PL(5, 1.5, -2.0);
  assert.ok(Number.isFinite(low) && low > 0 && low < 0.01);
  assert.ok(Math.abs(mid - 0.5) < 1e-6);
  assert.ok(Number.isFinite(high) && high > 0.99 && high < 1);
});

test('all wrong answers return finite 200 floor without NaN or Infinity', () => {
  const allWrong: Record<number, OptionKey> = {};
  for (const q of ALL_QUESTIONS) {
    allWrong[q.number] = q.correctKey === 'A' ? 'B' : 'A';
  }
  const result = calculateIRTResult(ALL_QUESTIONS, allWrong);
  assert.equal(result.correctCount, 0);
  assert.equal(result.wrongCount, 20);
  assert.equal(result.unansweredCount, 0);
  assert.equal(result.scaledScore, 200);
  assert.ok(Number.isFinite(result.theta));
  assert.ok(Number.isFinite(result.standardError));
});

test('all correct answers return finite 800 ceiling without NaN or Infinity', () => {
  const allRight: Record<number, OptionKey> = {};
  for (const q of ALL_QUESTIONS) {
    allRight[q.number] = q.correctKey;
  }
  const result = calculateIRTResult(ALL_QUESTIONS, allRight);
  assert.equal(result.correctCount, 20);
  assert.equal(result.wrongCount, 0);
  assert.equal(result.unansweredCount, 0);
  assert.equal(result.scaledScore, 800);
  assert.ok(Number.isFinite(result.theta));
  assert.ok(Number.isFinite(result.standardError));
});

test('blank submission handles zero responses gracefully at 200', () => {
  const result = calculateIRTResult(ALL_QUESTIONS, {});
  assert.equal(result.correctCount, 0);
  assert.equal(result.wrongCount, 0);
  assert.equal(result.unansweredCount, 20);
  assert.equal(result.scaledScore, 200);
  assert.equal(result.accuracyPercent, 0);
});

test('answering harder items yields higher IRT theta than answering only easiest items', () => {
  const sortedByDifficulty = [...ALL_QUESTIONS].sort((x, y) => x.irt.b - y.irt.b);
  const easiestFive: Record<number, OptionKey> = {};
  const hardestFive: Record<number, OptionKey> = {};

  for (const q of sortedByDifficulty.slice(0, 5)) {
    easiestFive[q.number] = q.correctKey;
  }
  for (const q of sortedByDifficulty.slice(-5)) {
    hardestFive[q.number] = q.correctKey;
  }

  const easyRes = calculateIRTResult(ALL_QUESTIONS, easiestFive);
  const hardRes = calculateIRTResult(ALL_QUESTIONS, hardestFive);

  assert.equal(easyRes.correctCount, 5);
  assert.equal(hardRes.correctCount, 5);
  assert.ok(
    hardRes.theta > easyRes.theta,
    `Expected harder pattern theta (${hardRes.theta}) > easier pattern theta (${easyRes.theta})`
  );
  assert.ok(
    hardRes.weightedDifficultyScore > easyRes.weightedDifficultyScore,
    'Harder correct items must have higher weighted difficulty contribution'
  );
});

test('thetaToScaledScore strictly clamps values to [200, 800]', () => {
  assert.equal(thetaToScaledScore(-10), 200);
  assert.equal(thetaToScaledScore(0), 500);
  assert.equal(thetaToScaledScore(10), 800);
  assert.equal(thetaToScaledScore(NaN), 500);
});

test('estimateTheta handles empty response array safely', () => {
  const est = estimateTheta([]);
  assert.ok(Number.isFinite(est.theta));
  assert.ok(Number.isFinite(est.standardError));
});
