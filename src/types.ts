/** Grammatical gender used to pick vocative rules. */
export type Gender = 'male' | 'female';

/** Options accepted by {@link vocative} and {@link vocativeDetailed}. */
export interface VocativeOptions {
  /** Forces the gender when a name is ambiguous (e.g. `'Nikol'`, `'Sasza'`). */
  gender?: Gender;
  /** Custom exceptions, e.g. `{ Mietek: 'Mietku' }`. They have the highest priority. */
  exceptions?: Record<string, string>;
}

/** Where a vocative form came from. */
export type VocativeSource = 'custom-exception' | 'dictionary' | 'rule' | 'unchanged';

/** Detailed result of {@link vocativeDetailed}. */
export interface VocativeResult {
  /** Normalized input (trimmed, single spaces). */
  input: string;
  /** The vocative form. */
  vocative: string;
  /** Gender used to build the form (detected or forced). */
  gender: Gender;
  /** Where the result came from — handy for debugging and tests. */
  source: VocativeSource;
  /** Rule id when `source === 'rule'` (e.g. `'male-t-cie'`). */
  rule?: string;
  /** Other correct forms, if any (e.g. `'Olu'` → `['Olo']`). */
  alternatives?: string[];
}

/** Greeting style used by {@link greet}. */
export type GreetingStyle = 'informal' | 'friendly' | 'formal';

/** Options accepted by {@link greet}. */
export interface GreetOptions extends VocativeOptions {
  /**
   * - `'informal'` (default) → `'Cześć, Hubercie!'`
   * - `'friendly'` → `'Drogi Hubercie'` / `'Droga Anno'`
   * - `'formal'` → `'Szanowny Panie Hubercie'` / `'Szanowna Pani Anno'`
   */
  style?: GreetingStyle;
}
