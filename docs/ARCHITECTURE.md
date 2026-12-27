# LXPHERE NEXUS — proposed architecture

## Product principle
NEXUS should be a useful, safe AI workspace rather than a single chat box. The first prototype is deliberately local and does not pretend to have a connected model.

## Production layers
1. **Client application** — web/mobile UI, accessibility, language preferences, clear AI status.
2. **Identity and consent** — authentication, session management, explicit permissions, account deletion and export.
3. **NEXUS gateway** — server-side model routing, provider abstraction, quotas, rate limits, logging and secret management.
4. **Intelligence services** — reasoning/model calls, retrieval, coding assistance, vision and speech as separate services.
5. **Memory service** — user-owned records with inspect, edit, export and delete controls; retention limits and encryption.
6. **Agent runtime** — tools run with least privilege, scoped permissions, confirmations for external or consequential actions, and an audit trail.
7. **Evaluation and safety** — factuality tests, prompt-injection defenses, abuse monitoring, multilingual benchmarks and human review.

## First implementation milestones
- [x] Responsive frontend prototype
- [x] Local task list and local memory controls
- [ ] Backend API and authentication
- [ ] Secure model-provider integration
- [ ] Persistent encrypted user memory
- [ ] Permissioned tool registry and audit logs
- [ ] Hausa, English, Arabic and French evaluation suite
- [ ] Voice and vision workflows

## Non-negotiable security rules
- Never ship API keys to the browser or commit secrets.
- Treat retrieved webpages and user files as untrusted input.
- Ask before sending messages, publishing content, spending money, deleting data or changing external accounts.
- Keep user memory visible and user-controlled.
- Clearly label generated content and uncertain answers.

## Research ambition
A meaningful differentiator could be strong multilingual performance for underserved languages, reliable task execution with transparent permissioning, and user-owned memory. These are research goals, not capabilities already achieved. No claim of being universally better than existing frontier models should be made without independent evaluation.
