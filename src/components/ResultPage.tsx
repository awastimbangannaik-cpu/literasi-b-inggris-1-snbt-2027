import { AlertTriangle, ArrowLeft, CheckCircle2, Home, RotateCcw, TrendingUp, XCircle } from 'lucide-react';
import { getResultMotivation } from '../data/motivations';
import type { IRTResult, OptionKey, QuestionItem } from '../types/quiz';
import { FooterMotivation } from './FooterMotivation';
import { HeaderMotivation } from './HeaderMotivation';
import { IRTScoring } from './IRTScoring';

interface ResultPageProps {
  result: IRTResult;
  questions: QuestionItem[];
  answers: Record<number, OptionKey>;
  onReviewQuestion: (questionNumber: number) => void;
  onBackToQuiz: () => void;
  onGoCover: () => void;
  onReset: () => void;
}

export function ResultPage({
  result,
  questions,
  answers,
  onReviewQuestion,
  onBackToQuiz,
  onGoCover,
  onReset,
}: ResultPageProps) {
  const motivation = getResultMotivation(result.scaledScore);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <HeaderMotivation
        slideIndex={3}
        answeredCount={result.correctCount + result.wrongCount}
        totalQuestions={result.totalQuestions}
        onGoCover={onGoCover}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Title & actions */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-700">
              Laporan Evaluasi Try Out SNBT 2027
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-900">
              Hasil Latihan — Gacor Mister Jonas 1
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">{motivation}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onBackToQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kembali ke Soal
            </button>
            <button
              type="button"
              onClick={onGoCover}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              Cover
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              RESET PROGRES
            </button>
          </div>
        </div>

        {/* IRT Score Panel */}
        <IRTScoring result={result} />

        {/* Answer summary KPIs */}
        <section
          aria-label="Statistik Jawaban"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Jawaban Benar
            </div>
            <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-navy-900">
              {result.correctCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              Jawaban Salah
            </div>
            <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-navy-900">
              {result.wrongCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
              Belum Dijawab
            </div>
            <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-navy-900">
              {result.unansweredCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
              Persentase Akurasi
            </div>
            <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-bold tabular-nums text-navy-900">
              {result.accuracyPercent}%
            </p>
          </div>
        </section>

        {/* Strengths & Weaknesses */}
        <section className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-emerald-200 bg-white p-5">
            <h2 className="text-sm font-bold text-emerald-800 mb-3">
              Kekuatan Utama
            </h2>
            {result.strengths.length > 0 ? (
              <ul className="space-y-2 text-sm text-slate-700">
                {result.strengths.map((item) => (
                  <li key={item.category} className="flex items-center justify-between gap-3">
                    <span>{item.category}</span>
                    <span className="font-mono text-xs font-bold tabular-nums text-emerald-700">
                      {item.correct}/{item.total} ({item.accuracy}%)
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">
                Belum ada kategori dengan akurasi ≥ 75%. Gunakan pembahasan untuk menguatkan pemahaman tiap indikator.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-amber-200 bg-white p-5">
            <h2 className="text-sm font-bold text-amber-800 mb-3">
              Area yang Perlu Dilatih
            </h2>
            {result.weaknesses.length > 0 ? (
              <ul className="space-y-2 text-sm text-slate-700">
                {result.weaknesses.map((item) => (
                  <li key={item.category} className="flex items-center justify-between gap-3">
                    <span>{item.category}</span>
                    <span className="font-mono text-xs font-bold tabular-nums text-amber-800">
                      {item.correct}/{item.total} ({item.accuracy}%)
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">
                Tidak ada kategori lemah di bawah 60%! Pertahankan konsistensi dan kecepatan membaca.
              </p>
            )}
          </div>
        </section>

        {/* Full Category Breakdown */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-navy-900 mb-4">
            Analisis Kemampuan per Kategori Literasi
          </h2>
          <div className="space-y-3.5">
            {result.skillBreakdown.map((item) => (
              <div key={item.category} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-semibold text-slate-800">{item.category}</span>
                  <span className="font-mono text-xs tabular-nums text-slate-600">
                    {item.correct}/{item.total} benar · {item.accuracy}% ·{' '}
                    <span
                      className={
                        item.status === 'Kuat'
                          ? 'text-emerald-700 font-bold'
                          : item.status === 'Cukup'
                            ? 'text-blue-700 font-bold'
                            : 'text-amber-700 font-bold'
                      }
                    >
                      {item.status}
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      item.status === 'Kuat'
                        ? 'bg-emerald-500'
                        : item.status === 'Cukup'
                          ? 'bg-blue-500'
                          : 'bg-amber-500'
                    }`}
                    style={{ width: `${item.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Item-by-item review table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-navy-900 mb-1">
            Tinjauan Jawaban per Soal
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Klik nomor soal untuk membuka langsung pembahasan formal &amp; cara cepatnya.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-semibold">No</th>
                  <th className="py-2 pr-3 font-semibold">Kategori</th>
                  <th className="py-2 pr-3 font-semibold">Kesulitan</th>
                  <th className="py-2 pr-3 font-semibold">Jawabanmu</th>
                  <th className="py-2 pr-3 font-semibold">Kunci</th>
                  <th className="py-2 pr-3 font-semibold">Status</th>
                  <th className="py-2 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {questions.map((q) => {
                  const chosen = answers[q.number];
                  const statusLabel =
                    chosen === undefined
                      ? 'Kosong'
                      : chosen === q.correctKey
                        ? 'Benar'
                        : 'Salah';
                  return (
                    <tr key={q.id} className="hover:bg-slate-50">
                      <td className="py-2.5 pr-3 font-mono font-bold tabular-nums text-navy-900">
                        {q.number}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-700">{q.category}</td>
                      <td className="py-2.5 pr-3 text-slate-600">{q.difficultyLabel}</td>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-slate-800">
                        {chosen ?? '—'}
                      </td>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-emerald-700">
                        {q.correctKey}
                      </td>
                      <td className="py-2.5 pr-3 font-semibold">
                        <span
                          className={
                            statusLabel === 'Benar'
                              ? 'text-emerald-700'
                              : statusLabel === 'Salah'
                                ? 'text-rose-700'
                                : 'text-amber-700'
                          }
                        >
                          {statusLabel}
                        </span>
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => onReviewQuestion(q.number)}
                          className="text-xs font-semibold text-blue-700 hover:text-cyan-700 hover:underline cursor-pointer whitespace-nowrap"
                        >
                          Bahas
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <FooterMotivation slideIndex={4} />
    </div>
  );
}
