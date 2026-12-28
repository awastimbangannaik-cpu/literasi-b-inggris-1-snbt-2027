import { BookCheck, CheckCircle2, Zap } from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/quiz';
import { AudioNarrator } from './AudioNarrator';

interface DiscussionPanelProps {
  question: QuestionItem;
  selectedKey?: OptionKey;
}

export function DiscussionPanel({ question, selectedKey }: DiscussionPanelProps) {
  const isCorrect = selectedKey === question.correctKey;
  const isAnswered = selectedKey !== undefined;

  const narrationText = [
    `Pembahasan soal nomor ${question.number}. Kunci jawaban adalah pilihan ${question.correctKey}.`,
    `Aspek yang diuji adalah ${question.explanation.assessedAspect}.`,
    `Bukti pada teks berada di ${question.explanation.evidenceLocation}, yaitu "${question.explanation.evidenceQuote}".`,
    `Pembahasan formal: ${question.explanation.formal}`,
    `Pembahasan cara cepat: ${question.explanation.fastTrack}`,
  ].join(' ');

  return (
    <div
      className="mt-4 rounded-xl border border-cyan-200 bg-gradient-to-b from-slate-50 to-cyan-50/35 p-4 sm:p-5 space-y-4"
      aria-label={`Pembahasan soal nomor ${question.number}`}
    >
      {/* Answer key header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span>
            Kunci Jawaban:{' '}
            <span className="font-mono text-emerald-700">{question.correctKey}</span>
          </span>
          {isAnswered && (
            <span
              className={`text-xs font-semibold ${
                isCorrect ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              · {isCorrect ? 'Jawabanmu tepat' : `Pilihanmu: ${selectedKey}`}
            </span>
          )}
        </div>
        <span className="text-[11px] font-medium text-slate-600">
          {question.explanation.assessedAspect}
        </span>
      </div>

      {/* Textual evidence */}
      <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
        <p className="text-[11px] font-bold text-blue-700 mb-1">
          Bukti Teks · {question.explanation.evidenceLocation}
        </p>
        <p className="font-serif italic text-sm text-slate-800 leading-relaxed">
          “{question.explanation.evidenceQuote}”
        </p>
      </div>

      {/* Two mandatory approaches: Formal & Cara Cepat */}
      <div className="grid gap-3">
        <div className="rounded-lg border border-blue-200/80 bg-white p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-navy-900 mb-1.5">
            <BookCheck className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
            PEMBAHASAN FORMAL
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
            {question.explanation.formal}
          </p>
        </div>

        <div className="rounded-lg border border-cyan-300/80 bg-white p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-800 mb-1.5">
            <Zap className="h-4 w-4 text-cyan-600 shrink-0" aria-hidden="true" />
            PEMBAHASAN CARA CEPAT
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
            {question.explanation.fastTrack}
          </p>
        </div>
      </div>

      {/* Audio narrator for discussion (mixed Indonesian & English quotes) */}
      <AudioNarrator
        narratorId={`discussion-${question.number}`}
        text={narrationText}
        defaultLang="id-ID"
        label="Narator Pembahasan"
      />
    </div>
  );
}
