import test from 'node:test';
import assert from 'node:assert/strict';

let filterEvents;
let eventDay;
try {
  ({ filterEvents, eventDay } = await import('../src/data/eventFilters.mjs'));
} catch {
  // Keep the initial red run as an assertion failure until the module exists.
}

const events = [
  { id: 'prompt', name: 'Prompt Verse', category: 'technical', subCategory: 'cse-aids', description: 'Prompt engineering', eligibleBranches: 'CSE & AI&DS' },
  { id: 'talk', name: 'Tech Talks', category: 'technical', subCategory: 'general', description: 'Industry sessions', eligibleBranches: 'All Branches' },
  { id: 'cricket', name: 'Cricket (Boys)', category: 'sports', subCategory: 'boys', description: 'Box cricket' },
  { id: 'flash', name: 'Flash Mob', category: 'cultural', subCategory: 'cultural', description: 'Campus dance', day: '28' }
];

test('filterEvents and eventDay are available', () => {
  assert.equal(typeof filterEvents, 'function');
  assert.equal(typeof eventDay, 'function');
});

test('filters by category, inferred day, department, and search together', { skip: !filterEvents }, () => {
  const result = filterEvents(events, { category: 'technical', day: '29', department: 'cse-aids', query: 'prompt' });
  assert.deepEqual(result.map((event) => event.id), ['prompt']);
});

test('keeps sports day unannounced and honors explicit cultural dates', { skip: !filterEvents }, () => {
  assert.equal(eventDay(events[2]), 'tba');
  assert.equal(eventDay(events[3]), '28');
  assert.deepEqual(filterEvents(events, { category: 'all', day: 'tba' }).map((event) => event.id), ['cricket']);
});

test('department filters distinguish technical core and open events', { skip: !filterEvents }, () => {
  assert.deepEqual(filterEvents(events, { category: 'technical', department: 'general' }).map((event) => event.id), ['talk']);
  assert.deepEqual(filterEvents(events, { category: 'sports', department: 'sports' }).map((event) => event.id), ['cricket']);
});
