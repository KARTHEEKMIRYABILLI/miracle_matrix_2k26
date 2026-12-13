# MATRIX 2K26 React site design

## Objective

Replace the long single-scroll experience with a fast, dark React website made of distinct routes. Keep the original event data and registration destinations working, use the supplied local fest artwork and Miracle logo, and give each page a clear purpose.

## Build approach

- Use Vite, React, and React Router; publish a static `dist` build to the existing Vercel project.
- Keep the site in `MATRIX-2K26-Website` and preserve the `/technical`, `/sports`, and `/cultural` routes, with `/` for Home and new `/events`, `/schedule`, and `/register` routes.
- Keep `js/events.js` as the event source of truth and preserve its registration URLs. Convert its export for React consumption without changing event values.
- Use a shared navigation shell, page transitions that respect reduced motion, and browser history/deep links.

## Visual direction

Use the fest’s own campaign artwork as the visual identity: near-black surfaces, brass type, and a restrained red drawn from the existing posters. Keep Bebas Neue and DM Sans. Use the local Miracle college seal in the header and a locally served campaign artwork banner on Home.

Show every supplied poster in full inside a framed 16:9 area using `contain`; never crop the source image to fill a portrait card. Give event artwork space to breathe and let event names, dates, and prices use the available space around it.

## Page map

- **Home:** one-screen intro with the local fest banner, dates, countdown, and direct links to the event pages; no stacked story sections.
- **Events:** searchable event index with category, day, and department filters; event details open in an accessible drawer/dialog.
- **Technical, Sports, Cultural:** focused category pages with the full artwork, relevant events, and clear registration availability.
- **Schedule:** three date controls that switch the day timeline without navigating down a long page.
- **Register:** concise steps and direct links to the available registration forms, with unavailable forms clearly marked.

## Interaction and content rules

- Filters and schedule tabs update immediately; event detail views retain the current data and registration link.
- “Add to my list” stores selected events locally and exposes a compact tray linking to their registration details.
- Keep keyboard navigation, visible focus, mobile tap targets, and a reduced-motion fallback.
- Do not invent artists, deadlines, fees, event times, sponsors, or testimonials. Use only the current event file and supplied site content.
- Avoid generic gradients, decorative AI imagery, repeated same-size cards, and long marketing copy.

## Review checks

- Confirm each route loads directly and through in-app navigation.
- Confirm all event links and the six available registration URLs remain intact.
- Verify all poster images render at their full aspect ratio at phone, tablet, and desktop widths.
- Check console errors, keyboard interaction, route fallback, and the Vercel production build.
