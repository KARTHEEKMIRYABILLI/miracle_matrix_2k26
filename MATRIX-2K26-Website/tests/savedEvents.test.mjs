import test from 'node:test';
import assert from 'node:assert/strict';

let toggleSavedId;
try {
  ({ toggleSavedId } = await import('../src/data/savedEvents.mjs'));
} catch {}

test('saved event toggle helper exists', () => assert.equal(typeof toggleSavedId, 'function'));

test('adds an event once and removes it when toggled again', { skip: !toggleSavedId }, () => {
  assert.deepEqual(toggleSavedId([], 'prompt'), ['prompt']);
  assert.deepEqual(toggleSavedId(['prompt'], 'prompt'), []);
  assert.deepEqual(toggleSavedId(['chess'], 'prompt'), ['chess', 'prompt']);
});
