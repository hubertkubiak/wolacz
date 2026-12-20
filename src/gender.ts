import type { Gender } from './types';
import { normalizeName } from './utils/input';

/** Male names ending in `-a`. */
const MALE_ENDING_IN_A = new Set([
  'barnaba',
  'bonawentura',
  'dyzma',
  'jarema',
  'kosma',
  'kuba',
  'luca',
  'misza',
  'nikita',
  'saba',
  'sasza',
  'zawisza',
]);

/** Female names that do not end in `-a`. */
const FEMALE_NOT_ENDING_IN_A = new Set([
  'abigail',
  'beatrycze',
  'carmen',
  'doris',
  'ester',
  'inez',
  'ingrid',
  'iris',
  'karmen',
  'lili',
  'mercedes',
  'miriam',
  'nel',
  'nicole',
  'nikol',
  'noemi',
  'rachel',
  'rut',
  'ruth',
]);

/**
 * Guesses the grammatical gender of a Polish first name.
 *
 * Names ending in `-a` are female, others male — except for the known exceptions
 * (e.g. `Kuba` is male, `Nikol` is female).
 *
 * @example
 * detectGender('Anna'); // 'female'
 * detectGender('Kuba'); // 'male'
 * detectGender('Nikol'); // 'female'
 */
export function detectGender(name: string): Gender {
  const lower = normalizeName(name).toLowerCase();
  if (lower.endsWith('a')) {
    return MALE_ENDING_IN_A.has(lower) ? 'male' : 'female';
  }
  return FEMALE_NOT_ENDING_IN_A.has(lower) ? 'female' : 'male';
}
