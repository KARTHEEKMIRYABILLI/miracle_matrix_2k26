import { Link } from 'react-router';
import { useSavedEvents } from './SavedEventsContext.jsx';

export default function SavedEventsTray() {
  const { savedEvents } = useSavedEvents();
  if (!savedEvents.length) return null;

  return (
    <aside className="saved-tray" aria-live="polite">
      <div><small>YOUR SHORTLIST</small><strong>{savedEvents.length} {savedEvents.length === 1 ? 'event' : 'events'}</strong></div>
      <Link to="/register">Open list <span aria-hidden="true">↗</span></Link>
    </aside>
  );
}
