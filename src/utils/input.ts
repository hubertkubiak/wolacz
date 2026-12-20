import type { Gender } from '../types';

/** Splits a name into parts, keeping the separators at odd indexes. */
const SEPARATOR = /([ -])/;
const LETTER = /\p{L}/u;

/**
 * Trims the name and collapses runs of whitespace into a single space.
 *
 * @throws {TypeError} when the name is not a string, is empty or has no letters.
 */
export function normalizeName(name: string): string {
  if (typeof name !== 'string') {
    throw new TypeError(`wolacz: expected a name as a string, got ${typeof name}.`);
  }
  const normalized = name.trim().replace(/\s+/g, ' ');
  if (normalized === '') {
    throw new TypeError('wolacz: the name must not be empty.');
  }
  if (!LETTER.test(normalized)) {
    throw new TypeError(`wolacz: "${normalized}" does not look like a name (no letters).`);
  }
  return normalized;
}

/** `'Jan-Paweł'` → `['Jan', '-', 'Paweł']`. Name parts are at even indexes. */
export function splitName(normalized: string): string[] {
  return normalized.split(SEPARATOR);
}

/** The first name part that contains a letter — it decides the gender. */
export function headPart(segments: readonly string[]): string {
  return segments.find((segment) => LETTER.test(segment)) as string;
}

/** Validates `options.gender` for callers without TypeScript. */
export function checkGender(gender: Gender | undefined): Gender | undefined {
  if (gender !== undefined && gender !== 'male' && gender !== 'female') {
    throw new TypeError(
      `wolacz: gender must be 'male' or 'female', got ${JSON.stringify(gender)}.`,
    );
  }
  return gender;
}
