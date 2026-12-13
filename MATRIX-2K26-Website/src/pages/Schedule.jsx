import { useEffect, useState } from 'react';
import { festivalDays, getCurrentFestivalDay, schedule } from '../data/schedule.js';

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(() => getCurrentFestivalDay() || '28');
  const [manualDay, setManualDay] = useState(false);
  const day = festivalDays.find((item) => item.id === activeDay);

  useEffect(() => {
    const refreshActiveDay = () => {
      const current = getCurrentFestivalDay();
      if (current && !manualDay) setActiveDay(current);
    };
    const timer = window.setInterval(refreshActiveDay, 60_000);
    return () => window.clearInterval(timer);
  }, [manualDay]);

  const handleDayKey = (event, index) => {
    const offsets = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: festivalDays.length - 1 - index };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const nextIndex = (index + offsets[event.key] + festivalDays.length) % festivalDays.length;
    const next = festivalDays[nextIndex];
    setManualDay(true);
    setActiveDay(next.id);
    document.getElementById(`schedule-day-${next.id}`)?.focus();
  };

  return (
    <div className="page-width schedule-page">
      <header className="route-heading"><p className="eyebrow">MATRIX 2K26 · PROGRAMME</p><h1>Three days.<br /><em>On the clock.</em></h1><p>Switch days to see what’s happening at Miracle City.</p></header>
      <section className="schedule-board" aria-label="Festival schedule">
        <div className="schedule-day-tabs" role="tablist" aria-label="Select a festival day">
          {festivalDays.map((item, index) => <button key={item.id} id={`schedule-day-${item.id}`} role="tab" type="button" tabIndex={activeDay === item.id ? 0 : -1} aria-selected={activeDay === item.id} aria-controls="schedule-panel" className={activeDay === item.id ? 'is-active' : ''} onClick={() => { setManualDay(true); setActiveDay(item.id); }} onKeyDown={(event) => handleDayKey(event, index)}><span>{item.date}</span><small>{item.weekday}</small><b>{item.theme}</b></button>)}
        </div>
        <div className="schedule-active-day" id="schedule-panel" role="tabpanel" aria-labelledby={`schedule-day-${activeDay}`}>
          <div className="schedule-day-stamp"><span>{day.weekday}</span><strong>{day.day}</strong><small>DEC 2026</small><p>{day.theme}</p></div>
          <ol className="schedule-timeline">{schedule[activeDay].map((item) => <li key={`${item.time}-${item.title}`}><time>{item.time}</time><div><strong>{item.title}</strong>{item.group && <span>{item.group}</span>}{item.note && <small>{item.note}</small>}</div></li>)}</ol>
        </div>
        <p className="schedule-source-note">Times and programme information follow the current fest schedule.</p>
      </section>
    </div>
  );
}
