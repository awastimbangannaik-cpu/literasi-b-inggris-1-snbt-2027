import { CheckCircle2, XCircle } from 'lucide-react';
import type { AnswerOption, OptionKey } from '../types/quiz';

interface AnswerOptionsProps {
  questionNumber: number;
  options: AnswerOption[];
  selectedKey?: OptionKey;
  correctKey: OptionKey;
  revealAnswer: boolean;
  onSelect: (key: OptionKey) => void;
}

export function AnswerOptions({
  questionNumber,
  options,
  selectedKey,
  correctKey,
  revealAnswer,
  onSelect,
}: AnswerOptionsProps) {
  return (
    <div
      className="space-y-2.5 mt-4"
      role="radiogroup"
      aria-label={`Pilihan jawaban soal nomor ${questionNumber}`}
    >
      {options.map((opt) => {
        const isSelected = selectedKey === opt.key;
        const isCorrectOption = opt.key === correctKey;

        let containerClass =
          'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-400 hover:bg-blue-50/60';
        let badgeClass = 'border-slate-300 bg-white text-slate-700';

        if (revealAnswer) {
          if (isCorrectOption) {
            containerClass = 'border-emerald-500 bg-emerald-50 text-emerald-950';
            badgeClass = 'border-emerald-600 bg-emerald-600 text-white';
          } else if (isSelected && !isCorrectOption) {
            containerClass = 'border-rose-400 bg-rose-50 text-rose-950';
            badgeClass = 'border-rose-600 bg-rose-600 text-white';
          }
        } else if (isSelected) {
          containerClass =
            'border-blue-600 bg-gradient-to-r from-blue-50 to-cyan-50/70 text-slate-950 shadow-sm';
          badgeClass = 'border-blue-600 bg-blue-600 text-white';
        }

        return (
          <button
            key={opt.key}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={`Soal ${questionNumber} opsi ${opt.key}: ${opt.text}`}
            onClick={() => onSelect(opt.key)}
            className={`group flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${containerClass}`}
          >
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors ${badgeClass}`}
            >
              {opt.key}
            </span>
            <span className="flex-1 text-sm sm:text-[15px] leading-relaxed font-medium">
              {opt.text}
            </span>
            {revealAnswer && isCorrectOption && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 shrink-0 mt-1">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Benar
              </span>
            )}
            {revealAnswer && isSelected && !isCorrectOption && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 shrink-0 mt-1">
                <XCircle className="h-4 w-4" aria-hidden="true" />
                Salah
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
