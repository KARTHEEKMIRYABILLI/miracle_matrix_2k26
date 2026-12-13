import { useEffect, useState } from 'react';

const target = Date.parse('2026-12-28T10:30:00+05:30');

function partsUntilStart(now) {
  const seconds = Math.max(0, Math.floor((target - now) / 1000));
  return [
    ['DAYS', Math.floor(seconds / 86400)],
    ['HRS', Math.floor((seconds % 86400) / 3600)],
    ['MIN', Math.floor((seconds % 3600) / 60)],
    ['SEC', seconds % 60]
  ];
}

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="countdown" aria-label="Countdown to MATRIX 2K26">
      {partsUntilStart(now).map(([label, value], index) => (
        <span className="countdown-unit" key={label}>
          {index > 0 && <i aria-hidden="true">:</i>}
          <b>{String(value).padStart(2, '0')}</b><small>{label}</small>
        </span>
      ))}
    </div>
  );
}
