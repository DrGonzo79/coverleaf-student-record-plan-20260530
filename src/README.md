# Source Implementation Notes

This public repo is a build plan and static prototype. A production implementation should start with:

- `/apps/web` authenticated counselor/admin app
- `/apps/api` timeline, audit, handoff, and integration services
- `/packages/domain` shared data model and policy checks
- `/packages/ai` provider-abstracted summarization with citations and approval states

Recommended first vertical slice:

1. District/school/user/student seed data
2. Student timeline
3. Session note + crisis log creation
4. AuditEvent write on every access/export
5. Handoff packet preview
6. AI draft summary with citations behind a feature flag
