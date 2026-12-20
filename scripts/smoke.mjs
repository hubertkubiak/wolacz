// Smoke test for the packed package (ESM). Run from a project where the tarball is installed.
import assert from 'node:assert/strict';
import { detectGender, greet, vocative, vocativeDetailed } from 'wolacz';

assert.equal(vocative('Hubert'), 'Hubercie');
assert.equal(vocative('Jan-Paweł'), 'Janie-Pawle');
assert.equal(greet('Anna', { style: 'formal' }), 'Szanowna Pani Anno');
assert.equal(detectGender('Kuba'), 'male');
assert.equal(vocativeDetailed('Ola').alternatives?.[0], 'Olo');
console.log(`ESM OK on Node ${process.version}`);
