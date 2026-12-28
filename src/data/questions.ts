import { QUESTIONS_GROUP_1 } from './questionsGroup1';
import { QUESTIONS_GROUP_2 } from './questionsGroup2';
import { STIMULUS_GROUPS } from './stimuli';
import type { QuestionItem } from '../types/quiz';

export const ALL_QUESTIONS: QuestionItem[] = [...QUESTIONS_GROUP_1, ...QUESTIONS_GROUP_2];

export const TOTAL_QUESTIONS_EXPECTED = 20;

export function getQuestionsByGroup(groupId: string): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.groupId === groupId);
}

export function getGroupByQuestionNumber(questionNumber: number) {
  return STIMULUS_GROUPS.find((g) => g.questionNumbers.includes(questionNumber)) ?? STIMULUS_GROUPS[0];
}

export interface IntegrityReport {
  valid: boolean;
  totalQuestions: number;
  expectedQuestions: number;
  issues: string[];
}

/**
 * Internal validator ensuring app data faithfully preserves the exact count,
 * sequential numbering, stimulus grouping, answer keys, and explanations.
 */
export function validateQuestionBank(): IntegrityReport {
  const issues: string[] = [];

  if (ALL_QUESTIONS.length !== TOTAL_QUESTIONS_EXPECTED) {
    issues.push(`Jumlah soal (${ALL_QUESTIONS.length}) tidak sesuai PDF (${TOTAL_QUESTIONS_EXPECTED}).`);
  }

  for (let i = 0; i < ALL_QUESTIONS.length; i += 1) {
    const q = ALL_QUESTIONS[i];
    const expectedNum = i + 1;
    if (q.number !== expectedNum) {
      issues.push(`Urutan soal indeks ${i} tidak sesuai: ditemukan nomor ${q.number}, seharusnya ${expectedNum}.`);
    }
    if (q.options.length !== 5) {
      issues.push(`Soal ${q.number} tidak memiliki 5 opsi A–E.`);
    }
    const keys = q.options.map((o) => o.key).join('');
    if (keys !== 'ABCDE') {
      issues.push(`Urutan opsi soal ${q.number} tidak sesuai: ${keys}.`);
    }
    if (!['A', 'B', 'C', 'D', 'E'].includes(q.correctKey)) {
      issues.push(`Kunci jawaban soal ${q.number} tidak valid.`);
    }
    if (!q.explanation.formal.trim() || !q.explanation.fastTrack.trim()) {
      issues.push(`Pembahasan soal ${q.number} belum lengkap.`);
    }
    const group = STIMULUS_GROUPS.find((g) => g.id === q.groupId);
    if (!group || !group.questionNumbers.includes(q.number)) {
      issues.push(`Pengelompokan stimulus soal ${q.number} tidak konsisten.`);
    }
  }

  return {
    valid: issues.length === 0,
    totalQuestions: ALL_QUESTIONS.length,
    expectedQuestions: TOTAL_QUESTIONS_EXPECTED,
    issues,
  };
}
