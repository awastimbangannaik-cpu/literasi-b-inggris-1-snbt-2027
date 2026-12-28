export type SpeechLang = 'en-US' | 'en-GB' | 'id-ID';

export interface SpeechSegment {
  text: string;
  lang: SpeechLang;
}

/**
 * Splits mixed Indonesian-English educational text (especially discussion panels
 * that quote English evidence inside Indonesian prose) into alternating language
 * segments so Web Speech API uses native-like voices for each span.
 */
export function splitMixedLanguageSegments(
  text: string,
  defaultLang: SpeechLang = 'id-ID'
): SpeechSegment[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  if (defaultLang.startsWith('en')) {
    return [{ text: cleaned, lang: defaultLang }];
  }

  // Quoted English phrases inside Indonesian explanation text are read in en-US
  const quoteRegex = /(["“][^"”]{3,220}["”])/g;
  const parts = cleaned.split(quoteRegex).filter((part) => part.trim().length > 0);

  const segments: SpeechSegment[] = [];
  for (const part of parts) {
    const trimmed = part.trim();
    const isQuoted =
      (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith('“') && trimmed.endsWith('”'));

    if (isQuoted && looksEnglish(trimmed)) {
      const inner = trimmed.slice(1, -1).trim();
      if (inner) {
        segments.push({ text: inner, lang: 'en-US' });
      }
    } else {
      segments.push({ text: trimmed, lang: defaultLang });
    }
  }

  return segments;
}

function looksEnglish(text: string): boolean {
  const lower = text.toLowerCase();
  const englishHints = [
    ' the ',
    ' is ',
    ' are ',
    ' of ',
    ' to ',
    ' in ',
    ' that ',
    ' and ',
    ' by ',
    ' with ',
    ' from ',
    ' when ',
    ' they ',
    ' their ',
    ' salt ',
    ' rock',
    ' babies',
    ' sound',
    ' crystal',
    ' speech',
    ' mothers',
    ' not ',
  ];
  let hits = 0;
  for (const hint of englishHints) {
    if (lower.includes(hint)) hits += 1;
  }
  const indonesianHints = [' yang ', ' dan ', ' atau ', ' pada ', ' adalah ', ' untuk ', ' dengan ', ' tidak '];
  let idHits = 0;
  for (const hint of indonesianHints) {
    if (lower.includes(hint)) idHits += 1;
  }
  return hits > 0 && hits >= idHits;
}

export function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: SpeechLang
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  const targetPrefix = lang.slice(0, 2).toLowerCase();

  // Exact locale match preferring Google/natural/neural/Samantha/Daniel style voices
  const exactMatches = voices.filter(
    (v) => v.lang.toLowerCase().replace('_', '-') === lang.toLowerCase()
  );
  const pool =
    exactMatches.length > 0
      ? exactMatches
      : voices.filter((v) => v.lang.toLowerCase().startsWith(targetPrefix));

  if (pool.length === 0) return null;

  const preferredKeywords = ['natural', 'neural', 'google', 'samantha', 'daniel', 'aria', 'gadis', 'ardi', 'damayanti'];
  for (const kw of preferredKeywords) {
    const found = pool.find((v) => v.name.toLowerCase().includes(kw));
    if (found) return found;
  }

  return pool[0];
}
