// Smoke test for the packed package (CommonJS). Run from a project where the tarball is installed.
const assert = require('node:assert/strict');
const { greet, vocative } = require('wolacz');

assert.equal(vocative('Tomek'), 'Tomku');
assert.equal(greet('Kasia'), 'Cześć, Kasiu!');
console.log(`CJS OK on Node ${process.version}`);
