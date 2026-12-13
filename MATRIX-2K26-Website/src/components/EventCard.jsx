import { eventDay } from '../data/eventFilters.mjs';
import { useSavedEvents } from './SavedEventsContext.jsx';

export default function EventCard({ event, index, onOpen }) {
  const { isSaved, toggleSaved } = useSavedEvents();
  const saved = isSaved(event.id);
  const day = eventDay(event);
  const formAvailable = Boolean(event.registrationLink && event.registrationLink !== '#');

  return (
    <article className="event-row">
      <span className="event-index">{String(index + 1).padStart(2, '0')}</span>
      <button className="event-row-main" type="button" onClick={() => onOpen(event)} aria-haspopup="dialog">
        <span className="event-row-top"><span>{event.category}</span><span>{day === 'tba' ? 'DATE TBA' : `${day} DEC`}</span></span>
        <strong>{event.name}</strong>
        <span className="event-hook">{event.description}</span>
      </button>
      <div className="event-row-facts"><span>{event.teamSize || event.participation || 'Details TBA'}</span><b>{event.price || 'Fee TBA'}</b></div>
      <button className={`save-toggle ${saved ? 'is-saved' : ''}`} type="button" aria-pressed={saved} aria-label={`${saved ? 'Remove' : 'Add'} ${event.name} ${saved ? 'from' : 'to'} my list`} onClick={() => toggleSaved(event.id)}>
        <span aria-hidden="true">{saved ? '−' : '+'}</span><small>{saved ? 'Saved' : 'Add to list'}</small>
      </button>
      <span className={`registration-state ${formAvailable ? 'is-live' : ''}`}>{formAvailable ? 'OPEN' : 'INFO SOON'}</span>
    </article>
  );
}
