export const festivalDays = [
  { id: '28', day: '28', date: '28 DEC', weekday: 'MONDAY', theme: 'Traditional Day' },
  { id: '29', day: '29', date: '29 DEC', weekday: 'TUESDAY', theme: 'Technical Day' },
  { id: '30', day: '30', date: '30 DEC', weekday: 'WEDNESDAY', theme: 'Cultural Day' }
];

export const schedule = {
  '28': [
    { time: '10:30 AM', title: 'Moto Expo', group: 'Traditional Day' },
    { time: '12:30 PM', title: 'Lunch' },
    { time: '02:30 PM', title: 'Flash Mob' },
    { time: '03:30 PM', title: 'Banner Launch' }
  ],
  '29': [
    { time: '09:30 AM', title: 'Inauguration', group: 'Technical Day' },
    { time: '10:30 AM–12:00 PM', title: 'Technical events & tech talks · Phase 1' },
    { time: '12:00 PM', title: 'Lunch' },
    { time: '01:00–04:30 PM', title: 'Technical events & tech talks · Phase 2' },
    { time: '04:30–07:00 PM', title: 'Live Music Concert', note: 'Artist details to be announced' }
  ],
  '30': [
    { time: 'Morning', title: 'Reel shows', group: 'Cultural Day' },
    { time: '12:00 PM', title: 'Lunch' },
    { time: '02:00–07:00 PM', title: 'Cultural performances', note: 'Classical performance, stage performances, singing and skits' }
  ]
};

export function getCurrentFestivalDay(now = new Date()) {
  const localDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);

  if (localDate >= '2026-12-28' && localDate < '2026-12-29') return '28';
  if (localDate >= '2026-12-29' && localDate < '2026-12-30') return '29';
  if (localDate >= '2026-12-30' && localDate < '2026-12-31') return '30';
  return '';
}

