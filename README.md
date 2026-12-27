# NEXUS Football by LXPHERE

A responsive football media and match-centre website built with HTML, CSS and JavaScript.

## Current features
- Responsive desktop and mobile football hub.
- Match centre with All / Live / Upcoming / Results filters.
- Competition directory covering major European competitions, CAF Champions League and Nigeria's NPFL.
- Illustrative league table selector.
- Football editorial cards and a transfer desk.
- Player showcase, world-football categories and newsletter UI.
- Search across the sample clubs, players, competitions and stories.
- Local preview admin panel for publishing stories in the current browser.
- No framework or build step required; deploy as a static GitHub Pages site.

## Important data and security notes
The included matches, tables, transfer desk and player cards are **sample interface content**. They are not verified current fixtures, standings, live scores, transfer reports or official player statistics. The website explicitly labels this preview data to avoid misleading visitors.

For production live scores and verified football information:
1. Choose a licensed data provider (for example API-Football or football-data.org) and review its coverage, terms, attribution rules and pricing.
2. Create an LXPHERE-controlled backend/API proxy.
3. Store provider credentials only as server-side secrets. Never put private API keys in browser JavaScript or public GitHub files.
4. Fetch, normalize and cache fixtures, events, tables, squads and statistics on the backend.
5. Replace the sample objects in `app.js` with data returned by the secured backend.
6. Add real administrator authentication and a persistent database before enabling public publishing.

The Admin Desk included here is only a local preview. It is not secure authentication; published sample stories are stored in localStorage on that browser only. Newsletter signup is also a UI preview and does not collect or send email.

## Deploy
Publish the repository's `main` branch with GitHub Pages using the repository root as the source.

## Project
**NEXUS Football — The Game, Connected.**  
A product concept from **LXPHERE Technology**.
