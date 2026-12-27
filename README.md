# LXPHERE NEXUS AI

**Beyond Artificial Intelligence. Towards Universal Intelligence.**

LXPHERE NEXUS is an AI workspace built by **LXPHERE Technology**. The current release combines a responsive browser application, Supabase authentication, a server-side model gateway, local task planning, local notes, and browser-local conversation history.

> **Release status: v1.0 foundation.** The application and authenticated backend are deployed, but live AI replies require the owner to configure a valid provider API key and model in Supabase. Voice, image generation, autonomous agents, and cross-device chat sync are not included yet.

## Open the project

- Repository: https://github.com/arfadaliyughali-web/LXPHERE-AI
- Live website: enable GitHub Pages in Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

## Current features

- Responsive NEXUS workspace for desktop and mobile.
- Supabase email/password sign-up and sign-in.
- Authenticated chat requests through the `nexus-chat` Edge Function.
- Server-side OpenAI Responses API integration; provider credentials never belong in browser code.
- Recent conversations saved locally in the current browser.
- Copy response control.
- Task planner with local save, completion, and deletion.
- User-controlled notes stored locally in the current browser.
- Conversation, task, and note data are not synced between devices.

## Project structure

- `index.html` — application structure and authentication UI.
- `styles.css` — responsive interface.
- `app.js` — authentication, chat, conversation history, tasks, and local notes.
- `supabase/functions/nexus-chat/index.ts` — deployed AI gateway source.
- `docs/ARCHITECTURE.md` — production architecture and safety principles.

## Configure live AI

The Supabase Edge Function `nexus-chat` is deployed with JWT verification enabled. Before it can generate replies:

1. Open the [Supabase Function secrets page](https://supabase.com/dashboard/project/yqvldfjrdcrlihzstjer/functions/secrets).
2. Add `OPENAI_API_KEY` with an API key from the model provider account.
3. Add `NEXUS_MODEL` with a model identifier enabled for that API account.
4. In Supabase Authentication URL settings, add the published GitHub Pages URL to the allowed site and redirect URLs.
5. Test account creation, email confirmation (if enabled), sign-in, and one chat request.

The frontend contains only the Supabase publishable key. Never put an OpenAI key, Supabase secret key, or service-role key in HTML, browser JavaScript, or a public repository.

## Security and limitations

- The chat function requires a signed-in user JWT.
- The model key and model selection are read from server-side Supabase secrets.
- Requests have input limits and a timeout; provider errors are returned without exposing credentials.
- Chat history, tasks, and notes currently use browser localStorage. Clearing browser data removes them; they do not follow the user to another device.
- Do not use this prototype as a substitute for professional medical, legal, financial, or emergency services.
- The current AI gateway does not yet include persistent per-user quotas, a durable audit log, or tool/agent execution.

## Roadmap

1. Persistent encrypted conversations and user-owned memory.
2. Server-side quotas, abuse controls, and audit logs.
3. Permissioned tools and agent workflows with user confirmation.
4. Multilingual evaluation for English, Hausa, Arabic, French, Igbo, and Yoruba.
5. Voice, vision, file analysis, and specialist model routing.

**Built by LXPHERE Technology.**
