import { Info } from 'lucide-react';
import type { IRTResult } from '../types/quiz';

interface IRTScoringProps {
  result: IRTResult;
}

export function IRTScoring({ result }: IRTScoringProps) {
  // Position on 200-800 scale (0% to 100%)
  const barPercent = Math.max(0, Math.min(100, ((result.scaledScore - 200) / 600) * 100));

  return (
    <section
      aria-label="Ringkasan Estimasi Skor IRT"
      className="rounded-2xl border border-navy-800 bg-gradient-to-br from-[#071226] via-[#0d2246] to-[#0a1d3d] p-6 sm:p-8 text-white shadow-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-cyan-300">
            Estimasi Skor Simulasi IRT (Skala 200–800)
          </p>
          <div className="flex items-baseline gap-3">
            <span
              className="font-mono text-5xl sm:text-6xl font-bold tracking-tight tabular-nums text-white"
              data-testid="irt-score-value"
            >
              {result.scaledScore}
            </span>
            <span className="font-mono text-lg text-slate-400 tabular-nums">/ 800</span>
          </div>
          <p className="text-base sm:text-lg font-bold text-cyan-200">
            {result.abilityTier}
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
            {result.abilityDescription}
          </p>
        </div>

        {/* Clean numerical model summary */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:min-w-[290px]">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <p className="text-[11px] text-slate-400">Estimasi Kemampuan (θ)</p>
            <p className="font-mono text-xl font-bold tabular-nums text-white mt-0.5">
              {result.theta >= 0 ? `+${result.theta.toFixed(2)}` : result.theta.toFixed(2)}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <p className="text-[11px] text-slate-400">Standar Error (SE)</p>
            <p className="font-mono text-xl font-bold tabular-nums text-cyan-300 mt-0.5">
              ±{result.standardError.toFixed(2)}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <p className="text-[11px] text-slate-400">Skor Berbobot Kesulitan</p>
            <p className="font-mono text-xl font-bold tabular-nums text-sky-300 mt-0.5">
              {result.weightedDifficultyScore}%
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <p className="text-[11px] text-slate-400">Akurasi Mentah</p>
            <p className="font-mono text-xl font-bold tabular-nums text-white mt-0.5">
              {result.accuracyPercent}%
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal 200-800 scale bar */}
      <div className="mt-7">
        <div className="flex justify-between font-mono text-[11px] text-slate-400 tabular-nums mb-1.5">
          <span>200</span>
          <span>350</span>
          <span>500</span>
          <span>650</span>
          <span>800</span>
        </div>
        <div className="relative h-3 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 transition-all duration-500"
            style={{ width: `${barPercent}%` }}
          />
        </div>
      </div>

      {/* Transparent simulation disclaimer */}
      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-cyan-400/20 bg-white/5 px-4 py-3 text-xs text-slate-300 leading-relaxed">
        <Info className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="text-white">Catatan Metodologi IRT:</strong> Skor ini merupakan{' '}
          <strong className="text-cyan-200">estimasi simulasi IRT model 2PL</strong> (bukan skor resmi SNBT),
          karena PDF sumber tidak memuat parameter kalibrasi resmi panitia. Estimasi kemampuan (θ) dihitung
          dengan metode MAP/Maximum Likelihood Estimation yang stabil pada seluruh pola jawaban menggunakan
          parameter daya beda (<em>a</em>) dan tingkat kesulitan (<em>b</em>) terkalibrasi simulasi, lalu
          ditransformasikan secara konsisten ke rentang 200–800.
        </p>
      </div>
    </section>
  );
}
