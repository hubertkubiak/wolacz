import { describe, expect, test } from 'vitest';
import { vocative, vocativeDetailed } from '../src/index';

describe('custom exceptions', () => {
  test('have the highest priority', () => {
    expect(vocativeDetailed('Mietek', { exceptions: { Mietek: 'Mieciu' } })).toEqual({
      input: 'Mietek',
      vocative: 'Mieciu',
      gender: 'male',
      source: 'custom-exception',
    });
  });

  test('override the built-in dictionary', () => {
    expect(vocative('Paweł', { exceptions: { Paweł: 'Pawełku' } })).toBe('Pawełku');
  });

  test('are matched regardless of letter case and keep the input case', () => {
    expect(vocative('MIETEK', { exceptions: { mietek: 'Mieciu' } })).toBe('MIECIU');
    expect(vocative('mietek', { exceptions: { MIETEK: 'Mieciu' } })).toBe('mieciu');
  });

  test('keys are normalized like names', () => {
    expect(vocative('Mietek', { exceptions: { '  Mietek ': 'Mieciu' } })).toBe('Mieciu');
  });

  test('apply to single parts of multi-part names', () => {
    expect(vocativeDetailed('Jan Mietek', { exceptions: { Mietek: 'Mieciu' } })).toMatchObject({
      vocative: 'Janie Mieciu',
      source: 'rule',
    });
  });

  test('can match a whole multi-part name', () => {
    expect(
      vocativeDetailed('Jan  Maria', { exceptions: { 'Jan Maria': 'Janku Mario' } }),
    ).toMatchObject({ vocative: 'Janku Mario', source: 'custom-exception' });
  });

  test('whole-name forms with a different number of parts keep the first letter case', () => {
    expect(vocative('Jan Maria', { exceptions: { 'jan maria': 'jasiu' } })).toBe('Jasiu');
  });

  test('invalid keys throw', () => {
    expect(() => vocative('Jan', { exceptions: { ' ': 'x' } })).toThrow(TypeError);
  });
});
