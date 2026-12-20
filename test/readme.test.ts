// Every code example in README.md / README.pl.md is checked here.
import { describe, expect, test } from 'vitest';
import { detectGender, greet, vocative, vocativeDetailed } from '../src/index';

describe('README examples', () => {
  test('quick start', () => {
    expect(vocative('Tomek')).toBe('Tomku');
    expect(vocative('Kasia')).toBe('Kasiu');
    expect(greet('Hubert')).toBe('Cześć, Hubercie!');
    expect(greet('Anna', { style: 'formal' })).toBe('Szanowna Pani Anno');
  });

  test.each([
    ['Hubert', 'Hubercie'],
    ['Tomek', 'Tomku'],
    ['Maciek', 'Maćku'],
    ['Paweł', 'Pawle'],
    ['Aleksander', 'Aleksandrze'],
    ['Michał', 'Michale'],
    ['Grzegorz', 'Grzegorzu'],
    ['Kasia', 'Kasiu'],
    ['Ola', 'Olu'],
    ['Melania', 'Melanio'],
    ['Kuba', 'Kubo'],
    ['Jan-Paweł', 'Janie-Pawle'],
    ['Kevin', 'Kevinie'],
  ])('before → after: %s → %s', (name, expected) => {
    expect(vocative(name)).toBe(expected);
  });

  test('vocative', () => {
    expect(vocative('Hubert')).toBe('Hubercie');
    expect(vocative('HUBERT')).toBe('HUBERCIE');
    expect(vocative('Anna Maria')).toBe('Anno Mario');
    expect(vocative('Jan-Paweł')).toBe('Janie-Pawle');
    expect(vocative('Jerzy')).toBe('Jerzy');
    expect(vocative('Nikol', { gender: 'male' })).toBe('Nikolu');
    expect(vocative('Mietek', { exceptions: { Mietek: 'Mieciu' } })).toBe('Mieciu');
  });

  test('vocativeDetailed', () => {
    expect(vocativeDetailed('Hubert')).toEqual({
      input: 'Hubert',
      vocative: 'Hubercie',
      gender: 'male',
      source: 'rule',
      rule: 'male-t-cie',
    });
    expect(vocativeDetailed('Ola')).toEqual({
      input: 'Ola',
      vocative: 'Olu',
      gender: 'female',
      source: 'dictionary',
      alternatives: ['Olo'],
    });
  });

  test('greet', () => {
    expect(greet('Hubert')).toBe('Cześć, Hubercie!');
    expect(greet('Anna')).toBe('Cześć, Anno!');
    expect(greet('Hubert', { style: 'friendly' })).toBe('Drogi Hubercie');
    expect(greet('Anna', { style: 'friendly' })).toBe('Droga Anno');
    expect(greet('Hubert', { style: 'formal' })).toBe('Szanowny Panie Hubercie');
    expect(greet('Anna', { style: 'formal' })).toBe('Szanowna Pani Anno');
  });

  test('detectGender', () => {
    expect(detectGender('Anna')).toBe('female');
    expect(detectGender('Kuba')).toBe('male');
    expect(detectGender('Nikol')).toBe('female');
  });

  test('recipe: welcome e-mail', () => {
    function welcomeEmail(firstName: string): string {
      return `${greet(firstName, { style: 'friendly' })},\n\nthanks for joining us!`;
    }
    expect(welcomeEmail('Małgorzata')).toBe('Droga Małgorzato,\n\nthanks for joining us!');
  });

  test('recipe: Polish welcome e-mail (README.pl.md)', () => {
    function welcomeEmail(firstName: string): string {
      return `${greet(firstName, { style: 'friendly' })},\n\ndziękujemy, że jesteś z nami!`;
    }
    expect(welcomeEmail('Małgorzata')).toBe('Droga Małgorzato,\n\ndziękujemy, że jesteś z nami!');
  });
});
