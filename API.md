# NEXUS Football API

Base URL:
`https://yqvldfjrdcrlihzstjer.supabase.co/functions/v1/nexus-football-api`

This is an LXPHERE-owned, serverless API. It does not call OpenAI, Meta, or a third-party football-data provider.

## Public GET endpoints

- `/health` — API status and data-mode information.
- `/matches` — fixtures and scores. Optional: `?status=live`, `?from=2026-12-27T00:00:00Z`, `?to=2026-12-28T00:00:00Z`, `?limit=100`.
- `/competitions` — competitions.
- `/teams` — teams.
- `/standings?competition_id=<uuid>` — league table rows.
- `/players?team_id=<uuid>` — player profiles and stats.
- `/news` — published NEXUS news.

Successful responses use JSON: `{ "ok": true, "count": 0, "data": [] }`.

## Protected admin endpoints

These require a valid Supabase user access token whose server-managed `app_metadata.role` is `admin`.

- `POST /admin/competitions`
- `POST /admin/teams`
- `POST /admin/matches`
- `PATCH /admin/matches/<match-id>`
- `POST /admin/standings`
- `POST /admin/players`
- `POST /admin/news`

Never put the Supabase service-role key in website JavaScript. The API keeps that credential on the server.

## Important live-data limitation

The API and database are live and online, but the football information is owner-managed for now. Match scores do not magically update from the real world: an authorised NEXUS administrator must enter fixtures and update scores/minutes. The API reports `live_data: false` until a verified football feed is connected. Do not present sample or manually entered scores as independently verified live results.

## Example browser request

```js
const API = "https://yqvldfjrdcrlihzstjer.supabase.co/functions/v1/nexus-football-api";
const response = await fetch(API + "/matches?status=live");
const result = await response.json();
console.log(result.data);
```

## Admin access setup

In Supabase Dashboard → Authentication → Users, open the administrator account and set the server-managed app metadata to:

```json
{ "role": "admin" }
```

Do not use user-editable profile metadata for admin permissions. Sign out and sign back in after changing the role so the access token is refreshed.
