import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ConfirmDialog } from './components/ConfirmDialog';
import { CoverPage } from './components/CoverPage';
import { FooterMotivation } from './components/FooterMotivation';
import { HeaderMotivation } from './components/HeaderMotivation';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigation } from './components/QuestionNavigation';
import { ResultPage } from './components/ResultPage';
import { StimulusViewer } from './components/StimulusViewer';
import {
  ALL_QUESTIONS,
  getGroupByQuestionNumber,
  getQuestionsByGroup,
} from './data/questions';
import { STIMULUS_GROUPS } from './data/stimuli';
import type { AppView, OptionKey, SavedProgress } from './types/quiz';
import { calculateIRTResult } from './utils/irtScoring';
import {
  clearProgress,
  createEmptyProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';

function getInitialView(): AppView {
  if (typeof window === 'undefined') return 'cover';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return 'quiz';
  return 'cover';
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress(STIMULUS_GROUPS[0].id));
  const [view, setView] = useState<AppView>(() => getInitialView());
  const [openDiscussions, setOpenDiscussions] = useState<Record<number, boolean>>({});
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
  const [pendingScrollNumber, setPendingScrollNumber] = useState<number | null>(null);

  // Persist every progress change automatically to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Smoothly scroll to targeted question after switching stimulus group slide
  useEffect(() => {
    if (view !== 'quiz' || pendingScrollNumber === null) return;
    const targetId = `question-${pendingScrollNumber}`;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScrollNumber(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [view, progress.activeGroupId, pendingScrollNumber]);

  const activeGroup = useMemo(
    () => STIMULUS_GROUPS.find((g) => g.id === progress.activeGroupId) ?? STIMULUS_GROUPS[0],
    [progress.activeGroupId]
  );

  const activeGroupQuestions = useMemo(
    () => getQuestionsByGroup(activeGroup.id),
    [activeGroup.id]
  );

  const answeredCount = Object.keys(progress.answers).length;
  const unansweredCount = ALL_QUESTIONS.length - answeredCount;

  const irtResult = useMemo(
    () => calculateIRTResult(ALL_QUESTIONS, progress.answers),
    [progress.answers]
  );

  const handleSelectOption = (questionNumber: number, key: OptionKey) => {
    const group = getGroupByQuestionNumber(questionNumber);
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionNumber]: key,
      },
      activeGroupId: group.id,
      activeQuestionNumber: questionNumber,
    }));
  };

  const handleToggleDiscussion = (questionNumber: number) => {
    setOpenDiscussions((prev) => ({
      ...prev,
      [questionNumber]: !prev[questionNumber],
    }));
  };

  const handleSelectQuestion = (questionNumber: number) => {
    const group = getGroupByQuestionNumber(questionNumber);
    setProgress((prev) => ({
      ...prev,
      activeGroupId: group.id,
      activeQuestionNumber: questionNumber,
    }));
    setPendingScrollNumber(questionNumber);
  };

  const handleSelectGroup = (groupId: string) => {
    const group = STIMULUS_GROUPS.find((g) => g.id === groupId);
    if (!group) return;
    const firstQ = group.questionNumbers[0];
    setProgress((prev) => ({
      ...prev,
      activeGroupId: group.id,
      activeQuestionNumber: firstQ,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevQuestion = () => {
    const nextNum = Math.max(1, progress.activeQuestionNumber - 1);
    handleSelectQuestion(nextNum);
  };

  const handleNextQuestion = () => {
    const nextNum = Math.min(ALL_QUESTIONS.length, progress.activeQuestionNumber + 1);
    handleSelectQuestion(nextNum);
  };

  const handleRequestSubmit = () => {
    if (unansweredCount > 0) {
      setSubmitDialogOpen(true);
    } else {
      confirmSubmit();
    }
  };

  const confirmSubmit = () => {
    setSubmitDialogOpen(false);
    setProgress((prev) => ({
      ...prev,
      isSubmitted: true,
      submittedAt: new Date().toISOString(),
    }));
    setView('result');
    window.scrollTo(0, 0);
  };

  const handleConfirmReset = () => {
    setResetDialogOpen(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearProgress();
    setProgress(createEmptyProgress(STIMULUS_GROUPS[0].id));
    setOpenDiscussions({});
    setView('quiz');
    window.scrollTo(0, 0);
  };

  const handleReviewQuestion = (questionNumber: number) => {
    const group = getGroupByQuestionNumber(questionNumber);
    setOpenDiscussions((prev) => ({ ...prev, [questionNumber]: true }));
    setProgress((prev) => ({
      ...prev,
      activeGroupId: group.id,
      activeQuestionNumber: questionNumber,
    }));
    setView('quiz');
    setPendingScrollNumber(questionNumber);
  };

  const activeGroupIndex = STIMULUS_GROUPS.findIndex((g) => g.id === activeGroup.id);
  const prevGroup = activeGroupIndex > 0 ? STIMULUS_GROUPS[activeGroupIndex - 1] : null;
  const nextGroup =
    activeGroupIndex < STIMULUS_GROUPS.length - 1
      ? STIMULUS_GROUPS[activeGroupIndex + 1]
      : null;

  return (
    <>
      {view === 'cover' && (
        <CoverPage
          answeredCount={answeredCount}
          totalQuestions={ALL_QUESTIONS.length}
          isSubmitted={progress.isSubmitted}
          onStart={() => {
            setView('quiz');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onViewResult={() => {
            setView('result');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onReset={() => setResetDialogOpen(true)}
        />
      )}

      {view === 'quiz' && (
        <div className="min-h-screen bg-[#f4f7fb] text-slate-900 flex flex-col">
          <HeaderMotivation
            slideIndex={activeGroup.slideIndex}
            answeredCount={answeredCount}
            totalQuestions={ALL_QUESTIONS.length}
            onGoCover={() => {
              if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
              setView('cover');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-6">
            {/* Compact group slide header */}
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-blue-700 tracking-wide">
                  Slide Kelompok {activeGroup.slideIndex + 1} dari {STIMULUS_GROUPS.length} · Soal{' '}
                  {activeGroup.questionNumbers[0]}–
                  {activeGroup.questionNumbers[activeGroup.questionNumbers.length - 1]}
                </p>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-navy-900 mt-0.5">
                  {activeGroup.subtitle}
                </h1>
              </div>

              <div className="flex items-center gap-2">
                {prevGroup && (
                  <button
                    type="button"
                    onClick={() => handleSelectGroup(prevGroup.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Teks {prevGroup.slideIndex + 1}
                  </button>
                )}
                {nextGroup && (
                  <button
                    type="button"
                    onClick={() => handleSelectGroup(nextGroup.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Teks {nextGroup.slideIndex + 1}
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Two-Zone Split Layout: sticky PDF stimulus on left, grouped questions on right */}
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] gap-6 items-start">
              <div className="lg:sticky lg:top-[4.75rem]">
                <StimulusViewer group={activeGroup} />
              </div>

              <div className="space-y-6">
                {activeGroupQuestions.map((question) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    selectedKey={progress.answers[question.number]}
                    isActive={progress.activeQuestionNumber === question.number}
                    isDiscussionOpen={Boolean(openDiscussions[question.number])}
                    onSelectOption={handleSelectOption}
                    onToggleDiscussion={handleToggleDiscussion}
                    onFocusQuestion={(num) =>
                      setProgress((prev) => ({
                        ...prev,
                        activeQuestionNumber: num,
                      }))
                    }
                  />
                ))}

                {/* Bottom slide switch convenience */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                  {prevGroup ? (
                    <button
                      type="button"
                      onClick={() => handleSelectGroup(prevGroup.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Kembali ke {prevGroup.title}
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500">Akhir Kelompok Soal 1–12</span>
                  )}

                  {nextGroup ? (
                    <button
                      type="button"
                      onClick={() => handleSelectGroup(nextGroup.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Lanjut ke {nextGroup.title}
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRequestSubmit}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2 text-xs font-bold text-white hover:from-blue-700 hover:to-cyan-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Selesai &amp; Kumpulkan Jawaban
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Full Question Navigation & Submit Bar */}
            <QuestionNavigation
              answers={progress.answers}
              activeGroupId={activeGroup.id}
              activeQuestionNumber={progress.activeQuestionNumber}
              totalQuestions={ALL_QUESTIONS.length}
              onSelectQuestion={handleSelectQuestion}
              onSelectGroup={handleSelectGroup}
              onPrevQuestion={handlePrevQuestion}
              onNextQuestion={handleNextQuestion}
              onSubmit={handleRequestSubmit}
              onReset={() => setResetDialogOpen(true)}
            />
          </main>

          <FooterMotivation slideIndex={activeGroup.slideIndex} />
        </div>
      )}

      {view === 'result' && (
        <ResultPage
          result={irtResult}
          questions={ALL_QUESTIONS}
          answers={progress.answers}
          onReviewQuestion={handleReviewQuestion}
          onBackToQuiz={() => {
            setView('quiz');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onGoCover={() => {
            setView('cover');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onReset={() => setResetDialogOpen(true)}
        />
      )}

      {/* Confirm Reset Dialog */}
      <ConfirmDialog
        open={resetDialogOpen}
        title="Reset Seluruh Progres?"
        description="Semua jawaban yang sudah dipilih, progres tersimpan, dan hasil perhitungan sebelumnya akan dihapus secara permanen agar Anda dapat mengulang latihan dari awal."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        danger
        onConfirm={handleConfirmReset}
        onCancel={() => setResetDialogOpen(false)}
      />

      {/* Confirm Submit with Unanswered Items Dialog */}
      <ConfirmDialog
        open={submitDialogOpen}
        title="Kumpulkan Jawaban Sekarang?"
        description={`Masih terdapat ${unansweredCount} soal yang belum dijawab dari total ${ALL_QUESTIONS.length} soal. Soal yang kosong akan dihitung belum terjawab pada estimasi skor IRT. Lanjutkan pengumpulan?`}
        confirmLabel="Ya, Kumpulkan"
        cancelLabel="Kembali Mengerjakan"
        onConfirm={confirmSubmit}
        onCancel={() => setSubmitDialogOpen(false)}
      />
    </>
  );
}
