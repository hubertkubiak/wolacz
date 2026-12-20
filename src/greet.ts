import type { GreetingStyle, GreetOptions } from './types';
import { vocativeDetailed } from './vocative';

const STYLES: Record<GreetingStyle, { male: string; female: string }> = {
  informal: { male: 'Cześć, {name}!', female: 'Cześć, {name}!' },
  friendly: { male: 'Drogi {name}', female: 'Droga {name}' },
  formal: { male: 'Szanowny Panie {name}', female: 'Szanowna Pani {name}' },
};

/**
 * Builds a Polish greeting with the name in the vocative case.
 *
 * | style                  | male                       | female                  |
 * |------------------------|----------------------------|-------------------------|
 * | `'informal'` (default) | `Cześć, Hubercie!`         | `Cześć, Anno!`          |
 * | `'friendly'`           | `Drogi Hubercie`           | `Droga Anno`            |
 * | `'formal'`             | `Szanowny Panie Hubercie`  | `Szanowna Pani Anno`    |
 *
 * @example
 * greet('Hubert'); // 'Cześć, Hubercie!'
 * greet('Anna', { style: 'friendly' }); // 'Droga Anno'
 * greet('Anna', { style: 'formal' }); // 'Szanowna Pani Anno'
 *
 * @throws {TypeError} when the name is empty or not a string, or an option is invalid.
 */
export function greet(name: string, options: GreetOptions = {}): string {
  const style = options.style ?? 'informal';
  if (!Object.hasOwn(STYLES, style)) {
    throw new TypeError(
      `wolacz: style must be 'informal', 'friendly' or 'formal', got ${JSON.stringify(style)}.`,
    );
  }
  const { vocative, gender } = vocativeDetailed(name, options);
  return STYLES[style][gender].replace('{name}', vocative);
}
