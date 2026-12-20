import type { Gender } from './types';

/** An irregular form that ending rules cannot produce. */
export interface DictionaryEntry {
  vocative: string;
  gender: Gender;
  alternatives?: readonly string[];
}

type Row = readonly [name: string, vocative: string, gender: Gender, alternatives?: string[]];

// biome-ignore format: one entry per line reads best
const ROWS: readonly Row[] = [
  // ── male: mobile "e" and other irregular stems ───────────
  ['Paweł', 'Pawle', 'male'],
  ['Gaweł', 'Gawle', 'male'],
  ['Aleksander', 'Aleksandrze', 'male'],
  ['Kacper', 'Kacprze', 'male'],
  ['Kasper', 'Kasprze', 'male'],
  ['Sylwester', 'Sylwestrze', 'male'],
  ['Lew', 'Lwie', 'male'],
  ['Wawrzyniec', 'Wawrzyńcze', 'male'],
  ['Rysiek', 'Rysiu', 'male', ['Ryśku']],
  // ── male: foreign names that look like Polish diminutives ─
  ['Antonio', 'Antonio', 'male'],
  ['Ignacio', 'Ignacio', 'male'],
  // ── female: diminutives in -nia (full names get -nio) ─────
  ['Ania', 'Aniu', 'female'],
  ['Hania', 'Haniu', 'female'],
  ['Tonia', 'Toniu', 'female'],
  ['Sonia', 'Soniu', 'female'],
  ['Bronia', 'Broniu', 'female'],
  ['Frania', 'Franiu', 'female'],
  ['Kinia', 'Kiniu', 'female'],
  // ── female: short diminutives in -la ──────────────────────
  ['Ola', 'Olu', 'female', ['Olo']],
  ['Ela', 'Elu', 'female', ['Elo']],
  ['Ala', 'Alu', 'female', ['Alo']],
  ['Ula', 'Ulu', 'female', ['Ulo']],
  ['Hela', 'Helu', 'female', ['Helo']],
  ['Mela', 'Melu', 'female', ['Melo']],
];

const DICTIONARY: ReadonlyMap<string, DictionaryEntry> = new Map(
  ROWS.map(([name, vocative, gender, alternatives]) => [
    name.toLowerCase(),
    alternatives ? { vocative, gender, alternatives } : { vocative, gender },
  ]),
);

/** Looks up an irregular form by lowercase name; only entries of the given gender match. */
export function lookupDictionary(lower: string, gender: Gender): DictionaryEntry | undefined {
  const entry = DICTIONARY.get(lower);
  return entry?.gender === gender ? entry : undefined;
}

/** All dictionary names (lowercase) — used by tests. */
export const DICTIONARY_NAMES: readonly string[] = [...DICTIONARY.keys()];
