import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, FileText, ZoomIn, ZoomOut } from 'lucide-react';
import type { StimulusGroupData } from '../data/stimuli';
import { AudioNarrator } from './AudioNarrator';

interface StimulusViewerProps {
  group: StimulusGroupData;
}

export function StimulusViewer({ group }: StimulusViewerProps) {
  const [viewMode, setViewMode] = useState<'crop' | 'full'>('crop');
  const [selectedPageIdx, setSelectedPageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(true);

  const activeFullPage = group.fullPages[selectedPageIdx] ?? group.fullPages[0];
  const { crop } = group;

  // CSS scale math to show ONLY the crisp original PDF passage band without distortion
  const imgWidthPercent = (100 / crop.widthPercent) * 100;
  const imgLeftOffsetPercent = -(crop.leftPercent / crop.widthPercent) * 100;
  const imgTopOffsetPercent = -(crop.topPercent / crop.heightPercent) * 100;

  return (
    <section
      aria-label={group.title}
      className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#0b1b38] px-4 sm:px-5 py-3 text-white">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
            <h2 className="text-sm sm:text-[15px] font-bold tracking-tight truncate">
              {group.title}
            </h2>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 truncate">
            {group.subtitle} · {group.sourceNote}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          aria-expanded={mobileExpanded}
          aria-label={mobileExpanded ? 'Sembunyikan teks bacaan' : 'Tampilkan teks bacaan'}
          className="lg:hidden inline-flex items-center gap-1 rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
        >
          {mobileExpanded ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              Sembunyikan
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              Tampilkan Teks
            </>
          )}
        </button>
      </div>

      {/* Collapsible body on mobile; always open on desktop */}
      <div className={`${mobileExpanded ? 'block' : 'hidden'} lg:block`}>
        {/* View mode switch + zoom + narrator */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/75 p-0.5">
            <button
              type="button"
              onClick={() => {
                setViewMode('crop');
                setZoomed(false);
              }}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'crop'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Teks Bacaan Asli
            </button>
            <button
              type="button"
              onClick={() => setViewMode('full')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'full'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-3 w-3" aria-hidden="true" />
              Halaman PDF Utuh
            </button>
          </div>

          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Perkecil tampilan bacaan' : 'Perbesar tampilan bacaan'}
            aria-pressed={zoomed}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {zoomed ? (
              <>
                <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                Normal
              </>
            ) : (
              <>
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                Perbesar
              </>
            )}
          </button>
        </div>

        {/* Passage image container */}
        <div className="passage-scroll max-h-[58vh] lg:max-h-[calc(100vh-19.5rem)] overflow-y-auto overflow-x-auto bg-white p-3 sm:p-4">
          {viewMode === 'crop' ? (
            <div
              className={`relative mx-auto overflow-hidden rounded-lg border border-slate-200 bg-white ${
                zoomed ? 'min-w-[820px] w-full' : 'w-full'
              }`}
              style={{ aspectRatio: crop.aspectRatio }}
            >
              <img
                src={crop.imageUrl}
                alt={crop.alt}
                referrerPolicy="no-referrer"
                className="pointer-events-none select-none max-w-none absolute"
                style={{
                  width: `${imgWidthPercent}%`,
                  left: `${imgLeftOffsetPercent}%`,
                  top: `${imgTopOffsetPercent}%`,
                  height: 'auto',
                }}
              />
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {group.fullPages.map((pg, idx) => (
                  <button
                    key={pg.pageNumber}
                    type="button"
                    onClick={() => setSelectedPageIdx(idx)}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedPageIdx === idx
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                    }`}
                  >
                    {pg.label}
                  </button>
                ))}
              </div>
              <div
                className={`overflow-hidden rounded-lg border border-slate-200 bg-white ${
                  zoomed ? 'min-w-[860px] w-full' : 'w-full'
                }`}
              >
                <img
                  src={activeFullPage.imageUrl}
                  alt={`Halaman asli PDF nomor ${activeFullPage.pageNumber} untuk ${group.title}`}
                  referrerPolicy="no-referrer"
                  className="block w-full h-auto"
                />
              </div>
            </div>
          )}

          {/* Subtle paragraph guide below passage */}
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
            <p className="text-[11px] font-bold tracking-wide text-slate-500">
              Peta Paragraf
            </p>
            <div className="grid gap-1.5">
              {group.paragraphHighlights.map((item) => (
                <div
                  key={item.paragraph}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2 text-xs text-slate-600"
                >
                  <span className="font-semibold text-navy-900 shrink-0">{item.paragraph}:</span>
                  <span>{item.focus}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Audio narrator bar for stimulus overview */}
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-2.5">
          <AudioNarrator
            narratorId={`stimulus-${group.id}`}
            text={group.narrationSummary}
            defaultLang="id-ID"
            label="Ringkasan Audio Teks"
          />
        </div>
      </div>
    </section>
  );
}
