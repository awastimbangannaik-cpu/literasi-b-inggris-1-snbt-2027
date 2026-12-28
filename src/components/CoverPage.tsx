import { ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import heroArtwork from '../assets/images/cover_literacy_hero_1798433200293.jpg';
import { FullscreenControl } from './FullscreenControl';

interface CoverPageProps {
  answeredCount: number;
  totalQuestions: number;
  isSubmitted: boolean;
  onStart: () => void;
  onViewResult: () => void;
  onReset: () => void;
}

export function CoverPage({
  answeredCount,
  totalQuestions,
  isSubmitted,
  onStart,
  onViewResult,
  onReset,
}: CoverPageProps) {
  const hasProgress = answeredCount > 0 || isSubmitted;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#071226] text-white flex flex-col">
      {/* Subtle architectural background image with dark contrast scrim on left */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={heroArtwork}
          alt="Ilustrasi digital literasi bahasa Inggris dengan buku kaca bercahaya biru elektrik dan aksen cyan"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-right opacity-90"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071226] via-[#071226]/92 to-[#071226]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071226] via-transparent to-[#071226]/60"
          aria-hidden="true"
        />
        {/* Subtle geometric academic grid lines */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
      </div>

      {/* Minimal top bar (3-zone contract: wordmark, clean nav, single utility action) */}
      <header className="relative z-10 flex items-center justify-between gap-6 px-5 sm:px-8 lg:px-14 py-5 border-b border-white/10">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <BookOpen className="h-5 w-5 text-cyan-400" aria-hidden="true" />
          <span className="font-bold tracking-tight text-sm sm:text-base text-white">
            GACOR MISTER JONAS 1
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <span className="whitespace-nowrap shrink-0">Try Out SNBT 2027</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">20 Soal Asli PDF</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">Estimasi IRT 200–800</span>
        </nav>

        <div className="shrink-0">
          <FullscreenControl variant="dark" />
        </div>
      </header>

      {/* Main focal hero content */}
      <main className="relative z-10 flex-1 flex items-center px-5 sm:px-8 lg:px-14 py-12 lg:py-16">
        <div className="w-full max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-cyan-300 mb-5">
            Latihan dan Simulasi Try Out SNBT 2027
          </p>

          <h1
            className="text-[clamp(2.25rem,5.2vw,4.25rem)] font-extrabold tracking-tight leading-[1.06] text-white"
            style={{ textWrap: 'balance' }}
          >
            LITERASI DALAM{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400">
              BAHASA INGGRIS
            </span>
          </h1>

          <p className="mt-4 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-slate-100">
            GACOR MISTER JONAS 1
          </p>

          <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
            Simulasi terstruktur berbasis seluruh naskah soal dan stimulus asli PDF.
            Dilengkapi pengelompokan teks bacaan yang utuh, pembahasan formal &amp; cara cepat,
            narator audio bahasa Inggris dan Indonesia, serta estimasi skor IRT skala 200–800.
          </p>

          {/* Instructor identity */}
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300 border-t border-white/10 pt-5 max-w-xl">
            <span className="text-slate-400">Pengajar</span>
            <span aria-hidden="true" className="text-cyan-400">·</span>
            <span className="font-bold tracking-wide text-white">MISTER JONAS</span>
            <span aria-hidden="true" className="text-slate-600">|</span>
            <span className="text-slate-300 font-mono text-xs tabular-nums">
              {totalQuestions} soal · 2 teks bacaan
            </span>
          </div>

          {/* Primary CTA area */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="cover-cta-glow group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-electric-500 to-cyan-500 px-8 py-4 text-sm sm:text-base font-bold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{hasProgress && !isSubmitted ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
              <ArrowRight
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            {isSubmitted && (
              <button
                type="button"
                onClick={onViewResult}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-white/5 px-6 py-4 text-sm font-semibold text-cyan-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 cursor-pointer whitespace-nowrap shrink-0"
              >
                Lihat Hasil Terakhir
              </button>
            )}

            {hasProgress && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset Progres
              </button>
            )}
          </div>

          {hasProgress && (
            <p className="mt-4 text-xs sm:text-sm text-cyan-300/90 font-mono tabular-nums">
              Progres tersimpan otomatis: {answeredCount} / {totalQuestions} soal terjawab
              {isSubmitted ? ' · Sudah dikumpulkan' : ''}
            </p>
          )}
        </div>
      </main>

      {/* Bottom editorial specification strip */}
      <footer className="relative z-10 border-t border-white/10 bg-[#060f20]/70 px-5 sm:px-8 lg:px-14 py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
          <div>
            <p className="text-slate-400">Kelompok 1</p>
            <p className="font-semibold text-white mt-0.5 tabular-nums">Teks 1 · Soal 1–12</p>
          </div>
          <div>
            <p className="text-slate-400">Kelompok 2</p>
            <p className="font-semibold text-white mt-0.5 tabular-nums">Teks 2 · Soal 13–20</p>
          </div>
          <div>
            <p className="text-slate-400">Penilaian Simulasi</p>
            <p className="font-semibold text-white mt-0.5 tabular-nums">Model IRT 2PL · 200–800</p>
          </div>
          <div>
            <p className="text-slate-400">Narator Suara</p>
            <p className="font-semibold text-white mt-0.5">Web Speech · EN &amp; ID</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
