import { describe, expect, test } from 'vitest';
import { detectGender, vocative, vocativeDetailed } from '../src/index';

describe('multi-part names', () => {
  test.each([
    ['Anna Maria', 'Anno Mario'],
    ['Jan-Paweł', 'Janie-Pawle'],
    ['Maria Magdalena', 'Mario Magdaleno'],
    ['Jan Maria', 'Janie Mario'],
    ['Kasia-Basia', 'Kasiu-Basiu'],
    ['HUBERT JAN', 'HUBERCIE JANIE'],
    ['  Anna   Maria  ', 'Anno Mario'],
    ['Jan - Paweł', 'Janie - Pawle'],
    ['-Anna', '-Anno'],
  ])('%s → %s', (input, expected) => {
    expect(vocative(input)).toBe(expected);
  });

  test('gender comes from the first part', () => {
    expect(detectGender('Anna Maria')).toBe('female');
    expect(detectGender('Jan Maria')).toBe('male');
    expect(detectGender('Jan-Paweł')).toBe('male');
  });

  test('source and rule describe the first part', () => {
    expect(vocativeDetailed('Jan-Paweł')).toEqual({
      input: 'Jan-Paweł',
      vocative: 'Janie-Pawle',
      gender: 'male',
      source: 'rule',
      rule: 'male-n-nie',
    });
    expect(vocativeDetailed('Paweł Jan')).toMatchObject({ source: 'dictionary' });
    expect(vocativeDetailed('Paweł Jan').rule).toBeUndefined();
  });

  test('alternatives combine across parts', () => {
    expect(vocativeDetailed('Ola Maria').alternatives).toEqual(['Olo Mario']);
    expect(vocativeDetailed('Ola-Ela').alternatives).toEqual(['Olu-Elo', 'Olo-Elu', 'Olo-Elo']);
    expect(vocativeDetailed('Anna Maria').alternatives).toBeUndefined();
  });
});
