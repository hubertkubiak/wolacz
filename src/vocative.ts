import { lookupDictionary } from './dictionary';
import { genderOfPart } from './gender';
import { applyRule, findRule } from './rules';
import type { Gender, VocativeOptions, VocativeResult, VocativeSource } from './types';
import { applyCase } from './utils/case';
import { checkGender, headPart, normalizeName, splitName } from './utils/input';

interface PartResult {
  vocative: string;
  source: VocativeSource;
  rule?: string;
  alternatives?: string[];
}

type Exceptions = ReadonlyMap<string, string>;

function toExceptionMap(exceptions: Record<string, string> | undefined): Exceptions {
  const map = new Map<string, string>();
  for (const [name, form] of Object.entries(exceptions ?? {})) {
    map.set(normalizeName(name).toLowerCase(), form);
  }
  return map;
}

/** Declines a single name part (no spaces or hyphens). */
function declinePart(part: string, gender: Gender, exceptions: Exceptions): PartResult {
  const lower = part.toLowerCase();

  const custom = exceptions.get(lower);
  if (custom !== undefined) {
    return { vocative: applyCase(part, custom.toLowerCase()), source: 'custom-exception' };
  }

  const entry = lookupDictionary(lower, gender);
  if (entry) {
    const result: PartResult = {
      vocative: applyCase(part, entry.vocative.toLowerCase()),
      source: 'dictionary',
    };
    if (entry.alternatives) {
      result.alternatives = entry.alternatives.map((alt) => applyCase(part, alt.toLowerCase()));
    }
    return result;
  }

  const rule = findRule(lower, gender);
  if (rule) {
    return { vocative: applyCase(part, applyRule(rule, lower)), source: 'rule', rule: rule.id };
  }

  return { vocative: part, source: 'unchanged' };
}

/**
 * Returns the vocative form together with details on how it was built.
 *
 * For multi-part names (`'Anna Maria'`, `'Jan-Paweł'`) every part is declined separately
 * with the gender of the first part; `source` and `rule` then describe the first part.
 *
 * @example
 * vocativeDetailed('Hubert');
 * // { input: 'Hubert', vocative: 'Hubercie', gender: 'male', source: 'rule', rule: 'male-t-cie' }
 *
 * vocativeDetailed('Ola');
 * // { input: 'Ola', vocative: 'Olu', gender: 'female', source: 'dictionary', alternatives: ['Olo'] }
 *
 * @throws {TypeError} when the name is empty or not a string, or an option is invalid.
 */
export function vocativeDetailed(name: string, options: VocativeOptions = {}): VocativeResult {
  const input = normalizeName(name);
  const exceptions = toExceptionMap(options.exceptions);
  const segments = splitName(input);
  const head = headPart(segments);
  const gender = checkGender(options.gender) ?? genderOfPart(head);

  const whole = exceptions.get(input.toLowerCase());
  if (whole !== undefined) {
    return {
      input,
      vocative: applyCase(input, whole.toLowerCase()),
      gender,
      source: 'custom-exception',
    };
  }

  // Separators sit at odd indexes and stay as they are.
  const parts = segments.map((segment, i) =>
    i % 2 === 1
      ? { vocative: segment, source: 'unchanged' as const }
      : declinePart(segment, gender, exceptions),
  );

  // Every combination of main and alternative forms; the first one uses only main forms.
  let forms = [''];
  for (const part of parts) {
    const choices = [part.vocative, ...(part.alternatives ?? [])];
    forms = forms.flatMap((prefix) => choices.map((choice) => prefix + choice));
  }
  const [vocative, ...alternatives] = forms as [string, ...string[]];

  const { source, rule } = parts[segments.indexOf(head)] as PartResult;
  const result: VocativeResult = { input, vocative, gender, source };
  if (rule !== undefined) result.rule = rule;
  if (alternatives.length > 0) result.alternatives = alternatives;
  return result;
}

/**
 * Turns a Polish first name into the vocative case (wołacz).
 *
 * @example
 * vocative('Hubert'); // 'Hubercie'
 * vocative('Kasia'); // 'Kasiu'
 * vocative('Tomek'); // 'Tomku'
 * vocative('Jan-Paweł'); // 'Janie-Pawle'
 * vocative('Nikol', { gender: 'male' }); // 'Nikolu'
 * vocative('Mietek', { exceptions: { Mietek: 'Mieciu' } }); // 'Mieciu'
 *
 * @throws {TypeError} when the name is empty or not a string, or an option is invalid.
 */
export function vocative(name: string, options?: VocativeOptions): string {
  return vocativeDetailed(name, options).vocative;
}
