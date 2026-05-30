# Architecture

## Architecture principles

- Student privacy first: least-privilege access, row-level district isolation, full audit logs.
- Event-sourced support timeline: never lose original notes when generating summaries.
- AI output must be cited, reviewable, and reversible.
- Integrate with SIS; do not replace SIS.
- Build for district security review from day one.

## Proposed stack

- Frontend: React/Next.js or Remix with server-rendered authenticated app.
- Backend: TypeScript API with PostgreSQL.
- Auth: SSO/SAML/OIDC for districts; MFA for admins.
- Data: Postgres with tenant isolation, encrypted fields for sensitive notes, append-only audit tables.
- Storage: encrypted object storage for generated handoff PDFs.
- AI: provider-abstracted LLM layer for summarization/classification; embeddings stored per tenant with permission filters.
- Integrations: CSV first; Clever/ClassLink/SIS APIs second; calendar/email metadata only with district approval.

## System components

1. **Caseload UI** — counselor dashboard, student timeline, logging forms.
2. **Timeline service** — writes immutable support events and related domain objects.
3. **Audit service** — records access, export, edit, AI action, and admin changes.
4. **Handoff service** — composes redacted transfer packets from approved timeline items.
5. **AI service** — drafts note cleanup, handoff summaries, and follow-up extraction with source citations.
6. **Integration service** — roster sync, SIS identifiers, attendance/accommodation references.
7. **Analytics service** — aggregate operational metrics without exposing student-level sensitive data.

## Security and compliance

- FERPA-oriented access controls.
- District data processing agreement and breach response process.
- Encryption in transit and at rest.
- Immutable crisis-log timestamps.
- Role-based and purpose-based access reasons for exports/handoff packets.
- Configurable retention and archive policies by district.
- Human-approved AI outputs; model prompts/results logged as ModelAction records.

## Observability

- Audit trail completeness
- API latency and error rates
- Roster sync failures
- AI approval/rejection rate
- Handoff packet generation latency
- Time-to-first-value per school
- Counselor weekly active use and interactions logged

## Future integrations

- Clever/ClassLink roster sync
- PowerSchool, Infinite Campus, Skyward connectors
- Google Workspace / Microsoft 365 import for approved guardian-contact metadata
- Secure therapist/referral export after district policy review
