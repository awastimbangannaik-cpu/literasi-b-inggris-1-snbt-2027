import { BookOpen, Home } from 'lucide-react';
import { getMotivationForSlide } from '../data/motivations';
import { FullscreenControl } from './FullscreenControl';
import { ProgressTracker } from './ProgressTracker';

interface HeaderMotivationProps {
  slideIndex: number;
  answeredCount: number;
  totalQuestions: number;
  onGoCover: () => void;
}

export function HeaderMotivation({
  slideIndex,
  answeredCount,
  totalQuestions,
  onGoCover,
}: HeaderMotivationProps) {
  const { header } = getMotivationForSlide(slideIndex);

  return (
    <header className="sticky top-0 z-30 border-b border-navy-800/80 bg-[#08152d] text-white shadow-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 lg:px-8 h-14">
        {/* Left: compact brand mark */}
        <button
          type="button"
          onClick={onGoCover}
          aria-label="Kembali ke halaman cover"
          className="flex items-center gap-2 text-left hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 rounded-md"
        >
          <BookOpen className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-bold tracking-tight">
            <span className="hidden lg:inline">LITERASI BAHASA INGGRIS · </span>
            GACOR MISTER JONAS 1
          </span>
        </button>

        {/* Center: rotating motivational SNBT 2027 line (visible on md+ to keep mobile sticky super slim) */}
        <p className="hidden md:block truncate text-xs font-medium text-cyan-200/95 tracking-wide">
          “{header}”
        </p>

        {/* Right: progress + cover + fullscreen */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <ProgressTracker
            answeredCount={answeredCount}
            totalQuestions={totalQuestions}
            compact
          />
          <button
            type="button"
            onClick={onGoCover}
            aria-label="Kembali ke Cover"
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cover</span>
          </button>
          <FullscreenControl variant="dark" />
        </div>
      </div>

      {/* Slim mobile-only motivation line underneath (kept super compact) */}
      <div className="md:hidden border-t border-white/10 px-4 py-1 text-center">
        <p className="truncate text-[11px] font-medium text-cyan-200/90">“{header}”</p>
      </div>
    </header>
  );
}
