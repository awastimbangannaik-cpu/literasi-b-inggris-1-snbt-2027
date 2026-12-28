import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import {
  selectBestVoice,
  splitMixedLanguageSegments,
  type SpeechLang,
} from '../utils/speech';

interface AudioNarratorProps {
  text: string;
  defaultLang: SpeechLang;
  label?: string;
  compact?: boolean;
  /** Unique ID so multiple narrators do not collide */
  narratorId: string;
}

// Simple global coordination so only one narrator plays at a time
let activeStopCallback: (() => void) | null = null;

export function AudioNarrator({
  text,
  defaultLang,
  label = 'Narator Audio',
  compact = false,
  narratorId,
}: AudioNarratorProps) {
  const [supported, setSupported] = useState(true);
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const segmentsRef = useRef<Array<{ text: string; lang: SpeechLang }>>([]);
  const indexRef = useRef(0);
  const cancelledRef = useRef(false);
  const mountedRef = useRef(true);

  const stopSpeech = useCallback(() => {
    cancelledRef.current = true;
    indexRef.current = 0;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (mountedRef.current) {
      setStatus('idle');
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
    }
    return () => {
      mountedRef.current = false;
      if (activeStopCallback === stopSpeech) {
        activeStopCallback = null;
      }
    };
  }, [stopSpeech]);

  const speakSegmentAt = useCallback((idx: number) => {
    if (cancelledRef.current || !mountedRef.current) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const segs = segmentsRef.current;
    if (idx >= segs.length) {
      setStatus('idle');
      indexRef.current = 0;
      if (activeStopCallback === stopSpeech) {
        activeStopCallback = null;
      }
      return;
    }

    const seg = segs[idx];
    const utterance = new SpeechSynthesisUtterance(seg.text);
    utterance.lang = seg.lang;
    utterance.rate = seg.lang.startsWith('en') ? 0.94 : 0.98;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const chosen = selectBestVoice(voices, seg.lang);
    if (chosen) {
      utterance.voice = chosen;
    }

    utterance.onend = () => {
      if (cancelledRef.current || !mountedRef.current) return;
      indexRef.current = idx + 1;
      speakSegmentAt(idx + 1);
    };

    utterance.onerror = () => {
      if (!mountedRef.current) return;
      setStatus('idle');
      indexRef.current = 0;
    };

    window.speechSynthesis.speak(utterance);
  }, [stopSpeech]);

  const handlePlay = () => {
    if (!supported || typeof window === 'undefined') return;
    if (activeStopCallback && activeStopCallback !== stopSpeech) {
      activeStopCallback();
    }
    activeStopCallback = stopSpeech;

    cancelledRef.current = false;
    window.speechSynthesis.cancel();
    segmentsRef.current = splitMixedLanguageSegments(text, defaultLang);
    indexRef.current = 0;
    setStatus('playing');
    speakSegmentAt(0);
  };

  const handlePause = () => {
    if (!supported || typeof window === 'undefined') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const handleResume = () => {
    if (!supported || typeof window === 'undefined') return;
    window.speechSynthesis.resume();
    setStatus('playing');
  };

  const handleStop = () => {
    stopSpeech();
    if (activeStopCallback === stopSpeech) {
      activeStopCallback = null;
    }
  };

  const handleRepeat = () => {
    handlePlay();
  };

  if (!supported) {
    return (
      <span className="text-xs text-slate-500">
        Audio TTS tidak didukung pada browser ini.
      </span>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${compact ? '' : 'rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5'}`}
      role="group"
      aria-label={`Kontrol ${label}`}
      data-narrator-id={narratorId}
    >
      {!compact && (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 mr-1 whitespace-nowrap">
          <Volume2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
          {label}
          <span className="text-slate-400">· {defaultLang === 'id-ID' ? 'ID/EN' : 'EN'}</span>
        </span>
      )}

      {status === 'idle' && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Putar suara: ${label}`}
          className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          PUTAR SUARA
        </button>
      )}

      {status === 'playing' && (
        <button
          type="button"
          onClick={handlePause}
          aria-label={`Jeda suara: ${label}`}
          className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-500"
        >
          <Pause className="h-3 w-3" aria-hidden="true" />
          JEDA
        </button>
      )}

      {status === 'paused' && (
        <button
          type="button"
          onClick={handleResume}
          aria-label={`Lanjutkan suara: ${label}`}
          className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-500"
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          LANJUTKAN
        </button>
      )}

      {status !== 'idle' && (
        <>
          <button
            type="button"
            onClick={handleStop}
            aria-label={`Hentikan suara: ${label}`}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-400"
          >
            <Square className="h-3 w-3" aria-hidden="true" />
            HENTIKAN
          </button>
          <button
            type="button"
            onClick={handleRepeat}
            aria-label={`Ulangi suara: ${label}`}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-400"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            ULANGI
          </button>
        </>
      )}
    </div>
  );
}
