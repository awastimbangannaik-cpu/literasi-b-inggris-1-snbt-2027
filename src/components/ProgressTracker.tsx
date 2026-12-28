interface ProgressTrackerProps {
  answeredCount: number;
  totalQuestions: number;
  compact?: boolean;
}

export function ProgressTracker({
  answeredCount,
  totalQuestions,
  compact = false,
}: ProgressTrackerProps) {
  const percent =
    totalQuestions > 0 ? Math.min(100, Math.round((answeredCount / totalQuestions) * 100)) : 0;

  if (compact) {
    return (
      <div className="flex items-center gap-2 whitespace-nowrap shrink-0" aria-label={`Progres ${answeredCount} dari ${totalQuestions} soal`}>
        <div className="hidden sm:block w-20 h-1.5 rounded-full bg-slate-700/80 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-300 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums text-cyan-200">
          {answeredCount}/{totalQuestions}
        </span>
      </div>
    );
  }

  return (
    <div className="w-full" aria-label={`Progres pengerjaan ${answeredCount} dari ${totalQuestions} soal`}>
      <div className="flex items-baseline justify-between gap-3 text-xs mb-1.5">
        <span className="font-semibold text-slate-700">Progres Pengerjaan</span>
        <span className="font-mono font-semibold tabular-nums text-blue-700">
          {answeredCount} / {totalQuestions} ({percent}%)
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
