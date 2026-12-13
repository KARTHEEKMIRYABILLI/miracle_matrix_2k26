import { Link } from 'react-router';
import { availableEvents } from '../data/events.js';
import { useSavedEvents } from '../components/SavedEventsContext.jsx';

function RegistrationLink({ event }) {
  return (
    <div className="registration-row" key={event.id}>
      <div><span>{event.category} · {event.price}</span><strong>{event.name}</strong><small>{event.teamSize || event.participation || 'Check event details'}</small></div>
      <a className="button button-outline" href={event.registrationLink} target="_blank" rel="noopener noreferrer">Register <span aria-hidden="true">↗</span></a>
    </div>
  );
}

export default function Register() {
  const { savedEvents } = useSavedEvents();

  return (
    <div className="page-width register-page">
      <header className="route-heading"><p className="eyebrow">MATRIX 2K26 · REGISTRATION</p><h1>Pick your<br /><em>next move.</em></h1><p>Check the team format and fee before opening an event form. Unavailable forms are not linked.</p></header>
      {savedEvents.length > 0 && <section className="saved-registration"><div className="section-title-line"><span>YOUR LIST</span><span>{savedEvents.length} SAVED</span></div><p>Your list stays on this device.</p>
        {savedEvents.map((event) => event.registrationLink && event.registrationLink !== '#' ? <RegistrationLink key={event.id} event={event} /> : <div className="registration-row registration-row-pending" key={event.id}><div><span>{event.category} · {event.price}</span><strong>{event.name}</strong><small>Registration details will be shared by organisers.</small></div><span className="pending-label">NOT OPEN</span></div>)}
      </section>}
      <section className="registration-open-list"><div className="section-title-line"><span>LIVE REGISTRATION FORMS</span><span>{availableEvents.length} OPEN</span></div>
        {availableEvents.map((event) => <RegistrationLink key={event.id} event={event} />)}
      </section>
      <aside className="register-note"><span>01—03 / HOW TO REGISTER</span><p>Choose an event, confirm its team size and fee, then complete its form. For an event without a live form, contact the organisers for the latest details.</p><Link to="/events">Back to event index ↗</Link></aside>
    </div>
  );
}
