# CEO Review — Pre-Publish Critique and Decisions

## Premise challenge

The premise is directionally strong: counselors are overloaded, student support context is fragmented, and districts care about mental-health support and compliance. The weak point is procurement gravity. K-12 districts are slow, security-heavy, and allergic to new systems touching student records. A generic counselor SaaS will stall.

## Wedge critique

**Bad wedge:** “AI caseload management for school counselors.” Too broad, too easy to dismiss as another notes app.

**Better wedge:** transfer/crisis continuity record for counseling teams. This creates urgency, names a risk owner, and explains why the record must follow the student.

Decision applied: all artifacts frame Coverleaf around continuity, handoff safety, and audit-ready support timelines rather than generic productivity.

## ICP critique

“School counselors” are users, not buyers. Individual counselors may love the tool but cannot approve FERPA-sensitive software.

Decision applied: GTM targets heads/directors of student services with counselor champions. Pilot design still starts with counselor ride-alongs because user workflow truth determines the product.

## GTM critique

The page’s $15/school/month starter plan is useful for a public offer ladder, but the real institutional sale needs a higher-commitment pilot. Tiny monthly plans invite low urgency and long support burden.

Decision applied: keep the lead magnet/starter/pro ladder in the prototype, but position the serious wedge as a $10K–$25K semester pilot converting to $50K–$150K district/network contracts or $3–$5/student/year.

## Economics critique

$1M–$10M ARR is plausible only with repeatable district sales and integrations. Gross margin can be strong, but implementation and compliance support can quietly eat the business.

Decision applied: roadmap includes onboarding services, implementation templates, SIS-sync constraints, and metrics around time-to-live, counselor adoption, and support load.

## Moat critique

The durable moat is not AI summarization. Any vendor can summarize notes. The moat must be longitudinal structured context, permissions, audit history, district trust, and embedded transfer workflows.

Decision applied: architecture stores event-sourced student support timelines, role-based access, immutable audit trails, and integration history.

## Architecture critique

Do not let AI touch sensitive student data without hard boundaries. A hallucinated crisis summary is dangerous. AI should draft, classify, and retrieve with citations back to source events; humans approve.

Decision applied: PRD and architecture specify human-in-the-loop AI, cited summaries, redaction, policy guardrails, and audit logs for model actions.

## Observability critique

If the product cannot prove counselor minutes saved and handoff completeness, the buyer has no internal business case.

Decision applied: prototype and docs include KPIs: minutes saved, handoff completion, audit readiness, crisis-log SLA, and active caseload coverage.

## Failure modes

1. District security review kills pilots.
2. Counselors double-document because Coverleaf does not replace enough workflow.
3. SIS integrations take too long and distract from wedge.
4. AI features create trust/compliance risk.
5. Data ownership and transfer rules vary by district/state.

## Final decision

Publish the plan, but keep the strategy disciplined: sell continuity and compliance, validate through observed counselor workflows, and defer broad platform features until the transfer/crisis record is indispensable.
