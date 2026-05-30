// ── Seed data ─────────────────────────────────────────────────────────────────
const seed = {
  maya: {
    name: 'Maya R.',
    meta: 'Transferred from Eastview Middle • Grade 10 • Counselor: J. Carter',
    minutes: 42,
    followUps: 2,
    events: [
      { date: 'May 29', type: 'Transfer intake',  body: 'Prior support history imported; accommodation reference attached.', risk: false },
      { date: 'May 24', type: 'Parent contact',   body: 'Guardian confirmed schedule-change anxiety and requested weekly check-ins.', risk: false },
      { date: 'May 18', type: 'Crisis log',        body: 'Counselor documented hallway escalation; follow-up owner assigned.', risk: true  }
    ]
  },
  darius: {
    name: 'Darius K.',
    meta: 'Grade 8 • 504 follow-up • Counselor: M. Nguyen',
    minutes: 31,
    followUps: 1,
    events: [
      { date: 'May 30', type: 'Accommodation review', body: 'Math testing accommodation reviewed with teacher team.', risk: false },
      { date: 'May 27', type: 'Group session',         body: 'Attendance and peer-conflict notes added to timeline.', risk: false },
      { date: 'May 21', type: 'Parent contact',        body: 'Guardian asked for written follow-up plan.', risk: false }
    ]
  },
  elena: {
    name: 'Elena P.',
    meta: 'Grade 11 • Parent meeting scheduled • Counselor: A. Singh',
    minutes: 24,
    followUps: 1,
    events: [
      { date: 'May 30', type: 'Meeting prep',   body: 'AI drafted cited summary from prior notes for counselor approval.', risk: false },
      { date: 'May 22', type: 'Session note',   body: 'College stress and attendance pattern discussed.', risk: false },
      { date: 'May 15', type: 'Teacher consult',body: 'Staff visibility limited to redacted support context.', risk: false }
    ]
  }
};

// ── Constants ─────────────────────────────────────────────────────────────────
const MINUTES_SAVED_PER_EVENT = 5;
const data = JSON.parse(JSON.stringify(seed));
Object.keys(data).forEach(k => { data[k].audit = []; });

// ── App state ─────────────────────────────────────────────────────────────────
let current   = 'maya';
let riskFirst = false;
let activeTab = 'timeline';

// ── DOM refs ──────────────────────────────────────────────────────────────────
const timelineEl   = document.getElementById('timeline');
const auditEl      = document.getElementById('auditLog');
const nameEl       = document.getElementById('studentName');
const metaEl       = document.getElementById('studentMeta');
const minEl        = document.getElementById('minutesSaved');
const followUpsEl  = document.getElementById('openFollowUps');
const modal        = document.getElementById('logModal');
const logForm      = document.getElementById('logForm');
const eventTypeEl  = document.getElementById('eventType');
const crisisFields = document.getElementById('crisisFields');
const aiPanel      = document.getElementById('aiPanel');
const aiSummaryEl  = document.getElementById('aiSummaryText');
const handoffBody  = document.getElementById('handoffBody');
const toast        = document.getElementById('toast');

// ── Utilities ─────────────────────────────────────────────────────────────────
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function writeAudit(action, detail) {
  const ts = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  data[current].audit.unshift({ ts, action, detail });
}

function formatDate(isoDate) {
  // Parse year/month/day directly to avoid UTC-vs-local timezone shifts
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ── Render ────────────────────────────────────────────────────────────────────
function render(resetAI) {
  const s = data[current];

  // Header fields
  nameEl.textContent       = s.name;
  metaEl.textContent       = s.meta;
  minEl.textContent        = s.minutes;
  followUpsEl.textContent  = s.followUps;

  // Timeline
  let ev = [...s.events];
  if (riskFirst) ev.sort((a, b) => (b.risk ? 1 : 0) - (a.risk ? 1 : 0));
  timelineEl.innerHTML = ev.length
    ? ev.map(e => `<div class="event${e.risk ? ' risk' : ''}">
        <small>${e.date} • ${e.type}</small>
        <p>${e.body}</p>
      </div>`).join('')
    : '<p style="color:var(--muted);padding:12px 0">No events logged yet. Use "+ Log event" to add the first entry.</p>';

  // Audit log
  auditEl.innerHTML = s.audit.length
    ? s.audit.map(a => `<div class="audit-row">
        <span class="audit-ts">${a.ts}</span>
        <span class="audit-action">${a.action}</span>
        <span class="audit-detail">${a.detail}</span>
      </div>`).join('')
    : '<p class="no-audit">No audit events recorded yet.</p>';

  // Only hide AI panel when explicitly asked (e.g. student switch)
  if (resetAI) aiPanel.hidden = true;

  // Refresh handoff preview
  renderHandoff();
}

function renderHandoff() {
  const s    = data[current];
  const safe = s.events.filter(e => !e.risk);
  const risky = s.events.filter(e => e.risk);
  const items = safe.map(e => `<li><b>${e.type}</b> (${e.date}) — ${e.body}</li>`).join('');
  handoffBody.innerHTML =
    `<p><b>AI draft summary</b> — counselor approval required</p>
     <ul>${items || '<li>No non-sensitive events available for this packet.</li>'}</ul>
     ${risky.length ? `<p class="redacted-note">⚠ ${risky.length} crisis log${risky.length > 1 ? 's' : ''} redacted from this view.</p>` : ''}`;
}

// ── Tabs ──────────────────────────────────────────────────────────────────────
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeTab = btn.dataset.tab;
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.hidden = p.dataset.panel !== activeTab;
    });
  });
});

// ── Student switching ─────────────────────────────────────────────────────────
document.querySelectorAll('.student').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.student').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    current = btn.dataset.student;
    // Reset to timeline tab on switch
    document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === 'timeline'));
    document.querySelectorAll('.tab-panel').forEach(p => { p.hidden = p.dataset.panel !== 'timeline'; });
    activeTab = 'timeline';
    writeAudit('Record opened', `Counselor viewed ${data[current].name}'s record`);
    render(true);
  });
});

// ── Risk / timeline toggle ────────────────────────────────────────────────────
document.getElementById('toggleRisk').addEventListener('click', e => {
  riskFirst = !riskFirst;
  e.target.textContent = riskFirst ? 'Show timeline view' : 'Show crisis-first view';
  render();
});

// ── Log event modal ───────────────────────────────────────────────────────────
document.getElementById('openLogModal').addEventListener('click', () => {
  document.getElementById('eventDate').value = new Date().toISOString().split('T')[0];
  crisisFields.hidden = true;
  logForm.reset();
  modal.hidden = false;
});

function closeModal() { modal.hidden = true; }

document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('cancelLog').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

eventTypeEl.addEventListener('change', () => {
  crisisFields.hidden = eventTypeEl.value !== 'Crisis log';
});

logForm.addEventListener('submit', e => {
  e.preventDefault();
  const fd       = new FormData(logForm);
  const type     = fd.get('type');
  const dateVal  = fd.get('date');
  const bodyText = (fd.get('body') || '').trim();

  if (!bodyText) {
    showToast('Please enter event notes before saving.');
    return;
  }

  const dateLabel = dateVal ? formatDate(dateVal) : new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const isCrisis  = type === 'Crisis log';

  let fullBody = bodyText;
  if (isCrisis) {
    const owner = (fd.get('followUpOwner') || '').trim();
    const due   = fd.get('followUpDue');
    if (owner) fullBody += ` Follow-up owner: ${owner}.`;
    if (due)   fullBody += ` Due: ${formatDate(due)}.`;
    data[current].followUps += 1;
  }

  data[current].events.unshift({ date: dateLabel, type, body: fullBody, risk: isCrisis });
  data[current].minutes += MINUTES_SAVED_PER_EVENT;

  const excerpt = bodyText.length > 60 ? bodyText.slice(0, 60) + '…' : bodyText;
  writeAudit('Event logged', `${type}: "${excerpt}"`);

  closeModal();
  render();
  showToast(`✓ ${type} saved to ${data[current].name}'s record`);
});

// ── Generate handoff ──────────────────────────────────────────────────────────
document.getElementById('generateHandoff').addEventListener('click', () => {
  writeAudit('Handoff generated', `Redacted transfer packet created for ${data[current].name}`);
  renderHandoff();
  showToast('✓ Handoff packet generated — awaiting counselor approval');
  // Switch audit tab so user sees the new audit entry
  setTimeout(() => {
    document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === 'audit'));
    document.querySelectorAll('.tab-panel').forEach(p => { p.hidden = p.dataset.panel !== 'audit'; });
    activeTab = 'audit';
    render();
  }, 1200);
});

// ── AI draft summary ──────────────────────────────────────────────────────────
// Use event delegation on the ai-actions container so we never stack listeners
aiPanel.querySelector('.ai-actions').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.id === 'approveAI') {
    writeAudit('AI draft approved', 'Counselor approved and locked AI-generated summary');
    aiPanel.querySelector('.ai-actions').innerHTML = '<span class="approved-badge">✓ Approved by counselor</span>';
    render();
    showToast('✓ AI summary approved and locked to record');
  } else if (btn.id === 'rejectAI') {
    aiPanel.hidden = true;
    writeAudit('AI draft rejected', 'Counselor discarded AI-generated summary');
    render();
    showToast('AI summary discarded');
  }
});

document.getElementById('draftAI').addEventListener('click', () => {
  const s      = data[current];
  const recent = s.events.slice(0, 3).map(e => e.type.toLowerCase()).join(', ');
  const crisis = s.events.some(e => e.risk);

  const summary =
    `${s.name} has ${s.events.length} recorded support interaction${s.events.length !== 1 ? 's' : ''} on file. ` +
    `Recent activity: ${recent || 'no events yet'}. ` +
    (crisis
      ? 'One or more crisis-level events are on record — redact before sharing with general staff. '
      : 'No active crisis flags in current record. ') +
    `${s.followUps} open follow-up${s.followUps !== 1 ? 's' : ''} require${s.followUps === 1 ? 's' : ''} attention. ` +
    'This summary was auto-generated from timeline data and requires counselor review and approval before use in any handoff or communication.';

  aiSummaryEl.textContent = summary;

  // Restore approve/reject buttons (in case a prior session was approved/rejected)
  aiPanel.querySelector('.ai-actions').innerHTML =
    '<button id="rejectAI" class="button ghost small">Discard</button>' +
    '<button id="approveAI" class="button small" aria-label="Approve AI summary and lock it to this student\'s record">Approve &amp; lock to record</button>';

  aiPanel.hidden = false;
  writeAudit('AI draft generated', 'Summarization requested — pending counselor approval');
  showToast('AI summary drafted — review and approve before sharing');
});

// ── Boot ──────────────────────────────────────────────────────────────────────
writeAudit('Record opened', `Counselor viewed ${data[current].name}'s record`);
render(true);

