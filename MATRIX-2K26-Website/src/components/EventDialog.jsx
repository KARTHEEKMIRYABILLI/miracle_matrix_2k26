import { useEffect, useRef } from 'react';
import { eventDay } from '../data/eventFilters.mjs';

export default function EventDialog({ event, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !event) return undefined;
    if (!dialog.open) dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, [event]);

  if (!event) return null;
  const liveForm = event.registrationLink && event.registrationLink !== '#';
  const customRules = [event.rounds && ['Rounds', event.rounds], event.rules && ['Rules', event.rules]].filter(Boolean);

  return (
    <dialog className="event-dialog" ref={dialogRef} aria-labelledby="event-dialog-title" onCancel={onClose} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dialog-chrome"><span>MATRIX 2K26 · EVENT FILE</span><button type="button" className="dialog-close" onClick={onClose} aria-label="Close event details">×</button></div>
      <p className="eyebrow">{event.category} / {eventDay(event) === 'tba' ? 'Day to be announced' : `${eventDay(event)} December 2026`}</p>
      <h2 id="event-dialog-title">{event.name}</h2>
      <p className="dialog-description">{event.description}</p>
      <dl className="dialog-facts">
        <div><dt>Format</dt><dd>{event.teamSize || event.participation || 'Details to be announced'}</dd></div>
        <div><dt>Fee</dt><dd>{event.price || 'Details to be announced'}</dd></div>
        <div><dt>Eligibility</dt><dd>{event.eligibleBranches || (event.category === 'sports' ? `Sports · ${event.subCategory || 'Open'}` : 'Open to all participants')}</dd></div>
        <div><dt>Venue</dt><dd>Miracle City, Bhogapuram</dd></div>
        {customRules.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="dialog-actions">
        {liveForm
          ? <a className="button button-gold" href={event.registrationLink} target="_blank" rel="noopener noreferrer">{event.buttonText || 'Register now'} <span aria-hidden="true">↗</span></a>
          : <p className="registration-pending">Registration details will be shared by the organisers.</p>}
      </div>
    </dialog>
  );
}
