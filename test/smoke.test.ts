import { expect, test } from 'vitest';
import { VERSION_PLACEHOLDER } from '../src/index';

test('package entry point loads', () => {
  expect(VERSION_PLACEHOLDER).toBe(true);
});
