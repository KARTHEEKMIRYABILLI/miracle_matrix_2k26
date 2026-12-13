import test from 'node:test';
import assert from 'node:assert/strict';

let events;
try {
  ({ default: events } = await import('../js/events.js'));
} catch {
  // The source file is converted from CommonJS to an ES module in this task.
}

test('event source exports all original categories and records', () => {
  assert.equal(Array.isArray(events), true);
  assert.equal(events.length, 27);
  assert.equal(events.filter((event) => event.category === 'technical').length, 15);
  assert.equal(events.filter((event) => event.category === 'sports').length, 12);
});

test('the six live registration URLs stay attached to their events', () => {
  assert.equal(events.filter((event) => event.registrationLink && event.registrationLink !== '#').length, 6);
});
