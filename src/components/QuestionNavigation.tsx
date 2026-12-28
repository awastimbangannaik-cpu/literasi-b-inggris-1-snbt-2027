import { ChevronLeft, ChevronRight, RotateCcw, Send } from 'lucide-react';
import { STIMULUS_GROUPS } from '../data/stimuli';
import type { OptionKey } from '../types/quiz';
import { ProgressTracker } from './ProgressTracker';

interface QuestionNavigationProps {
  answers: Record<number, OptionKey>;
  activeGroupId: string;
  activeQuestionNumber: number;
  totalQuestions: number;
  onSelectQuestion: (questionNumber: number) => void;
  onSelectGroup: (groupId: string) => void;
  onPrevQuestion: () => void;
  onNextQuestion: () => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function QuestionNavigation({
  answers,
  activeGroupId,
  activeQuestionNumber,
  totalQuestions,
  onSelectQuestion,
  onSelectGroup,
  onPrevQuestion,
  onNextQuestion,
  onSubmit,
  onReset,
}: QuestionNavigationProps) {
  const answeredCount = Object.keys(answers).length;
  const activeGroupIdx = STIMULUS_GROUPS.findIndex((g) => g.id === activeGroupId);
  const canPrev = activeQuestionNumber > 1;
  const canNext = activeQuestionNumber < totalQuestions;

  return (
    <nav
      aria-label="Navigasi nomor soal"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-4"
    >
      {/* Top progress summary */}
      <ProgressTracker answeredCount={answeredCount} totalQuestions={totalQuestions} />

      {/* Stimulus group slide tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {STIMULUS_GROUPS.map((group) => {
          const isCurrentGroup = group.id === activeGroupId;
          const groupAnswered = group.questionNumbers.filter((n) => answers[n] !== undefined).length;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => onSelectGroup(group.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isCurrentGroup
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              Slide {group.slideIndex + 1}: Soal {group.questionNumbers[0]}–
              {group.questionNumbers[group.questionNumbers.length - 1]}{' '}
              <span className="font-mono opacity-80 tabular-nums">
                ({groupAnswered}/{group.questionNumbers.length})
              </span>
            </button>
          );
        })}
      </div>

      {/* Number grid grouped faithfully by stimulus */}
      <div className="space-y-3">
        {STIMULUS_GROUPS.map((group) => (
          <div key={group.id}>
            <p className="text-[11px] font-semibold text-slate-500 mb-1.5">
              Teks Bacaan {group.slideIndex + 1} (No. {group.questionNumbers[0]}–
              {group.questionNumbers[group.questionNumbers.length - 1]})
            </p>
            <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
              {group.questionNumbers.map((num) => {
                const isCurrent = num === activeQuestionNumber;
                const isAnswered = answers[num] !== undefined;

                let btnClass =
                  'border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700';
                if (isAnswered) {
                  btnClass =
                    'border-emerald-500 bg-emerald-50 text-emerald-800 hover:bg-emerald-100';
                }
                if (isCurrent) {
                  btnClass =
                    'border-blue-600 bg-navy-900 text-white ring-2 ring-cyan-400/70';
                }

                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onSelectQuestion(num)}
                    aria-label={`Ke soal nomor ${num} (${isAnswered ? `terjawab ${answers[num]}` : 'belum dijawab'})`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`h-9 rounded-lg border font-mono text-xs font-bold tabular-nums transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${btnClass}`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Legend (unboxed, clean, color-blind friendly) */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 border-t border-slate-100 pt-2.5">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-navy-900 ring-1 ring-cyan-400" aria-hidden="true" />
          Aktif
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm border border-emerald-500 bg-emerald-100" aria-hidden="true" />
          Terjawab ({answeredCount})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm border border-slate-300 bg-white" aria-hidden="true" />
          Belum ({totalQuestions - answeredCount})
        </span>
      </div>

      {/* Prev / Next / Submit / Reset controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevQuestion}
            disabled={!canPrev}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Sebelumnya
          </button>
          <button
            type="button"
            onClick={onNextQuestion}
            disabled={!canNext}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Berikutnya
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            RESET PROGRES
          </button>
          <button
            type="button"
            onClick={onSubmit}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:from-blue-700 hover:to-cyan-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Selesai &amp; Kumpulkan
          </button>
        </div>
      </div>

      {/* Group hint */}
      {activeGroupIdx === 0 && (
        <p className="text-[11px] text-slate-500">
          Seluruh soal nomor 1–12 berada pada satu slide stimulus Teks Bacaan 1. Klik nomor 13–20 untuk berpindah ke Teks Bacaan 2.
        </p>
      )}
    </nav>
  );
}
