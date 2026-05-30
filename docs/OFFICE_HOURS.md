# Office Hours Diagnostic — Coverleaf

Generated: 2026-05-30
Mode: Startup diagnostic

## 1. Specific customer

**Primary user:** a high school counselor responsible for 250–350+ students, especially in districts where students transfer between middle schools, high schools, alternative programs, and support teams.

**Economic buyer:** district head/director of student services, counseling, or student support who answers to the superintendent/head of education on counselor burnout, student support quality, FERPA-safe records, and audit readiness.

**Why they care:** counselor time is swallowed by documentation, and missing context during transfers or crises creates operational, legal, and student-care risk.

## 2. Painful status quo

Counseling context is fragmented across SIS fields, Google/Office docs, email, calendar notes, crisis forms, accommodation documents, spreadsheets, and point solutions like SCUTA. The counselor has to reconstruct the story manually. During a transfer or escalation, the record is incomplete, stale, or trapped with the previous counselor.

Cost of status quo:

- 5–12 minutes of context reconstruction per meaningful student interaction.
- Risky handoffs during transfers, grade changes, and counselor turnover.
- Inconsistent crisis and parent-contact documentation.
- Compliance anxiety because audit logs and permissions are not built into the actual workflow.
- Counselor burnout from doing clerical detective work instead of student support.

## 3. Desperate use case

A student transfers into a high school midyear after recurring crisis interventions in middle school. The counselor has a hallway conversation with the student before a full records meeting happens. Today, the counselor sees enrollment basics but not the support history. Coverleaf gives a permissioned “support timeline” with prior sessions, parent contacts, crisis flags, accommodation notes, open tasks, and last-known risk context.

This is desperate because bad handoffs can mean repeated trauma disclosure, missed accommodations, delayed intervention, and liability when a crisis history was documented somewhere but not visible to the current counselor.

## 4. Narrowest paid wedge

**Transfer + crisis continuity module for 2–3 school networks.**

Minimum paid feature set:

- Student support timeline
- Session note templates
- Crisis log with immutable timestamps
- Parent/guardian communication thread summaries
- Accommodation plan reference fields
- Counselor handoff packet export
- FERPA-aware role permissions and audit log

Charge as a district pilot: $10K–$25K for one semester across 2–5 schools, creditable toward annual contract. This is stronger than the public page’s $15/school/month starter because districts do not buy mission-critical compliance workflow like a consumer SaaS add-on. Keep the low-end ladder for lead capture, but sell pilots as operational risk reduction.

## 5. Observation / validation plan

Do not demo first. Watch counselors work.

Pilot discovery plan:

1. Recruit 6 counselors across 2 districts and observe one real documentation block and one transfer/handoff workflow each.
2. Time the handoff reconstruction workflow: how many systems opened, how many minutes, what gets copied, what cannot be found.
3. Ask each counselor to pull the support history for a recently transferred student without help. Record friction.
4. Build only the top 3 workflows touched daily: session tracking, crisis logging, parent communication/handoff notes.
5. Success metric: save at least 30 minutes per counselor per week by week 3, with 70%+ of active caseload interactions logged in Coverleaf during the pilot.

## 6. Future-fit

In three years, student mental-health workflows will be more data-sensitive, more collaborative, and more scrutinized. Districts will be pushed to show continuity of care while also limiting access to sensitive records. Coverleaf becomes more essential if it owns the permissioned student-support timeline and integrates with SIS/EHR-like workflows without trying to replace either.

## Position

This is worth building only if the wedge stays narrow: handoff-safe counseling context. If it drifts into “all-in-one counselor productivity,” it becomes generic edtech with long procurement cycles and weak urgency.

## Assignment

Before writing production code, run 10 observed workflow sessions with counselors and capture the exact screens/tools used to reconstruct a transfer student’s support history. The MVP spec should be cut from those observations, not from founder imagination.
