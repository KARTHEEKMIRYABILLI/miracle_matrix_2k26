import test from 'node:test';
import assert from 'node:assert/strict';

let events;
try {
  ({ default: events } = await import('../js/events.js'));
} catch {
  // The source file is converted from CommonJS to an ES module in this task.
}

test('event source includes the requested sports and technical events', () => {
  assert.equal(Array.isArray(events), true);
  assert.equal(events.length, 27);
  assert.equal(events.filter((event) => event.category === 'technical').length, 14);
  assert.equal(events.filter((event) => event.category === 'sports').length, 13);
  assert.equal(events.some((event) => event.id === 'badminton' && event.category === 'sports' && event.subCategory === 'girls'), true);
  assert.equal(events.some((event) => event.id === 'ai-with-core'), false);
  assert.ok(events.findIndex((event) => event.id === 'badminton') < events.findIndex((event) => event.id === 'relay'));
});

test('live registration URLs stay attached to their events', () => {
  assert.equal(events.filter((event) => event.registrationLink && event.registrationLink !== '#').length, 13);
});
