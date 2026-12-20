/**
 * Re-applies the letter case of `original` to `lowerResult` (a lowercase vocative form).
 *
 * - all caps input (`'HUBERT'`) → all caps output (`'HUBERCIE'`)
 * - otherwise the shared prefix keeps the original letters and the new ending stays lowercase
 *   (`'Hubert'` → `'Hubercie'`, `'hubert'` → `'hubercie'`, `'Maciek'` → `'Maćku'`)
 */
export function applyCase(original: string, lowerResult: string): string {
  if (original === original.toUpperCase() && original !== original.toLowerCase()) {
    return lowerResult.toUpperCase();
  }
  const lower = original.toLowerCase();
  const max = Math.min(lower.length, lowerResult.length);
  let i = 0;
  while (i < max && lower[i] === lowerResult[i]) i++;
  return original.slice(0, i) + lowerResult.slice(i);
}
