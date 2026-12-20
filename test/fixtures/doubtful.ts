import type { Fixture } from './names';

/**
 * Forms the library currently produces but which still need manual verification
 * (e.g. with the PWN language advice service). Each entry says why it is doubtful.
 * Once verified, move the entry to `names.ts` (or fix the rule/dictionary).
 */
export const DOUBTFUL: readonly (readonly [...Fixture, reason: string])[] = [
  [
    'Kuba',
    'Kubo',
    'male',
    'colloquially "Kuba!" is common; is "Kubo" the preferred standard form?',
  ],
  ['Sasza', 'Saszo', 'male', 'ambiguous gender; vocative of Russian-origin names'],
  ['Misza', 'Miszo', 'male', 'vocative of Russian-origin names'],
  ['Zawisza', 'Zawiszo', 'male', 'rare historical name'],
  ['Nikita', 'Nikito', 'male', 'foreign male name ending in -a'],
  ['Mieszko', 'Mieszku', 'male', '"Mieszku" vs unchanged "Mieszko"'],
  ['Zbyszko', 'Zbyszku', 'male', 'literary form ("Zbyszku" in Krzyżacy)'],
  ['Janko', 'Janku', 'male', '"Janku" vs unchanged "Janko"'],
  ['Rysiek', 'Rysiu', 'male', 'primary form "Rysiu", alternative "Ryśku" — order OK?'],
  ['Lew', 'Lwie', 'male', 'mobile "e": Lew → Lwie'],
  ['Wawrzyniec', 'Wawrzyńcze', 'male', 'irregular -niec → -ńcze'],
  ['Luiz', 'Luizie', 'male', 'foreign name ending in -z'],
  ['Franio', 'Franiu', 'male', 'diminutive in -nio'],
  ['Sonia', 'Soniu', 'female', 'full name and diminutive: "Soniu" vs "Sonio"'],
  ['Bronia', 'Broniu', 'female', 'diminutive in -nia'],
  ['Frania', 'Franiu', 'female', 'diminutive in -nia'],
  ['Kinia', 'Kiniu', 'female', 'diminutive in -nia'],
  ['Hela', 'Helu', 'female', 'short diminutive: "Helu" vs "Helo"'],
  ['Mela', 'Melu', 'female', 'short diminutive: "Melu" vs "Melo"'],
  ['Nikol', 'Nikol', 'female', 'indeclinable, or "Nikolu"?'],
  ['Rachel', 'Rachel', 'female', 'indeclinable, or "Racheli"?'],
  ['Ruth', 'Ruth', 'female', 'indeclinable, or "Ruto"?'],
  ['Inez', 'Inez', 'female', 'indeclinable?'],
  ['Karmen', 'Karmen', 'female', 'indeclinable?'],
];
