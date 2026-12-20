import { describe, expect, test } from 'vitest';
import { DICTIONARY_NAMES } from '../src/dictionary';
import { detectGender, vocative, vocativeDetailed } from '../src/index';
import { RULES } from '../src/rules';
import { DOUBTFUL } from './fixtures/doubtful';
import { NAMES } from './fixtures/names';

const ALL = [
  ...NAMES,
  ...DOUBTFUL.map(([input, expected, gender]) => [input, expected, gender] as const),
];

describe('fixtures', () => {
  test('has at least 200 verified names', () => {
    expect(NAMES.length).toBeGreaterThanOrEqual(200);
  });

  test('has no duplicate names', () => {
    const names = ALL.map(([input]) => input);
    expect(new Set(names).size).toBe(names.length);
  });

  test.each(NAMES)('%s → %s (%s)', (input, expected, gender) => {
    expect(vocative(input)).toBe(expected);
    expect(detectGender(input)).toBe(gender);
  });

  test.each(DOUBTFUL)('[to verify] %s → %s (%s) — %s', (input, expected, gender) => {
    expect(vocative(input)).toBe(expected);
    expect(detectGender(input)).toBe(gender);
  });

  test('every rule is used by at least one fixture', () => {
    const used = new Set(ALL.map(([input]) => vocativeDetailed(input).rule));
    const unused = RULES.map((rule) => rule.id).filter((id) => !used.has(id));
    expect(unused).toEqual([]);
  });

  test('every dictionary entry is covered by a fixture', () => {
    const covered = new Set(ALL.map(([input]) => input.toLowerCase()));
    expect(DICTIONARY_NAMES.filter((name) => !covered.has(name))).toEqual([]);
  });

  test('rule ids are unique', () => {
    const ids = RULES.map((rule) => rule.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('letter case', () => {
  test.each([
    ['hubert', 'hubercie'],
    ['HUBERT', 'HUBERCIE'],
    ['Hubert', 'Hubercie'],
    ['maciek', 'maćku'],
    ['MACIEK', 'MAĆKU'],
    ['kasia', 'kasiu'],
    ['PAWEŁ', 'PAWLE'],
    ['oLA', 'oLu'],
  ])('%s → %s', (input, expected) => {
    expect(vocative(input)).toBe(expected);
  });
});

describe('vocativeDetailed', () => {
  test('rule', () => {
    expect(vocativeDetailed('Hubert')).toEqual({
      input: 'Hubert',
      vocative: 'Hubercie',
      gender: 'male',
      source: 'rule',
      rule: 'male-t-cie',
    });
  });

  test('dictionary without alternatives', () => {
    expect(vocativeDetailed('Paweł')).toEqual({
      input: 'Paweł',
      vocative: 'Pawle',
      gender: 'male',
      source: 'dictionary',
    });
  });

  test('dictionary with alternatives (case preserved)', () => {
    expect(vocativeDetailed('OLA')).toEqual({
      input: 'OLA',
      vocative: 'OLU',
      gender: 'female',
      source: 'dictionary',
      alternatives: ['OLO'],
    });
  });

  test('unchanged', () => {
    expect(vocativeDetailed('Jerzy')).toEqual({
      input: 'Jerzy',
      vocative: 'Jerzy',
      gender: 'male',
      source: 'unchanged',
    });
  });

  test('trims and collapses whitespace in input', () => {
    expect(vocativeDetailed('  Tomek ').input).toBe('Tomek');
  });
});

describe('gender option', () => {
  test('overrides detection', () => {
    expect(vocativeDetailed('Nikol', { gender: 'male' })).toMatchObject({
      vocative: 'Nikolu',
      gender: 'male',
    });
  });

  test('dictionary entries only apply to their own gender', () => {
    expect(vocativeDetailed('Ola', { gender: 'male' })).toMatchObject({
      vocative: 'Olo',
      source: 'rule',
      rule: 'male-a-o',
    });
  });
});

describe('invalid input', () => {
  test.each(['', '   ', '\t\n'])('throws TypeError for %j', (input) => {
    expect(() => vocative(input)).toThrow(TypeError);
    expect(() => detectGender(input)).toThrow('must not be empty');
  });

  test.each(['123', '- -', '!?'])('throws TypeError for %j (no letters)', (input) => {
    expect(() => vocative(input)).toThrow(/does not look like a name/);
  });

  test('throws TypeError for an invalid gender option', () => {
    expect(() => vocative('Jan', { gender: 'other' as 'male' })).toThrow(
      /gender must be 'male' or 'female', got "other"/,
    );
  });

  test('throws TypeError for non-string input', () => {
    expect(() => vocative(42 as unknown as string)).toThrow(
      /expected a name as a string, got number/,
    );
  });
});
