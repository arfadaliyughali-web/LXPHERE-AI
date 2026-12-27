# LXPHERE NEXUS AI

**Beyond Artificial Intelligence. Towards Universal Intelligence.**

LXPHERE NEXUS is the research and product direction for LXPHERE's next-generation AI platform. This repository contains the first interactive web prototype: an AI workspace with chat, task planning, and user-controlled local memory.

> **Status: frontend prototype v0.1.** Assistant responses use a local demo engine, not a connected large language model. This prototype does not claim to match or surpass GPT-class systems.

## Run it
Open `index.html` in a browser, or enable GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

## Features
- Responsive NEXUS AI workspace
- Chat-style interface with demo intent handling
- Task planner with local save, completion, and deletion
- User-controlled memory stored in this browser using localStorage
- Quick prompts and capability cards
- No API keys or secrets in the frontend

## Files
- `index.html` — application structure
- `styles.css` — responsive design
- `app.js` — interactive prototype logic
- `docs/ARCHITECTURE.md` — proposed production architecture

## Roadmap
1. Secure backend and real model-provider integration.
2. Authentication and server-side, user-owned memory.
3. Permissioned tools and auditable agent execution.
4. Multilingual evaluation, including Hausa and other African languages.
5. Vision, voice, retrieval, and specialist model routing.

## Security
Never put provider API keys in browser JavaScript, HTML, or a public repository. Production model calls must go through a server-side API with authentication, rate limits, usage controls, and secret management.

Built by **LXPHERE**.

## Connect the live NEXUS AI engine

The authenticated chat backend is deployed as the Supabase Edge Function `nexus-chat`. It uses Supabase Auth and the OpenAI Responses API. The provider key stays on the server.

Before live answers can work:

1. Open the LXPHERE Supabase project's Edge Function secrets page: https://supabase.com/dashboard/project/yqvldfjrdcrlihzstjer/functions/secrets
2. Add a secret named `OPENAI_API_KEY` with an API key from your model provider account.
3. Optionally add `NEXUS_MODEL` to choose an API model available to your account. The default is `gpt-6.3-astra`.
4. In Supabase Authentication settings, configure the allowed site URL and redirect URLs for the published GitHub Pages site.
5. Enable email confirmation if desired. New users may need to confirm their email before signing in.

The browser uses the Supabase publishable key only. The OpenAI key must never be added to this repository or frontend.

### Current live status
- [x] Supabase Edge Function deployed with JWT verification
- [x] Frontend sign-in and account creation interface
- [x] Frontend invokes the authenticated chat function
- [ ] Add `OPENAI_API_KEY` in Supabase secrets
- [ ] Verify email/auth redirect settings
- [ ] End-to-end test with a real account and provider key

The project is not fully live until the remaining configuration steps are completed.
