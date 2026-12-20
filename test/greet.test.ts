import { describe, expect, test } from 'vitest';
import type { GreetingStyle } from '../src/index';
import { greet } from '../src/index';

describe('greet', () => {
  test.each([
    ['Hubert', 'informal', 'Cześć, Hubercie!'],
    ['Anna', 'informal', 'Cześć, Anno!'],
    ['Hubert', 'friendly', 'Drogi Hubercie'],
    ['Anna', 'friendly', 'Droga Anno'],
    ['Hubert', 'formal', 'Szanowny Panie Hubercie'],
    ['Anna', 'formal', 'Szanowna Pani Anno'],
  ] as const)('%s (%s) → %s', (name, style, expected) => {
    expect(greet(name, { style })).toBe(expected);
  });

  test('defaults to the informal style', () => {
    expect(greet('Tomek')).toBe('Cześć, Tomku!');
  });

  test('uses the gender of the name', () => {
    expect(greet('Kuba', { style: 'friendly' })).toBe('Drogi Kubo');
    expect(greet('Nikol', { style: 'formal' })).toBe('Szanowna Pani Nikol');
  });

  test('accepts vocative options', () => {
    expect(greet('Nikol', { style: 'formal', gender: 'male' })).toBe('Szanowny Panie Nikolu');
    expect(greet('Mietek', { exceptions: { Mietek: 'Mieciu' } })).toBe('Cześć, Mieciu!');
    expect(greet('Anna Maria', { style: 'friendly' })).toBe('Droga Anno Mario');
  });

  test('rejects an unknown style', () => {
    expect(() => greet('Anna', { style: 'casual' as GreetingStyle })).toThrow(
      /style must be 'informal', 'friendly' or 'formal', got "casual"/,
    );
    expect(() => greet('Anna', { style: 'toString' as GreetingStyle })).toThrow(TypeError);
  });

  test('rejects an empty name', () => {
    expect(() => greet('  ')).toThrow(TypeError);
  });
});
