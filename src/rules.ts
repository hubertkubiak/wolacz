import type { Gender } from './types';

/** A suffix rule that turns a lowercase nominative into a lowercase vocative. */
export interface Rule {
  /** Stable id, reported in `VocativeResult.rule`. */
  id: string;
  gender: Gender;
  /** Matches the ending of the lowercase name. */
  match: RegExp;
  /** Replacement for the matched ending (string pattern or replacer function). */
  replace: string | ((ending: string) => string);
}

const HARD = 'szcn';
const SOFT = 'śźćń';

/** `s z c n` → `ś ź ć ń` */
const soften = (letter: string): string => SOFT.charAt(HARD.indexOf(letter));
/** `ś ź ć ń` → `si zi ci ni` */
const unsoften = (letter: string): string => `${HARD.charAt(SOFT.indexOf(letter))}i`;

/**
 * Ending rules, checked top to bottom: the first match wins.
 * More specific (longer) endings come before more general ones.
 */
export const RULES: readonly Rule[] = [
  // ── female ────────────────────────────────────────────────
  // Kasia → Kasiu, Zosia → Zosiu, Madzia → Madziu, Julcia → Julciu
  { id: 'female-sia-siu', gender: 'female', match: /(si|zi|ci)a$/, replace: '$1u' },
  // Maria → Mario, Julia → Julio, Melania → Melanio
  { id: 'female-ia-io', gender: 'female', match: /ia$/, replace: 'io' },
  // Alicja → Alicjo, Maja → Majo
  { id: 'female-ja-jo', gender: 'female', match: /ja$/, replace: 'jo' },
  // Anna → Anno, Agnieszka → Agnieszko, Mariola → Mariolo
  { id: 'female-a-o', gender: 'female', match: /a$/, replace: 'o' },

  // ── male: diminutives ─────────────────────────────────────
  // Maciek → Maćku, Heniek → Heńku, Czesiek → Cześku
  {
    id: 'male-siek-sku',
    gender: 'male',
    match: /[sczn]iek$/,
    replace: (ending) => `${soften(ending.charAt(0))}ku`,
  },
  // Tomek → Tomku, Jacek → Jacku, Franciszek → Franciszku
  { id: 'male-ek-ku', gender: 'male', match: /ek$/, replace: 'ku' },
  // Józio → Józiu, Stasio → Stasiu, Gucio → Guciu, Franio → Franiu
  { id: 'male-sio-siu', gender: 'male', match: /([szcn])io$/, replace: '$1iu' },
  // Mieszko → Mieszku, Zbyszko → Zbyszku
  { id: 'male-ko-ku', gender: 'male', match: /ko$/, replace: 'ku' },

  // ── male: -u ──────────────────────────────────────────────
  // Mariusz → Mariuszu, Grzegorz → Grzegorzu
  { id: 'male-sz-szu', gender: 'male', match: /(sz|cz|rz|ż)$/, replace: '$1u' },
  // Maciej → Macieju, Mikołaj → Mikołaju
  { id: 'male-j-ju', gender: 'male', match: /j$/, replace: 'ju' },
  // Karol → Karolu, Daniel → Danielu
  { id: 'male-l-lu', gender: 'male', match: /l$/, replace: 'lu' },
  // Henryk → Henryku, Oleg → Olegu, Wojciech → Wojciechu
  { id: 'male-k-ku', gender: 'male', match: /(k|g|ch)$/, replace: '$1u' },
  // Staś → Stasiu, Jaś → Jasiu
  {
    id: 'male-ś-siu',
    gender: 'male',
    match: /[śźćń]$/,
    replace: (ending) => `${unsoften(ending)}u`,
  },

  // ── male: -e ──────────────────────────────────────────────
  // Ernest → Erneście, August → Auguście
  { id: 'male-st-ście', gender: 'male', match: /st$/, replace: 'ście' },
  // Hubert → Hubercie, Benedykt → Benedykcie
  { id: 'male-t-cie', gender: 'male', match: /t$/, replace: 'cie' },
  // Dawid → Dawidzie, Witold → Witoldzie
  { id: 'male-d-dzie', gender: 'male', match: /d$/, replace: 'dzie' },
  // Piotr → Piotrze, Wiktor → Wiktorze
  { id: 'male-r-rze', gender: 'male', match: /r$/, replace: 'rze' },
  // Przemysł → Przemyśle
  { id: 'male-sł-śle', gender: 'male', match: /sł$/, replace: 'śle' },
  // Michał → Michale, Rafał → Rafale
  { id: 'male-ł-le', gender: 'male', match: /ł$/, replace: 'le' },
  // Jan → Janie, Szymon → Szymonie
  { id: 'male-n-nie', gender: 'male', match: /n$/, replace: 'nie' },
  // Adam → Adamie, Nikodem → Nikodemie
  { id: 'male-m-mie', gender: 'male', match: /m$/, replace: 'mie' },
  // Stanisław → Stanisławie, Zbigniew → Zbigniewie
  { id: 'male-w-wie', gender: 'male', match: /w$/, replace: 'wie' },
  // Krzysztof → Krzysztofie, Józef → Józefie
  { id: 'male-f-fie', gender: 'male', match: /f$/, replace: 'fie' },
  // Jakub → Jakubie
  { id: 'male-b-bie', gender: 'male', match: /b$/, replace: 'bie' },
  // Filip → Filipie
  { id: 'male-p-pie', gender: 'male', match: /p$/, replace: 'pie' },
  // Feliks → Feliksie, Tytus → Tytusie
  { id: 'male-s-sie', gender: 'male', match: /s$/, replace: 'sie' },
  // Max → Maksie, Alex → Aleksie
  { id: 'male-x-ksie', gender: 'male', match: /x$/, replace: 'ksie' },
  // Luiz → Luizie (rare)
  { id: 'male-z-zie', gender: 'male', match: /z$/, replace: 'zie' },

  // ── male: -a ──────────────────────────────────────────────
  // Kuba → Kubo, Barnaba → Barnabo
  { id: 'male-a-o', gender: 'male', match: /a$/, replace: 'o' },
];

/** Returns the first rule matching the lowercase name for the given gender. */
export function findRule(lower: string, gender: Gender): Rule | undefined {
  return RULES.find((rule) => rule.gender === gender && rule.match.test(lower));
}

/** Applies a rule to a lowercase name. */
export function applyRule(rule: Rule, lower: string): string {
  return typeof rule.replace === 'string'
    ? lower.replace(rule.match, rule.replace)
    : lower.replace(rule.match, rule.replace);
}
