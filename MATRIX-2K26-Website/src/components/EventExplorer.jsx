import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { events } from '../data/events.js';
import { filterEvents } from '../data/eventFilters.mjs';
import EventCard from './EventCard.jsx';
import EventDialog from './EventDialog.jsx';

const categoryTabs = [['all', 'All events'], ['technical', 'Technical'], ['sports', 'Sports'], ['cultural', 'Cultural']];

export default function EventExplorer({ category = 'all', title = 'Event index', intro = 'Find your event.', art = '/images/3.webp' }) {
  const [activeCategory, setActiveCategory] = useState(category);
  const [day, setDay] = useState('all');
  const [department, setDepartment] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const results = useMemo(() => filterEvents(events, { category: activeCategory, day, department, query }), [activeCategory, day, department, query]);

  return (
    <div className={`page event-page event-page-${category}`}>
      <section className="directory-hero page-width">
        <div className="directory-heading">
          <p className="eyebrow">MATRIX 2K26 · EVENT FILES</p>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className="directory-meta"><span>28—30 DEC 2026</span><span>{results.length} LISTED</span></div>
        </div>
        <figure className="poster-frame"><img src={art} alt="MATRIX 2K26 campaign artwork" /></figure>
      </section>

      <section className="event-directory page-width" aria-label="Browse events">
        <div className="directory-bar"><span>INDEX / 001—035</span><span>FILTER THE PROGRAMME</span></div>
        <div className="event-tools">
          <div className="category-tabs" role="group" aria-label="Event category">
            {categoryTabs.map(([id, label]) => <button type="button" key={id} aria-pressed={activeCategory === id} className={activeCategory === id ? 'is-active' : ''} onClick={() => setActiveCategory(id)}>{label}</button>)}
          </div>
          <div className="filter-controls">
            <label><span>DAY</span><select aria-label="Filter by day" value={day} onChange={(e) => setDay(e.target.value)}><option value="all">All days</option><option value="28">28 Dec</option><option value="29">29 Dec</option><option value="30">30 Dec</option><option value="tba">Date TBA</option></select></label>
            <label><span>DEPARTMENT</span><select aria-label="Filter by department" value={department} onChange={(e) => setDepartment(e.target.value)}><option value="all">All branches</option><option value="cse-aids">CSE &amp; AI&amp;DS</option><option value="core">Core branches</option><option value="general">General</option><option value="sports">Sports</option><option value="cultural">Cultural</option></select></label>
            <label className="event-search"><span>SEARCH</span><input type="search" placeholder="Name, skill, branch" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          </div>
        </div>

        <div className="event-list-head"><span>NO.</span><span>EVENT</span><span>TEAM / FEE</span><span>SHORTLIST</span><span>STATUS</span></div>
        <div className="event-list" aria-live="polite">
          {results.length ? results.map((event, index) => <EventCard key={event.id} event={event} index={index} onOpen={setSelectedEvent} />) : <div className="empty-events"><span>NO MATCH</span><p>Try another day, branch, or search.</p></div>}
        </div>
        <div className="directory-footer"><span>EVENT DETAILS FROM THE CURRENT FEST INFORMATION</span><Link to="/register">Registration guide ↗</Link></div>
      </section>
      <EventDialog event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}
