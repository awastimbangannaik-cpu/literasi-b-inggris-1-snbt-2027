import { ChevronDown, ChevronUp } from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/quiz';
import { AnswerOptions } from './AnswerOptions';
import { AudioNarrator } from './AudioNarrator';
import { DiscussionPanel } from './DiscussionPanel';

interface QuestionCardProps {
  question: QuestionItem;
  selectedKey?: OptionKey;
  isActive: boolean;
  isDiscussionOpen: boolean;
  onSelectOption: (questionNumber: number, key: OptionKey) => void;
  onToggleDiscussion: (questionNumber: number) => void;
  onFocusQuestion: (questionNumber: number) => void;
}

export function QuestionCard({
  question,
  selectedKey,
  isActive,
  isDiscussionOpen,
  onSelectOption,
  onToggleDiscussion,
  onFocusQuestion,
}: QuestionCardProps) {
  const isAnswered = selectedKey !== undefined;
  const optionSpeechText = question.options.map((o) => `Option ${o.key}: ${o.text}.`).join(' ');
  const fullQuestionSpeech = `Question ${question.number}. ${question.stem} ${optionSpeechText}`;

  return (
    <article
      id={`question-${question.number}`}
      onClick={() => onFocusQuestion(question.number)}
      aria-label={`Soal nomor ${question.number}`}
      className={`question-wave-frame scroll-mt-24 ${
        isActive ? 'question-wave-frame--active' : ''
      } ${isAnswered ? 'question-wave-frame--answered' : ''}`}
    >
      <div className="question-wave-inner p-4 sm:p-6">
        {/* Top quiet unboxed metadata header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono font-bold text-sm tabular-nums text-navy-900">
              Soal {question.number}
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-600 font-medium">{question.category}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-500">Tingkat {question.difficultyLabel}</span>
          </div>

          <span
            className={`font-mono text-[11px] font-semibold tabular-nums ${
              isAnswered ? 'text-emerald-700' : 'text-slate-400'
            }`}
          >
            {isAnswered ? `Terjawab (${selectedKey})` : 'Belum dijawab'}
          </span>
        </div>

        {/* Verbatim English Question Stem */}
        <h3 className="mt-4 text-base sm:text-[17px] leading-[1.6] font-semibold text-slate-900">
          {question.stemSpans
            ? question.stemSpans.map((span, idx) => (
                <span
                  key={idx}
                  className={`${span.italic ? 'italic' : ''} ${span.underline ? 'underline underline-offset-4' : ''}`}
                >
                  {span.text}
                </span>
              ))
            : question.stem}
        </h3>

        {/* English Audio Narrator for Question + Options */}
        <div className="mt-3">
          <AudioNarrator
            narratorId={`question-${question.number}`}
            text={fullQuestionSpeech}
            defaultLang="en-US"
            label={`Audio Soal ${question.number}`}
          />
        </div>

        {/* Answer Options */}
        <AnswerOptions
          questionNumber={question.number}
          options={question.options}
          selectedKey={selectedKey}
          correctKey={question.correctKey}
          revealAnswer={isDiscussionOpen}
          onSelect={(key) => onSelectOption(question.number, key)}
        />

        {/* Mandatory BUKA PEMBAHASAN button directly at end of each question */}
        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleDiscussion(question.number);
            }}
            aria-expanded={isDiscussionOpen}
            aria-controls={`discussion-${question.number}`}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
              isDiscussionOpen
                ? 'border-navy-800 bg-navy-900 text-white hover:bg-navy-800'
                : 'border-blue-600/30 bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-800 hover:border-blue-500 hover:from-blue-100 hover:to-cyan-100'
            }`}
          >
            <span>{isDiscussionOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
            {isDiscussionOpen ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <span className="hidden sm:inline text-[11px] text-slate-400">
            Formal &amp; Cara Cepat
          </span>
        </div>

        {/* Hidden-by-default discussion panel */}
        {isDiscussionOpen && (
          <div id={`discussion-${question.number}`}>
            <DiscussionPanel question={question} selectedKey={selectedKey} />
          </div>
        )}
      </div>
    </article>
  );
}
