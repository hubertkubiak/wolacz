/**
 * Polish first names in the vocative case (wołacz).
 *
 * @example
 * import { greet, vocative } from 'wolacz';
 *
 * vocative('Tomek'); // 'Tomku'
 * greet('Anna', { style: 'formal' }); // 'Szanowna Pani Anno'
 *
 * @packageDocumentation
 */
export { detectGender } from './gender';
export { greet } from './greet';
export type {
  Gender,
  GreetingStyle,
  GreetOptions,
  VocativeOptions,
  VocativeResult,
  VocativeSource,
} from './types';
export { vocative, vocativeDetailed } from './vocative';
