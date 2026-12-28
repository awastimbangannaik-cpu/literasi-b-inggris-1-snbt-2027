import type {
  IRTResult,
  OptionKey,
  QuestionItem,
  SkillBreakdownItem,
  SkillCategory,
} from '../types/quiz';

/**
 * 2-Parameter Logistic (2PL) Item Response Theory Model.
 *
 * P(correct | theta, a, b) = 1 / (1 + exp(-a * (theta - b)))
 *
 * Because the uploaded PDF does not provide official SNBT calibration parameters,
 * each item uses documented simulated parameters (discrimination `a`, difficulty `b`).
 * Ability estimate (theta) is computed via penalized Maximum Likelihood Estimation
 * (MAP with weak standard normal prior N(0, 1.35^2) to guarantee finite, stable
 * estimates even on 0/20 all-wrong or 20/20 all-correct response patterns).
 *
 * Scaled score mapping: linear transformation centered at 500 with SD 100,
 * strictly clamped to [200, 800]:
 *   score = clamp(200, 800, 500 + 100 * theta)
 */

const THETA_MIN = -3.0;
const THETA_MAX = 3.0;
const PRIOR_SD = 1.35; // Weak Gaussian prior ensures stability at extreme scores (0% / 100%)
const SCORE_MIN = 200;
const SCORE_MAX = 800;

export function probability2PL(theta: number, a: number, b: number): number {
  const safeA = Number.isFinite(a) && a > 0 ? a : 1.0;
  const safeB = Number.isFinite(b) ? b : 0.0;
  const exponent = -safeA * (theta - safeB);
  // Prevent exp overflow/underflow
  if (exponent > 35) return 1e-15;
  if (exponent < -35) return 1 - 1e-15;
  return 1 / (1 + Math.exp(exponent));
}

function logPosterior(
  theta: number,
  responses: Array<{ a: number; b: number; correct: boolean }>
): number {
  let logL = -(theta * theta) / (2 * PRIOR_SD * PRIOR_SD);
  for (const r of responses) {
    const p = probability2PL(theta, r.a, r.b);
    logL += r.correct ? Math.log(Math.max(p, 1e-15)) : Math.log(Math.max(1 - p, 1e-15));
  }
  return logL;
}

function firstDerivative(
  theta: number,
  responses: Array<{ a: number; b: number; correct: boolean }>
): number {
  let d1 = -theta / (PRIOR_SD * PRIOR_SD);
  for (const r of responses) {
    const p = probability2PL(theta, r.a, r.b);
    const u = r.correct ? 1 : 0;
    d1 += r.a * (u - p);
  }
  return d1;
}

function secondDerivative(
  theta: number,
  responses: Array<{ a: number; b: number; correct: boolean }>
): number {
  let d2 = -1 / (PRIOR_SD * PRIOR_SD);
  for (const r of responses) {
    const p = probability2PL(theta, r.a, r.b);
    d2 -= r.a * r.a * p * (1 - p);
  }
  return d2;
}

export function estimateTheta(
  responses: Array<{ a: number; b: number; correct: boolean }>
): { theta: number; standardError: number } {
  if (responses.length === 0) {
    return { theta: THETA_MIN, standardError: 1.0 };
  }

  // Coarse grid search first to guarantee finding the global maximum region
  let bestTheta = 0;
  let bestVal = -Infinity;
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const candidate = THETA_MIN + ((THETA_MAX - THETA_MIN) * i) / steps;
    const val = logPosterior(candidate, responses);
    if (val > bestVal) {
      bestVal = val;
      bestTheta = candidate;
    }
  }

  // Refine via safeguarded Newton-Raphson iterations
  let theta = bestTheta;
  for (let iter = 0; iter < 25; iter++) {
    const d1 = firstDerivative(theta, responses);
    const d2 = secondDerivative(theta, responses);
    if (!Number.isFinite(d1) || !Number.isFinite(d2) || Math.abs(d2) < 1e-8) {
      break;
    }
    let step = d1 / d2; // d2 is negative, so theta - step moves uphill
    // Clamp step size to prevent overshoot
    if (step > 0.5) step = 0.5;
    if (step < -0.5) step = -0.5;
    const nextTheta = Math.max(THETA_MIN, Math.min(THETA_MAX, theta - step));
    if (Math.abs(nextTheta - theta) < 1e-5) {
      theta = nextTheta;
      break;
    }
    theta = nextTheta;
  }

  const info = -secondDerivative(theta, responses);
  const standardError =
    Number.isFinite(info) && info > 0 ? Math.min(1.5, 1 / Math.sqrt(info)) : 1.0;

  return {
    theta: Number.isFinite(theta) ? theta : 0,
    standardError: Number.isFinite(standardError) ? Number(standardError.toFixed(2)) : 1.0,
  };
}

export function thetaToScaledScore(theta: number): number {
  if (!Number.isFinite(theta)) return 500;
  const raw = Math.round(500 + theta * 100);
  return Math.max(SCORE_MIN, Math.min(SCORE_MAX, raw));
}

function getAbilityEvaluation(score: number): { tier: string; description: string } {
  if (score >= 720) {
    return {
      tier: 'Sangat Tinggi (Elit)',
      description:
        'Pemahaman bacaan akademik, inferensi implisit, dan evaluasi tujuan penulis sudah sangat tajam serta konsisten pada soal tingkat kesulitan tinggi.',
    };
  }
  if (score >= 630) {
    return {
      tier: 'Tinggi (Kompetitif)',
      description:
        'Mampu menangkap gagasan utama, detail eksplisit, dan rujukan kata dengan akurat. Fokuskan latihan lanjutan pada pengecualian halus dan prediksi paragraf.',
    };
  }
  if (score >= 520) {
    return {
      tier: 'Menengah (Berkembang Baik)',
      description:
        'Dasar literasi bahasa Inggris sudah terbentuk dengan baik. Perkuat teknik eliminasi opsi jebakan serta pembuktian kalimat langsung di stimulus.',
    };
  }
  if (score >= 400) {
    return {
      tier: 'Dasar (Perlu Penguatan)',
      description:
        'Sudah mampu menjawab sebagian informasi eksplisit, namun masih perlu membiasakan diri memetakan struktur paragraf dan konteks kosakata.',
    };
  }
  return {
    tier: 'Awal (Perlu Latihan Intensif)',
    description:
      'Gunakan fitur Pembahasan Formal, Cara Cepat, dan Narator Audio untuk melatih pemahaman ide pokok serta menemukan kata kunci pada setiap paragraf.',
  };
}

export function calculateIRTResult(
  questions: QuestionItem[],
  answers: Record<number, OptionKey>
): IRTResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  let maxDifficultyWeight = 0;
  let earnedDifficultyWeight = 0;

  const responses: Array<{ a: number; b: number; correct: boolean }> = [];
  const categoryMap = new Map<
    SkillCategory,
    { total: number; correct: number; wrong: number; unanswered: number }
  >();

  for (const q of questions) {
    const selected = answers[q.number];
    const isAnswered = selected !== undefined;
    const isCorrect = isAnswered && selected === q.correctKey;

    if (!isAnswered) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }

    // Positive weight proportional to difficulty b (mapped cleanly so all items contribute > 0)
    const diffWeight = Math.max(0.5, 1 + 0.35 * q.irt.b) * q.irt.a;
    maxDifficultyWeight += diffWeight;
    if (isCorrect) {
      earnedDifficultyWeight += diffWeight;
    }

    // In SNBT IRT evaluation, unanswered items count as incorrect (0) for ability estimation
    responses.push({
      a: q.irt.a,
      b: q.irt.b,
      correct: isCorrect,
    });

    const entry = categoryMap.get(q.category) ?? {
      total: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
    };
    entry.total += 1;
    if (!isAnswered) entry.unanswered += 1;
    else if (isCorrect) entry.correct += 1;
    else entry.wrong += 1;
    categoryMap.set(q.category, entry);
  }

  let theta = THETA_MIN;
  let standardError = 1.0;
  let scaledScore = SCORE_MIN;

  if (totalQuestions > 0) {
    if (correctCount === 0) {
      // Explicit lower anchor when all answers are wrong or blank
      const est = estimateTheta(responses);
      theta = Math.min(est.theta, -2.5);
      standardError = est.standardError;
      scaledScore = SCORE_MIN;
    } else if (correctCount === totalQuestions) {
      // Explicit upper anchor when all answers are correct
      const est = estimateTheta(responses);
      theta = Math.max(est.theta, 2.5);
      standardError = est.standardError;
      scaledScore = SCORE_MAX;
    } else {
      const est = estimateTheta(responses);
      theta = est.theta;
      standardError = est.standardError;
      // Blend slightly anchored to difficulty-weighted score within [200, 800]
      scaledScore = thetaToScaledScore(theta);
    }
  }

  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 1000) / 10 : 0;

  const weightedDifficultyScore =
    maxDifficultyWeight > 0
      ? Math.round((earnedDifficultyWeight / maxDifficultyWeight) * 1000) / 10
      : 0;

  const skillBreakdown: SkillBreakdownItem[] = Array.from(categoryMap.entries()).map(
    ([category, stat]) => {
      const accuracy = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      const status: SkillBreakdownItem['status'] =
        accuracy >= 75 ? 'Kuat' : accuracy >= 50 ? 'Cukup' : 'Perlu Dilatih';
      return {
        category,
        total: stat.total,
        correct: stat.correct,
        wrong: stat.wrong,
        unanswered: stat.unanswered,
        accuracy,
        status,
      };
    }
  );

  // Sort by accuracy descending so strengths naturally rise to the top
  skillBreakdown.sort((a, b) => b.accuracy - a.accuracy || b.total - a.total);

  const strengths = skillBreakdown.filter((item) => item.accuracy >= 75);
  const weaknesses = skillBreakdown.filter((item) => item.accuracy < 60);
  const evaluation = getAbilityEvaluation(scaledScore);

  return {
    scaledScore,
    theta: Number(theta.toFixed(2)),
    standardError,
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    accuracyPercent,
    weightedDifficultyScore,
    abilityTier: evaluation.tier,
    abilityDescription: evaluation.description,
    skillBreakdown,
    strengths,
    weaknesses,
  };
}
