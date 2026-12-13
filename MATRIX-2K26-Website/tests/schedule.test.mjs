import test from 'node:test';
import assert from 'node:assert/strict';

const { getCurrentFestivalDay } = await import('../src/data/schedule.js');

test('exports the active-day selector', () => assert.equal(typeof getCurrentFestivalDay, 'function'));

test('highlights the day currently running in India Standard Time', { skip: typeof getCurrentFestivalDay !== 'function' }, () => {
  assert.equal(getCurrentFestivalDay(new Date('2026-12-28T05:00:00Z')), '28');
  assert.equal(getCurrentFestivalDay(new Date('2026-12-29T05:00:00Z')), '29');
  assert.equal(getCurrentFestivalDay(new Date('2026-12-30T05:00:00Z')), '30');
});

test('returns no active day before and after the festival', { skip: typeof getCurrentFestivalDay !== 'function' }, () => {
  assert.equal(getCurrentFestivalDay(new Date('2026-12-27T10:00:00Z')), '');
  assert.equal(getCurrentFestivalDay(new Date('2026-12-31T10:00:00Z')), '');
});
