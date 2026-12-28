export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type SkillCategory =
  | 'Main Idea & Emphasis'
  | 'Explicit Information'
  | 'Reference Words'
  | 'Vocabulary in Context'
  | 'Inference & Evaluation'
  | "Author's Purpose & Comparison"
  | 'Tone & Attitude'
  | 'Text Structure & Prediction'
  | 'True / False Verification';

export interface TextSpan {
  text: string;
  italic?: boolean;
  underline?: boolean;
  highlight?: boolean;
}

export interface StimulusParagraph {
  id: string;
  number: number;
  spans: TextSpan[];
  plainText: string;
}

export interface StimulusGroup {
  id: string;
  slideIndex: number;
  title: string;
  subtitle: string;
  sourceNote: string;
  questionNumbers: number[];
  paragraphs: StimulusParagraph[];
  plainText: string;
}

export interface AnswerOption {
  key: OptionKey;
  text: string;
}

export interface IRTParams {
  /** Discrimination parameter (a > 0): higher means better differentiates ability */
  a: number;
  /** Difficulty parameter (b): typically -2.5 (easy) to +2.5 (hard) */
  b: number;
}

export interface QuestionItem {
  id: string;
  number: number;
  groupId: string;
  category: SkillCategory;
  stem: string;
  stemSpans?: TextSpan[];
  options: AnswerOption[];
  correctKey: OptionKey;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sulit';
  irt: IRTParams;
  explanation: {
    evidenceQuote: string;
    evidenceLocation: string;
    formal: string;
    fastTrack: string;
    assessedAspect: string;
  };
}

export interface SkillBreakdownItem {
  category: SkillCategory;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
  status: 'Kuat' | 'Cukup' | 'Perlu Dilatih';
}

export interface IRTResult {
  scaledScore: number;
  theta: number;
  standardError: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  accuracyPercent: number;
  weightedDifficultyScore: number;
  abilityTier: string;
  abilityDescription: string;
  skillBreakdown: SkillBreakdownItem[];
  strengths: SkillBreakdownItem[];
  weaknesses: SkillBreakdownItem[];
}

export interface SavedProgress {
  answers: Record<number, OptionKey>;
  activeGroupId: string;
  activeQuestionNumber: number;
  isSubmitted: boolean;
  submittedAt: string | null;
  updatedAt: string;
}

export type AppView = 'cover' | 'quiz' | 'result';
