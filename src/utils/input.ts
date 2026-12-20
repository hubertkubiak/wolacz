/** Trims the name and collapses runs of whitespace into a single space. */
export function normalizeName(name: string): string {
  if (typeof name !== 'string') {
    throw new TypeError(`wolacz: expected a name as a string, got ${typeof name}.`);
  }
  const normalized = name.trim().replace(/\s+/g, ' ');
  if (normalized === '') {
    throw new TypeError('wolacz: the name must not be empty.');
  }
  return normalized;
}
