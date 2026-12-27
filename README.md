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
