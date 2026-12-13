# React site migration plan

**Spec:** [docs/design/react-site.md](../../design/react-site.md)

## Global constraints

- Use Vite, React, and React Router inside `MATRIX-2K26-Website`.
- Preserve event values and all existing registration URLs from `js/events.js`.
- Use local assets only for the logo and campaign artwork; render source posters in full without cropping.
- Build separate Home, Events, Technical, Sports, Cultural, Schedule, and Register routes.
- Keep the approved dark, poster-led visual direction and remove the long home scroll.
- Respect reduced motion and keyboard access; add no decorative AI imagery or invented event facts.

## Review focus

1. Deep links to each route load on direct navigation and refresh.
2. Event categories, dates, departments, and search filter the same underlying event objects.
3. Registration forms preserve the source URLs; unavailable registrations are non-clickable.
4. Full poster aspect ratio remains visible at mobile, tablet, and desktop widths.
5. Dialogs, tabs, saved-event controls, and navigation work by keyboard and touch.

## Tasks

### Task 1: Add the Vite React shell

**Files:** create `package.json`, `vite.config.js`, `vercel.json`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles/tokens.css`, `src/styles/global.css`.

- [ ] Add build and preview scripts plus React, React DOM, Vite, and React Router dependencies.
- [ ] Add an SPA fallback for Vercel deep links.
- [ ] Mount React Router and the shared site shell.
- [ ] Define the dark charcoal, brass, and restrained red tokens with current display/body fonts.
- [ ] Confirm `npm run build` produces `dist`.

### Task 2: Preserve data and registration flow

**Files:** modify `js/events.js`; create `src/data/events.js`; create `src/data/cultural.js`.

- [ ] Export the existing technical and sports event objects as an ES module without editing values.
- [ ] Move the current cultural additions from `site.js` into one explicit module.
- [ ] Retain the six existing form URLs and render the remaining unavailable registrations as disabled states.
- [ ] Confirm counts, event names, fee text, and registration URLs against the current source before removing legacy pages.

### Task 3: Build route navigation and compact home

**Files:** create `src/components/SiteLayout.jsx`, `src/components/SiteHeader.jsx`, `src/pages/Home.jsx`, `src/components/Countdown.jsx`.

- [ ] Add routes for `/`, `/events`, `/technical`, `/sports`, `/cultural`, `/schedule`, and `/register`.
- [ ] Use the local Miracle seal in the header and local MATRIX campaign artwork as the Home banner.
- [ ] Keep Home focused on the banner, event dates, countdown, and direct route actions; remove the scrolling story.
- [ ] Include a mobile menu with proper expanded state and 48px targets.

### Task 4: Build reactive event pages

**Files:** create `src/components/EventExplorer.jsx`, `src/components/EventCard.jsx`, `src/components/EventDialog.jsx`, `src/components/SavedEventsTray.jsx`, `src/pages/Events.jsx`, `src/pages/Technical.jsx`, `src/pages/Sports.jsx`, `src/pages/Cultural.jsx`.

- [ ] Add instant category, day, department, and text filters.
- [ ] Add accessible event details with team, fee, date, venue, rounds/rules where supplied, and registration action.
- [ ] Add and remove saved events; persist the list locally and expose its route/action.
- [ ] Ensure event cards use varied layouts and legible metadata rather than repeated equal template tiles.

### Task 5: Build schedule and registration routes

**Files:** create `src/pages/Schedule.jsx`, `src/pages/Register.jsx`, `src/data/schedule.js`.

- [ ] Add three date controls that switch visible timeline content.
- [ ] Add a concise registration guide and direct links for available forms.
- [ ] Keep unknown deadlines and unannounced details explicitly unconfirmed.

### Task 6: Lay out supplied artwork and retire legacy presentation

**Files:** create `src/styles/pages.css`, `src/styles/components.css`; remove or stop serving legacy `*.html`, `css/style.css`, and `js/site.js` after route parity is checked.

- [ ] Place all six local posters in ratio-preserving frames with `object-fit: contain`.
- [ ] Use the poster’s source texture and color as a page-specific visual element, not a background that harms readability.
- [ ] Keep desktop/mobile layouts intentionally different and avoid horizontal overflow.
- [ ] Preserve expected route paths, including old `.html` aliases if needed for existing inbound links.

### Task 7: Verify and run the preview

**Files:** no new files unless a check finds a defect.

- [ ] Run `npm run build` and `git diff --check`.
- [ ] Compare event data/registration links with the preserved source.
- [ ] Open each route and interaction in the browser; check console errors and responsive image framing.
- [ ] Run the local Vite preview at the end and leave it available for review.
