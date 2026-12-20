import { lookupDictionary } from './dictionary';
import { detectGender } from './gender';
import { applyRule, findRule } from './rules';
import type { VocativeOptions, VocativeResult } from './types';
import { applyCase } from './utils/case';
import { normalizeName } from './utils/input';

/**
 * Returns the vocative form together with details on how it was built.
 *
 * @example
 * vocativeDetailed('Hubert');
 * // { input: 'Hubert', vocative: 'Hubercie', gender: 'male', source: 'rule', rule: 'male-t-cie' }
 */
export function vocativeDetailed(name: string, options: VocativeOptions = {}): VocativeResult {
  const input = normalizeName(name);
  const lower = input.toLowerCase();
  const gender = options.gender ?? detectGender(input);

  const entry = lookupDictionary(lower, gender);
  if (entry) {
    const result: VocativeResult = {
      input,
      vocative: applyCase(input, entry.vocative.toLowerCase()),
      gender,
      source: 'dictionary',
    };
    if (entry.alternatives) {
      result.alternatives = entry.alternatives.map((alt) => applyCase(input, alt.toLowerCase()));
    }
    return result;
  }

  const rule = findRule(lower, gender);
  if (rule) {
    return {
      input,
      vocative: applyCase(input, applyRule(rule, lower)),
      gender,
      source: 'rule',
      rule: rule.id,
    };
  }

  return { input, vocative: input, gender, source: 'unchanged' };
}

/**
 * Turns a Polish first name into the vocative case (wołacz).
 *
 * @example
 * vocative('Hubert'); // 'Hubercie'
 * vocative('Kasia'); // 'Kasiu'
 * vocative('Tomek'); // 'Tomku'
 */
export function vocative(name: string, options?: VocativeOptions): string {
  return vocativeDetailed(name, options).vocative;
}
