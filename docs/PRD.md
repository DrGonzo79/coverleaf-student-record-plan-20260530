# PRD — Coverleaf

## Product thesis

School counselors need one permissioned student support record that preserves context across grades, schools, counselors, transfers, and crisis workflows.

## ICP

- Districts/networks with 2–20 schools and visible counselor overload.
- High transfer volume or multi-campus handoffs.
- Directors of student services with compliance/audit responsibility.
- Counselors managing hundreds of students and documenting across 3+ systems.

## Jobs to be done

1. When a student changes grade/school/counselor, I need to understand their support history quickly so I do not miss risk context.
2. When a crisis interaction occurs, I need to document it with timestamps and follow-up tasks so the district is protected and the student gets continuity.
3. When communicating with guardians or staff, I need the relevant thread tied to the student record without leaking sensitive data.
4. When audited, I need to show who accessed what, when, and why.

## MVP scope

### Must have

- Roster import/manual student creation
- Student support timeline
- Session note templates for 1:1 and group interactions
- Crisis log with immutable timestamp, severity, follow-up owner, and audit trail
- Parent/guardian communication thread notes
- Accommodation plan references
- Transfer/handoff packet generator
- Role-based access for counselor, lead counselor, student services director, read-only admin
- FERPA-oriented audit log
- Basic SIS import/export CSV; API integration later

### Should have

- AI-assisted note cleanup with counselor approval
- AI-generated handoff summary with citations to source events
- Task reminders for follow-up
- Redaction mode for sensitive notes
- District-level dashboard

### Not in MVP

- Parent portal write access
- Therapist referral marketplace
- Mental-health diagnosis or clinical decisioning
- Full SIS replacement
- Automated risk scoring without human review

## Data model

- District(id, name, settings, data_region)
- School(id, district_id, name)
- User(id, district_id, school_id, role, status)
- Student(id, district_id, school_id, external_sis_id, grade, status)
- SupportEvent(id, student_id, type, author_id, occurred_at, body, visibility, source_refs)
- CrisisLog(id, support_event_id, severity, actions_taken, follow_up_due_at, locked_at)
- GuardianContact(id, student_id, channel, participants, summary, occurred_at)
- AccommodationReference(id, student_id, plan_type, effective_dates, owner, notes)
- HandoffPacket(id, student_id, generated_by, generated_at, included_event_ids, redactions)
- AuditEvent(id, actor_id, action, entity_type, entity_id, timestamp, ip, reason)
- ModelAction(id, actor_id, student_id, input_refs, output, approval_status, timestamp)

## Success metrics

- ≥30 minutes saved per counselor per week by week 3.
- ≥70% of active student-support interactions logged in pilot schools.
- Transfer handoff packet generated in <3 minutes.
- 95%+ crisis logs have follow-up owner and due date.
- District sponsor can cite at least two compliance/audit improvements by pilot end.

## AI/model strategy

AI is assistant, not authority. Use models for summarization, classification, and retrieval across permissioned notes. Every AI-generated handoff summary must cite underlying support events and require counselor approval before sharing. No unsupported clinical recommendations.

## MVP workflow

1. Counselor opens caseload dashboard.
2. Selects student, sees timeline and risk/context cards.
3. Logs session or crisis event using structured template.
4. AI suggests concise summary and follow-up tasks; counselor edits/approves.
5. For transfer, counselor generates handoff packet with redactions and audit reason.
6. Director views aggregate adoption, overdue follow-ups, and audit readiness.
