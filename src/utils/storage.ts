import type { OptionKey, SavedProgress } from '../types/quiz';

const STORAGE_KEY = 'snbt2027_mister_jonas_literasi_1_v1';
const VALID_OPTIONS = new Set<OptionKey>(['A', 'B', 'C', 'D', 'E']);

export function createEmptyProgress(defaultGroupId = 'passage-1'): SavedProgress {
  return {
    answers: {},
    activeGroupId: defaultGroupId,
    activeQuestionNumber: 1,
    isSubmitted: false,
    submittedAt: null,
    updatedAt: new Date().toISOString(),
  };
}

export function loadProgress(defaultGroupId = 'passage-1'): SavedProgress {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createEmptyProgress(defaultGroupId);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress(defaultGroupId);
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const sanitizedAnswers: Record<number, OptionKey> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const num = Number(k);
        if (Number.isInteger(num) && num >= 1 && num <= 20 && VALID_OPTIONS.has(v as OptionKey)) {
          sanitizedAnswers[num] = v as OptionKey;
        }
      }
    }
    return {
      answers: sanitizedAnswers,
      activeGroupId:
        typeof parsed.activeGroupId === 'string' && parsed.activeGroupId.length > 0
          ? parsed.activeGroupId
          : defaultGroupId,
      activeQuestionNumber:
        typeof parsed.activeQuestionNumber === 'number' &&
        parsed.activeQuestionNumber >= 1 &&
        parsed.activeQuestionNumber <= 20
          ? parsed.activeQuestionNumber
          : 1,
      isSubmitted: Boolean(parsed.isSubmitted),
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
      updatedAt:
        typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return createEmptyProgress(defaultGroupId);
  }
}

export function saveProgress(progress: SavedProgress): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const payload: SavedProgress = {
      ...progress,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore safely
  }
}

export function hasSavedActivity(progress: SavedProgress): boolean {
  return Object.keys(progress.answers).length > 0 || progress.isSubmitted;
}
