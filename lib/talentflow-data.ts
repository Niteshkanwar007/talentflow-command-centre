export type Tone = 'primary' | 'secondary' | 'success' | 'warning' | 'variant';

export interface AgentTimelineItem {
  time: string;
  title: string;
  meta: string;
  state: string;
  tone: Tone;
}

export interface AgentPermission {
  label: string;
  allowed: boolean;
}

export interface AgentTool {
  name: string;
  access: string;
  count: string;
}

export interface AgentWarning {
  level: string;
  text: string;
}

export interface AgentFeedItem {
  time: string;
  text: string;
}

export interface AgentRecord {
  id: '01' | '02' | '03';
  code: string;
  name: string;
  shortDesc: string;
  activityLabel: string;
  activityValue: string;
  permissionsSummary: string;
  status: string;
  statusTone: Tone;
  autonomy: string;
  objective: string;
  stage: string;
  tabStage: string;
  progress: string;
  timeline: AgentTimelineItem[];
  completed: string[];
  planned: string[];
  permissions: AgentPermission[];
  tools: AgentTool[];
  checkpointCount: string;
  checkpointTitle: string;
  checkpointDesc: string;
  warnings: AgentWarning[];
  feed: AgentFeedItem[];
}

export type DecisionKey = 'candidates' | 'invitations' | 'exceptions';

export interface DecisionEvidence {
  type: string;
  tone: Tone;
  text: string;
}

export interface DecisionHistoryItem {
  actor: string;
  event: string;
  time: string;
  status: string;
}

export interface DecisionItem {
  key: DecisionKey;
  shortTitle: string;
  cardTitle: string;
  cardSubDefault: string;
  cardButtonLabel: string;
  cardButtonTone: 'primary' | 'secondary';
  tag: string;
  agent: string;
  heading: string;
  proposal: string;
  why: string;
  records: string;
  permissions: string;
  ifApproved: string;
  ifRejected: string;
  reversibility: string;
  status: string;
  resolved: boolean;
  decisionNote: string;
  evidence: DecisionEvidence[];
  history: DecisionHistoryItem[];
}

export interface CandidateAssessmentItem {
  criterion: string;
  evidence: string;
  status: 'MET' | 'PARTIAL' | 'EXCEPTION';
}

export interface CandidateHistoryItem {
  time: string;
  event: string;
  actor: string;
  state: string;
}

export interface CandidateEligibilityItem {
  rule: string;
  status: string;
  tone: Tone;
}

export interface CandidateGapItem {
  title: string;
  detail: string;
  tone: Tone;
}

export interface CandidateNoteItem {
  author: string;
  time: string;
  text: string;
}

export interface CandidateRecord {
  key: '0412' | '0619' | '0194';
  id: string;
  tabBadge: string;
  tabBadgeTone: Tone;
  tabSubtitle: string;
  track: string;
  name: string;
  meta: string;
  stage: string;
  submitted: string;
  rtw: string;
  rtwTone: Tone;
  avail: string;
  edu: string;
  exp: string[];
  skills: string[];
  assessment: CandidateAssessmentItem[];
  history: CandidateHistoryItem[];
  eligibility: CandidateEligibilityItem[];
  observations: string[];
  gaps: CandidateGapItem[];
  recAction: string;
  recDetail: string;
  decisionLinkKey: DecisionKey;
  notes: CandidateNoteItem[];
}

export interface AuditEventItem {
  id: string;
  time: string;
  actor: string;
  actorType: 'ai' | 'human';
  role: string;
  action: string;
  prev: string;
  curr: string;
  tone: Tone;
  isException: boolean;
  excCode?: string;
  classification?: string;
  explanation?: string;
  recommendation?: string;
}

export interface WorkflowStageItem {
  num: string;
  title: string;
  count: string;
  mode: string;
  tone: Tone;
  owner: string;
  status: string;
  desc: string;
  href: string;
  drawerKey?: DecisionKey;
  linkText: string;
  deps: string[];
}

export interface RecentActivityItem {
  id: string;
  actor: string;
  summary: string;
  status: string;
  tone: Tone;
  time: string;
}

export interface WorkflowPlanPreset {
  key: 'scheduling' | 'screening';
  label: string;
  objective: string;
  interpretation: string;
  steps: { num: string; title: string; detail: string; gate: 'AUTO' | 'HUMAN GATE' }[];
  outputs: string[];
  scope: { label: string; value: string }[];
  permissions: { tool: string; scope: string; risk: 'LOW' | 'GATED' }[];
  risks: { title: string; detail: string }[];
}

export const INITIAL_AGENTS: Record<'01' | '02' | '03', AgentRecord> = {
  '01': {
    id: '01',
    code: 'AGENT 01',
    name: 'Application Screening Agent',
    shortDesc: 'Reviewing application completeness and eligibility against approved programme criteria.',
    activityLabel: 'Activity',
    activityValue: 'Currently processing applications.',
    permissionsSummary: 'Read: Apps · Flag: Elig.',
    status: 'PROCESSING',
    statusTone: 'primary',
    autonomy: 'SUPERVISED AUTONOMY · TIER 2',
    objective:
      'Assigned Objective: Verify application completeness and degree/right-to-work eligibility for 186 Summer Internship Programme 2027 applicants against approved rubric v2027.2.',
    stage: 'Stage 3 of 4 — Cross-checking university accreditation',
    tabStage: 'Stage: Eligibility Verification · 186 records',
    progress: '142 / 186 records',
    timeline: [
      {
        time: '09:12:04',
        title: 'Run initiated by Programme Rule #SP27-01',
        meta: 'Scope: 186 unscreened applications',
        state: 'DONE',
        tone: 'success',
      },
      {
        time: '09:14:22',
        title: 'Document completeness check finished',
        meta: '183 complete · 3 missing transcript items',
        state: 'DONE',
        tone: 'success',
      },
      {
        time: '09:17:49',
        title: 'University accreditation & equivalency check',
        meta: '3 degree equivalency exceptions flagged for human review',
        state: 'ACTIVE',
        tone: 'primary',
      },
      {
        time: 'Pending',
        title: 'Publish structured evidence packets to Candidate Intelligence',
        meta: 'Awaits completion of remaining 44 records',
        state: 'QUEUED',
        tone: 'variant',
      },
    ],
    completed: [
      'Parsed 186 PDF transcripts and CV attachments',
      'Verified graduation year window (2027–2028) for 183 records',
      'Flagged 3 non-standard degree equivalency cases for human review',
    ],
    planned: [
      'Complete remaining 44 accreditation lookups',
      'Attach verified evidence citations to Candidate Intelligence',
      'Route 3 exceptions to Pending Human Decisions',
    ],
    permissions: [
      { label: 'Read Applications & Transcripts', allowed: true },
      { label: 'Write Eligibility Flags (Draft)', allowed: true },
      { label: 'Reject Candidates Automatically', allowed: false },
      { label: 'Send External Candidate Emails', allowed: false },
    ],
    tools: [
      { name: 'Applicant Record Store', access: 'READ-ONLY', count: '186 records' },
      { name: 'Accreditation Registry API', access: 'READ-ONLY', count: '142 queries' },
      { name: 'Eligibility Flag Queue', access: 'WRITE-FLAG', count: '3 flags' },
    ],
    checkpointCount: '01 GATE',
    checkpointTitle: '3 Eligibility Exceptions require human assessment',
    checkpointDesc:
      'Agent cannot auto-reject degree equivalency edge cases (#TF-27-0194, #TF-27-0508, #TF-27-0772).',
    warnings: [
      {
        level: 'WARNING',
        text: '3 records missing official grading scale conversion; held for human decision.',
      },
    ],
    feed: [
      { time: '2m ago', text: 'Verified accreditation for #TF-27-0619 (TU Munich).' },
      { time: '4m ago', text: 'Flagged degree equivalency exception on #TF-27-0508.' },
      { time: '6m ago', text: 'Completed completeness pass for Track: Data Science.' },
    ],
  },
  '02': {
    id: '02',
    code: 'AGENT 02',
    name: 'Candidate Scheduling Agent',
    shortDesc: 'Preparing interview invitations for shortlisted candidates.',
    activityLabel: 'Approval Gate',
    activityValue: 'Human approval required before invitations are sent.',
    permissionsSummary: 'Read: Cal · Hold: Email',
    status: 'AWAITING APPROVAL',
    statusTone: 'secondary',
    autonomy: 'GATED EXECUTION · TIER 1',
    objective:
      'Assigned Objective: Match 18 shortlisted Summer Internship candidates with hiring manager interview panels and prepare draft invitations without sending.',
    stage: 'Stage 4 of 4 — Held at Human Approval Gate',
    tabStage: 'Stage: Invitation Dispatch Gate · 18 drafts',
    progress: '18 / 18 drafts held',
    timeline: [
      {
        time: '08:40:10',
        title: 'Read shortlisted candidate availability windows',
        meta: '18 candidates (#TF-27-0412 to #TF-27-0891)',
        state: 'DONE',
        tone: 'success',
      },
      {
        time: '08:44:55',
        title: 'Matched 6 hiring manager calendar slots',
        meta: 'Zero double-bookings detected across London & Zurich',
        state: 'DONE',
        tone: 'success',
      },
      {
        time: '08:47:12',
        title: 'Generated 18 interview invitation drafts (#INV-401–#INV-418)',
        meta: 'External SMTP dispatch blocked by governance rule',
        state: 'HELD',
        tone: 'secondary',
      },
    ],
    completed: [
      'Queried read-only interviewer calendars (next 7 days)',
      'Validated timezone offsets for 18 candidates',
      'Assembled 18 reversible invitation drafts (#INV-401 to #INV-418)',
    ],
    planned: [
      'Await explicit approval from Elena Vance',
      'Dispatch 18 calendar invitations upon confirmation',
      'Log delivery receipts in Audit Trail',
    ],
    permissions: [
      { label: 'Read Hiring Manager Calendars', allowed: true },
      { label: 'Prepare Draft Invitations', allowed: true },
      { label: 'Dispatch External Emails', allowed: false },
      { label: 'Override Panel Capacity', allowed: false },
    ],
    tools: [
      { name: 'Enterprise Calendar Bridge', access: 'READ-ONLY', count: '6 panels' },
      { name: 'Invitation Draft Queue', access: 'HOLD-DRAFT', count: '18 drafts' },
      { name: 'Outbound Email Gateway', access: 'LOCKED', count: '0 sent' },
    ],
    checkpointCount: '01 GATE',
    checkpointTitle: '18 Interview Invitations awaiting authorisation',
    checkpointDesc: 'External communication gate active. No invitations have been sent.',
    warnings: [
      {
        level: 'INFO',
        text: 'Panel slot #ZM-14 has only 15m buffer; flagged in invitation review packet.',
      },
    ],
    feed: [
      { time: '28m ago', text: 'Held 18 invitation drafts at approval gate.' },
      { time: '31m ago', text: 'Verified calendar availability for Hiring Manager M. Lindqvist.' },
      { time: '34m ago', text: 'Loaded shortlist batch #SP27-SL-04.' },
    ],
  },
  '03': {
    id: '03',
    code: 'AGENT 03',
    name: 'Recruitment Insights Agent',
    shortDesc: 'Preparing a recruitment pipeline summary for the programme manager.',
    activityLabel: 'Outcome',
    activityValue: 'Task completed.',
    permissionsSummary: 'Read-only: Metrics',
    status: 'COMPLETED',
    statusTone: 'success',
    autonomy: 'READ-ONLY ANALYST · TIER 1',
    objective:
      'Assigned Objective: Compile an operational pipeline summary for Summer Internship Programme 2027 without modifying any candidate or programme records.',
    stage: 'Completed — Summary published to Command Centre',
    tabStage: 'Stage: Pipeline Summary · Read-only',
    progress: '2,480 / 2,480 analysed',
    timeline: [
      {
        time: '08:05:00',
        title: 'Aggregated anonymised funnel metrics across 6 tracks',
        meta: '2,480 applications · 64 shortlisted',
        state: 'DONE',
        tone: 'success',
      },
      {
        time: '08:06:18',
        title: 'Computed SLA adherence (94% eligibility SLA)',
        meta: 'Identified 3 pending offer sign-offs due in 48h',
        state: 'DONE',
        tone: 'success',
      },
      {
        time: '08:07:02',
        title: 'Published read-only briefing to Recruitment Manager',
        meta: 'Zero write operations executed',
        state: 'DONE',
        tone: 'success',
      },
    ],
    completed: [
      'Aggregated programme funnel counts (2,480 → 186 → 64 → 28 → 12)',
      'Calculated track-level conversion rates',
      'Published read-only executive briefing',
    ],
    planned: ['Next scheduled refresh at 14:00 UTC'],
    permissions: [
      { label: 'Read Aggregated Pipeline Metrics', allowed: true },
      { label: 'Modify Candidate Records', allowed: false },
      { label: 'Trigger Workflow Transitions', allowed: false },
      { label: 'Send External Communications', allowed: false },
    ],
    tools: [
      { name: 'Pipeline Telemetry Warehouse', access: 'READ-ONLY', count: '2,480 rows' },
      { name: 'Command Centre Briefings', access: 'PUBLISH-NOTE', count: '1 report' },
    ],
    checkpointCount: '00 GATES',
    checkpointTitle: 'No human approval required',
    checkpointDesc: 'Read-only analytical run completed within bounded permissions.',
    warnings: [
      { level: 'OK', text: 'Zero errors or permission boundary violations recorded.' },
    ],
    feed: [
      { time: '1h ago', text: 'Completed Summer Internship Programme 2027 summary.' },
      { time: '1h ago', text: 'Verified read-only snapshot integrity.' },
    ],
  },
};

export const INITIAL_DECISIONS: Record<DecisionKey, DecisionItem> = {
  candidates: {
    key: 'candidates',
    shortTitle: '12 shortlisted candidates',
    cardTitle: 'Review 12 shortlisted candidates.',
    cardSubDefault: '2027 rubric · Evidence attached',
    cardButtonLabel: 'Review Candidates',
    cardButtonTone: 'primary',
    tag: 'A · CANDIDATE REVIEW',
    agent: 'AGENT 01 · APPLICATION SCREENING AGENT',
    heading: 'Review 12 shortlisted candidates for final interview stage',
    proposal:
      'Proposed: Advance 12 shortlisted sample candidates from Initial Screening to the Engineering & Product interview shortlist upon human approval.',
    why: 'Verified rule: Applications passed automated completeness checks against the 2027 programme baseline.',
    records:
      '12 candidate records (sample IDs #TF-27-0412 to #TF-27-0891) · Engineering (8), Product (4) · Internal status only',
    permissions:
      'Read: Applications, Transcripts · Write: Shortlist Flag · Prohibited: Final Offer / Rejection',
    ifApproved:
      '12 candidates move to Human Review approved status and unlock interview slot scheduling.',
    ifRejected:
      'Candidates remain in Initial Screening for manual re-evaluation by the hiring panel.',
    reversibility: 'Reversible: Stage assignment can be rolled back prior to interview dispatch.',
    status: 'PENDING',
    resolved: false,
    decisionNote: '',
    evidence: [
      {
        type: 'VERIFIED BUSINESS RULE',
        tone: 'success',
        text: 'Graduation year (2027) and application completeness verified for all 12 sample records.',
      },
      {
        type: 'ILLUSTRATIVE SAMPLE DATA',
        tone: 'primary',
        text: '12 profiles grouped for manager review using illustrative criteria (no automated qualification score claimed).',
      },
      {
        type: 'MISSING INFORMATION',
        tone: 'warning',
        text: '2 sample candidates have optional portfolio links that could not be parsed automatically.',
      },
    ],
    history: [
      {
        actor: 'Application Screening Agent',
        event: 'Agent prepared the action.',
        time: 'Today, 08:40',
        status: 'PREPARED',
      },
      {
        actor: 'Eligibility & Completeness Check',
        event: 'Supporting evidence was assembled.',
        time: 'Today, 08:42',
        status: 'VERIFIED',
      },
      {
        actor: 'Approval Gate #AG-198',
        event: 'Human review was requested.',
        time: 'Today, 08:43',
        status: 'AWAITING',
      },
    ],
  },
  invitations: {
    key: 'invitations',
    shortTitle: '18 interview invitations',
    cardTitle: 'Approve 18 interview invitations.',
    cardSubDefault: 'Prepared by Scheduling Agent',
    cardButtonLabel: 'Approve Invitations',
    cardButtonTone: 'primary',
    tag: 'B · INTERVIEW INVITATIONS',
    agent: 'AGENT 02 · CANDIDATE SCHEDULING AGENT',
    heading: 'Approve 18 interview invitations for shortlisted candidates',
    proposal:
      'Proposed: Queue and dispatch 18 external calendar invitations with 30-minute panel slots upon human authorisation (not yet sent).',
    why: 'Verified rule: Shortlisted candidates cleared initial review and panelist availability was matched for next week.',
    records:
      'External recipients: 18 shortlisted candidates (#TF-27-0412 … #TF-27-0891) & 4 hiring-manager panelists · Draft IDs #INV-401 to #INV-418',
    permissions:
      'Read: Panelist Calendars · Hold: External Email Dispatch · Requires: Explicit Human Authorisation',
    ifApproved:
      'Candidate Scheduling Agent dispatches 18 external calendar invitations and updates KPIs.',
    ifRejected:
      'All 18 draft invitations are cancelled and tentative panel calendar holds are released.',
    reversibility:
      'Irreversible once dispatched: External emails cannot be recalled, only rescheduled.',
    status: 'AWAITING APPROVAL',
    resolved: false,
    decisionNote: '',
    evidence: [
      {
        type: 'VERIFIED BUSINESS RULE',
        tone: 'success',
        text: 'All 4 interview panelists confirmed calendar availability for proposed 30-minute windows.',
      },
      {
        type: 'ILLUSTRATIVE SAMPLE DATA',
        tone: 'primary',
        text: 'Agent paired sample candidates with panelists by track and timezone overlap (advisory only).',
      },
      {
        type: 'MISSING INFORMATION',
        tone: 'warning',
        text: '1 sample candidate (#TF-27-0619) has not confirmed preferred timezone; default BST applied.',
      },
    ],
    history: [
      {
        actor: 'Candidate Scheduling Agent',
        event: 'Agent prepared the action.',
        time: 'Today, 09:14',
        status: 'PREPARED',
      },
      {
        actor: 'Calendar & Availability Sync',
        event: 'Supporting evidence was assembled.',
        time: 'Today, 09:16',
        status: 'VERIFIED',
      },
      {
        actor: 'Approval Gate #AG-204',
        event: 'Human review was requested.',
        time: 'Today, 09:17',
        status: 'AWAITING',
      },
    ],
  },
  exceptions: {
    key: 'exceptions',
    shortTitle: '3 eligibility exceptions',
    cardTitle: 'Resolve 3 eligibility exceptions.',
    cardSubDefault: 'Degree equivalency flags',
    cardButtonLabel: 'Resolve Exceptions',
    cardButtonTone: 'secondary',
    tag: 'C · ELIGIBILITY EXCEPTIONS',
    agent: 'AGENT 01 · APPLICATION SCREENING AGENT',
    heading: 'Resolve 3 eligibility exceptions requiring policy assessment',
    proposal:
      'Proposed: Flag 3 international degree equivalency cases for human policy override or decline (no automated decision taken).',
    why: 'Verified rule: Automated rules could not map 3 non-standard university grading scales to the 2027 baseline.',
    records:
      '3 candidate records (sample IDs #TF-27-0194, #TF-27-0508, #TF-27-0772) · 48h SLA remaining',
    permissions:
      'Read: Academic Records · Write: Exception Flag · Prohibited: Policy Override',
    ifApproved: 'Exceptions are marked eligible by human authority and enter Initial Screening.',
    ifRejected:
      'Candidates are queued for standard ineligibility notice after 48-hour cooling window.',
    reversibility: 'Reversible via HR Administrator audit override.',
    status: 'URGENT · 48H',
    resolved: false,
    decisionNote: '',
    evidence: [
      {
        type: 'VERIFIED BUSINESS RULE',
        tone: 'success',
        text: 'Official degree transcripts uploaded and authenticated for all 3 sample applicants.',
      },
      {
        type: 'ILLUSTRATIVE SAMPLE DATA',
        tone: 'primary',
        text: 'Agent flagged equivalency uncertainty without assigning any pass/fail qualification score.',
      },
      {
        type: 'MISSING INFORMATION',
        tone: 'warning',
        text: 'National grading conversion table missing for 2 partner institutions.',
      },
    ],
    history: [
      {
        actor: 'Application Screening Agent',
        event: 'Agent prepared the action.',
        time: 'Today, 07:55',
        status: 'PREPARED',
      },
      {
        actor: 'Eligibility Rule Engine',
        event: 'Supporting evidence was assembled.',
        time: 'Today, 07:56',
        status: 'FLAGGED',
      },
      {
        actor: 'Approval Gate #AG-191',
        event: 'Human review was requested.',
        time: 'Today, 07:58',
        status: 'URGENT',
      },
    ],
  },
};

export const INITIAL_CANDIDATES: Record<'0412' | '0619' | '0194', CandidateRecord> = {
  '0412': {
    key: '0412',
    id: '#TF-27-0412',
    tabBadge: 'SHORTLISTED',
    tabBadgeTone: 'primary',
    tabSubtitle: 'Track: Software Engineering · Imperial College',
    track: 'SOFTWARE ENGINEERING TRACK',
    name: 'Amina Okafor',
    meta: 'MSc Computing (Expected 2027) · Imperial College London · London, UK',
    stage: 'HUMAN REVIEW',
    submitted: '2026-11-18 14:22 UTC',
    rtw: 'VERIFIED (UK)',
    rtwTone: 'success',
    avail: 'Jun–Sep 2027',
    edu: 'MSc Computing, Imperial College London (2026–2027); BSc Computer Science (First Class Honours), University of Manchester (2023–2026). Official transcript uploaded.',
    exp: [
      'Summer Software Engineering Intern, FinLedger UK (Jun–Sep 2025) — Built Go microservice test harness.',
      'Undergraduate Teaching Assistant, Algorithms & Data Structures (2024–2025).',
    ],
    skills: ['Python', 'Go', 'TypeScript', 'PostgreSQL', 'Distributed Systems', 'Automated Testing'],
    assessment: [
      {
        criterion: 'Systems & Software Fundamentals',
        evidence:
          'Verified First Class BSc modules in Operating Systems and Distributed Algorithms; Go service PRs referenced in portfolio.',
        status: 'MET',
      },
      {
        criterion: 'Collaborative Engineering Practice',
        evidence: '12-week team internship at FinLedger UK; written mentor reference attached.',
        status: 'MET',
      },
      {
        criterion: 'Domain Problem Framing',
        evidence:
          'Technical work sample demonstrates clear trade-off analysis on latency vs consistency.',
        status: 'MET',
      },
    ],
    history: [
      { time: '2026-11-18', event: 'Application Received', actor: 'Candidate Portal', state: 'LOGGED' },
      { time: '2026-11-19', event: 'Eligibility & Transcript Verification', actor: 'Agent 01', state: 'VERIFIED' },
      { time: '2026-11-21', event: 'Shortlisted for Manager Review', actor: 'Elena Vance', state: 'CURRENT' },
    ],
    eligibility: [
      { rule: 'Enrolled in 2027 graduating cohort', status: 'VERIFIED', tone: 'success' },
      { rule: 'UK Work Authorisation', status: 'VERIFIED', tone: 'success' },
      { rule: 'Full 12-week Summer Availability', status: 'VERIFIED', tone: 'success' },
    ],
    observations: [
      'Inferred strong alignment with Backend Platform team based on Go and PostgreSQL coursework.',
      'Work sample documentation is unusually thorough compared with cohort baseline.',
    ],
    gaps: [
      {
        title: 'No missing eligibility documents',
        detail: 'All required transcripts and references are attached and verified.',
        tone: 'success',
      },
    ],
    recAction: 'Advance to Technical Interview (Panel B)',
    recDetail:
      'Advisory recommendation based on 3/3 met rubric criteria and zero unresolved eligibility gaps. Final decision remains with the Recruitment Manager.',
    decisionLinkKey: 'candidates',
    notes: [
      {
        author: 'Elena Vance',
        time: '2026-11-21 10:15 UTC',
        text: 'Strong systems background; ask about FinLedger test harness ownership during technical interview.',
      },
    ],
  },
  '0619': {
    key: '0619',
    id: '#TF-27-0619',
    tabBadge: 'PENDING INFO',
    tabBadgeTone: 'warning',
    tabSubtitle: 'Track: Data Science · TU Munich',
    track: 'DATA SCIENCE TRACK',
    name: 'Lukas Weber',
    meta: 'MSc Data Engineering (Expected 2027) · Technical University of Munich · Munich, DE',
    stage: 'AWAITING INFO',
    submitted: '2026-11-17 09:45 UTC',
    rtw: 'VERIFIED (EU)',
    rtwTone: 'success',
    avail: 'Jun–Sep 2027',
    edu: 'MSc Data Engineering, TU Munich (2025–2027); BSc Mathematics, LMU Munich (2022–2025). Transcript uploaded (German grading scale).',
    exp: [
      'Working Student — Applied ML, Munich Mobility Lab (10 months, 2025–2026).',
      'Research Assistant — Time-Series Forecasting, LMU Statistics (2024).',
    ],
    skills: ['Python', 'SQL', 'PyTorch', 'dbt', 'Statistical Modelling', 'Experiment Design'],
    assessment: [
      {
        criterion: 'Quantitative & Statistical Rigour',
        evidence: 'Verified BSc Mathematics coursework in probability and stochastic processes.',
        status: 'MET',
      },
      {
        criterion: 'Production Data Workflows',
        evidence:
          'Working student experience with dbt pipelines; awaiting code sample clarification.',
        status: 'PARTIAL',
      },
    ],
    history: [
      { time: '2026-11-17', event: 'Application Received', actor: 'Candidate Portal', state: 'LOGGED' },
      { time: '2026-11-19', event: 'Transcript Scale Flagged', actor: 'Agent 01', state: 'FLAGGED' },
      { time: '2026-11-20', event: 'Returned for Additional Info', actor: 'Elena Vance', state: 'CURRENT' },
    ],
    eligibility: [
      { rule: 'Enrolled in 2027 graduating cohort', status: 'VERIFIED', tone: 'success' },
      { rule: 'EU Work Authorisation', status: 'VERIFIED', tone: 'success' },
      { rule: 'Official English Grade Conversion', status: 'MISSING', tone: 'warning' },
    ],
    observations: [
      'Inferred strong fit for Analytics & Experimentation track given LMU Mathematics foundation.',
    ],
    gaps: [
      {
        title: 'Missing Grade Conversion Table',
        detail:
          'TU Munich transcript uses 1.0–5.0 scale without official ECTS conversion attachment.',
        tone: 'secondary',
      },
    ],
    recAction: 'Hold pending ECTS conversion sheet',
    recDetail:
      'Advisory: Do not schedule interview until official grading scale conversion is uploaded.',
    decisionLinkKey: 'invitations',
    notes: [
      {
        author: 'Elena Vance',
        time: '2026-11-20 16:04 UTC',
        text: 'Requested ECTS conversion sheet from candidate; keep in Awaiting Info.',
      },
    ],
  },
  '0194': {
    key: '0194',
    id: '#TF-27-0194',
    tabBadge: 'ELIGIBILITY EXCEPTION',
    tabBadgeTone: 'secondary',
    tabSubtitle: 'Track: Product Operations · NUS',
    track: 'PRODUCT OPERATIONS TRACK',
    name: 'Priya Nair',
    meta: 'BEng Industrial & Systems Engineering (2027) · National University of Singapore · SG',
    stage: 'ELIGIBILITY EXCEPTION',
    submitted: '2026-11-16 18:10 UTC',
    rtw: 'SPONSORSHIP CHECK',
    rtwTone: 'warning',
    avail: 'May–Aug 2027',
    edu: 'BEng Industrial & Systems Engineering, National University of Singapore (2023–2027). Exchange semester at ETH Zurich (2025).',
    exp: [
      'Operations Analyst Intern, Grab Singapore (Summer 2025).',
      'President, NUS Operations Research Society (2025–2026).',
    ],
    skills: ['SQL', 'Process Mapping', 'Operations Research', 'Excel/Python', 'Stakeholder Alignment'],
    assessment: [
      {
        criterion: 'Operational Analysis & Tooling',
        evidence:
          'Verified Grab internship KPI dashboard project and ETH Zurich supply chain coursework.',
        status: 'MET',
      },
      {
        criterion: 'Programme Window Alignment',
        evidence: 'Available May–Aug 2027; standard London cohort starts June 14.',
        status: 'EXCEPTION',
      },
    ],
    history: [
      { time: '2026-11-16', event: 'Application Received', actor: 'Candidate Portal', state: 'LOGGED' },
      {
        time: '2026-11-18',
        event: 'Degree Equivalency & Visa Exception Flagged',
        actor: 'Agent 01',
        state: 'EXCEPTION',
      },
    ],
    eligibility: [
      { rule: '4-year Honours Equivalency', status: 'NEEDS HUMAN REVIEW', tone: 'secondary' },
      { rule: 'Short-term Visa Sponsorship (UK)', status: 'HR CHECK', tone: 'warning' },
      { rule: '12-week Duration Requirement', status: 'VERIFIED', tone: 'success' },
    ],
    observations: [
      'Inferred strong operational leadership from NUS Operations Research Society and Grab internship.',
    ],
    gaps: [
      {
        title: 'Degree Equivalency & Cohort Start Offset',
        detail: 'Singapore academic calendar ends May; candidate requests 2-week earlier start.',
        tone: 'secondary',
      },
    ],
    recAction: 'Human Assessment Required (Eligibility Exception)',
    recDetail:
      'Agent 01 escalated this record because cohort start-date exceptions and visa sponsorship require HR & Manager sign-off.',
    decisionLinkKey: 'exceptions',
    notes: [],
  },
};

export const INITIAL_AUDIT_EVENTS: AuditEventItem[] = [
  {
    id: 'LOG-904',
    time: '09:17:49',
    actor: 'Application Screening Agent',
    actorType: 'ai',
    role: 'AI Agent 01',
    action: 'Degree Equivalency Lookup (#TF-27-0194)',
    prev: 'QUEUED',
    curr: 'EXCEPTION',
    tone: 'secondary',
    isException: true,
    excCode: 'EXC-2026-09',
    classification: 'EXTERNAL REGISTRY MISMATCH',
    explanation:
      'NUS 4-year Honours calendar offset and missing UK visa tier metadata prevented automated eligibility verification.',
    recommendation:
      'Escalate to HR Administrator & Recruitment Manager in Pending Human Decisions, or retry after candidate uploads visa status.',
  },
  {
    id: 'LOG-903',
    time: '09:14:22',
    actor: 'Application Screening Agent',
    actorType: 'ai',
    role: 'AI Agent 01',
    action: 'Transcript Scale Parse (#TF-27-0619)',
    prev: 'PROCESSING',
    curr: 'WARNING',
    tone: 'warning',
    isException: true,
    excCode: 'EXC-2026-08',
    classification: 'MISSING CONVERSION TABLE',
    explanation:
      'TU Munich transcript uses 1.0–5.0 grading scale without an attached ECTS conversion table.',
    recommendation:
      'Hold record in Awaiting Info until candidate provides official conversion sheet.',
  },
  {
    id: 'LOG-902',
    time: '09:02:10',
    actor: 'Elena Vance',
    actorType: 'human',
    role: 'Recruitment Manager',
    action: 'Approved Shortlist Batch #SP27-SL-04',
    prev: 'PENDING REVIEW',
    curr: 'APPROVED',
    tone: 'success',
    isException: false,
  },
  {
    id: 'LOG-901',
    time: '08:47:12',
    actor: 'Candidate Scheduling Agent',
    actorType: 'ai',
    role: 'AI Agent 02',
    action: 'Staged 18 Interview Invitations (#INV-401–#INV-418)',
    prev: 'DRAFTING',
    curr: 'HELD AT GATE',
    tone: 'secondary',
    isException: false,
  },
  {
    id: 'LOG-900',
    time: '08:21:05',
    actor: 'Elena Vance',
    actorType: 'human',
    role: 'Recruitment Manager',
    action: 'Recorded Reviewer Note on #TF-27-0412',
    prev: 'HUMAN REVIEW',
    curr: 'NOTE LOGGED',
    tone: 'primary',
    isException: false,
  },
  {
    id: 'LOG-899',
    time: '08:07:02',
    actor: 'Recruitment Insights Agent',
    actorType: 'ai',
    role: 'AI Agent 03',
    action: 'Published Pipeline Summary (2,480 records)',
    prev: 'RUNNING',
    curr: 'COMPLETED',
    tone: 'success',
    isException: false,
  },
];

export const INITIAL_WORKFLOW_STAGES: WorkflowStageItem[] = [
  {
    num: '01',
    title: 'Applications Received',
    count: '2,480',
    mode: 'AUTOMATED',
    tone: 'primary',
    owner: 'Intake Portal',
    status: 'ACTIVE',
    desc: 'Candidate submissions across 6 Summer Internship tracks are ingested, deduplicated, and assigned tracking IDs (#TF-27-XXXX).',
    href: '/',
    linkText: 'View in Command Centre →',
    deps: [
      'Upstream: External Career Portal & University Feeds',
      'Exception Path: Incomplete file attachments flagged for Stage 02',
    ],
  },
  {
    num: '02',
    title: 'Eligibility Verification',
    count: '186',
    mode: 'AUTOMATED + GATE',
    tone: 'primary',
    owner: 'Agent 01',
    status: 'PROCESSING',
    desc: 'Application Screening Agent checks graduation cohort, right-to-work, and university accreditation. Edge cases cannot be auto-rejected.',
    href: '/agents?agent=01',
    linkText: 'Inspect Agent 01 →',
    deps: [
      'Upstream: Stage 01 complete applications',
      'Exception Path: 3 degree equivalency flags routed to Pending Human Decisions',
    ],
  },
  {
    num: '03',
    title: 'Initial Screening',
    count: '186',
    mode: 'AUTOMATED',
    tone: 'primary',
    owner: 'Agent 01 (Rubric)',
    status: 'ACTIVE',
    desc: 'Structured rubric v2027.2 extracts verified education, experience, and skills without assigning opaque numerical hiring scores.',
    href: '/agents?agent=01',
    linkText: 'View Screening Run →',
    deps: [
      'Upstream: Passed or cleared Stage 02 eligibility',
      'Exception Path: Missing transcript scale held in Awaiting Info',
    ],
  },
  {
    num: '04',
    title: 'Candidate Evaluation',
    count: '64',
    mode: 'AI-ASSISTED',
    tone: 'primary',
    owner: 'Candidate Intelligence',
    status: 'ACTIVE',
    desc: 'Hiring managers and reviewers inspect verified facts, AI-inferred observations, and unresolved discrepancies side by side.',
    href: '/candidates',
    linkText: 'Open Candidate Intelligence →',
    deps: [
      'Upstream: Stage 03 evidence packets',
      'Exception Path: Discrepancies escalate to HR Administrator',
    ],
  },
  {
    num: '05',
    title: 'Human Review',
    count: '64',
    mode: 'HUMAN APPROVAL GATE',
    tone: 'secondary',
    owner: 'Elena Vance',
    status: '03 GATES OPEN',
    desc: 'Mandatory human sign-off on shortlisted candidates, interview invitation batches, and eligibility exceptions.',
    href: '/#approvals',
    drawerKey: 'invitations',
    linkText: 'Open Pending Human Decisions →',
    deps: [
      'Upstream: Stage 04 evaluated shortlists',
      'Exception Path: Request Changes returns task to Agent 01 or 02',
    ],
  },
  {
    num: '06',
    title: 'Interview Scheduling',
    count: '28',
    mode: 'HUMAN APPROVAL GATE',
    tone: 'secondary',
    owner: 'Agent 02 (Gated)',
    status: '18 HELD',
    desc: 'Candidate Scheduling Agent matches interviewer calendars and stages 18 invitation drafts (#INV-401–#INV-418), held until approved.',
    href: '/planning',
    linkText: 'Inspect Scheduling Plan →',
    deps: [
      'Upstream: Stage 05 shortlist approval',
      'Exception Path: Calendar conflicts hold draft for manual slot selection',
    ],
  },
  {
    num: '07',
    title: 'Final Decision',
    count: '12',
    mode: 'HUMAN DECISION ONLY',
    tone: 'success',
    owner: 'Hiring Committee',
    status: '3 DUE 48H',
    desc: 'Exclusively human hiring decision based on panel feedback and verified evidence. AI agents have zero write access.',
    href: '/candidates',
    linkText: 'Review Finalists →',
    deps: [
      'Upstream: Completed Stage 06 panel scorecards',
      'Exception Path: Split panel escalates to Programme Director',
    ],
  },
  {
    num: '08',
    title: 'Offer Preparation',
    count: '12',
    mode: 'HUMAN DECISION ONLY',
    tone: 'success',
    owner: 'HR Administrator',
    status: 'FINAL SIGN-OFF',
    desc: 'HR prepares formal offer letters and onboarding compliance checks after final human sign-off.',
    href: '/audit',
    linkText: 'View Governance Ledger →',
    deps: [
      'Upstream: Stage 07 signed hiring decision',
      'Exception Path: Visa sponsorship exceptions route to Global Mobility',
    ],
  },
];

export const INITIAL_RECENT_ACTIVITY: RecentActivityItem[] = [
  {
    id: 'act-1',
    actor: 'Application Screening Agent',
    summary: 'Started eligibility review.',
    status: 'PROCESSING',
    tone: 'primary',
    time: '2m ago',
  },
  {
    id: 'act-2',
    actor: 'Recruitment Manager',
    summary: 'Reviewed shortlisted applications.',
    status: 'APPROVED',
    tone: 'success',
    time: '14m ago',
  },
  {
    id: 'act-3',
    actor: 'Candidate Scheduling Agent',
    summary: 'Prepared interview invitations.',
    status: 'AWAITING APPROVAL',
    tone: 'secondary',
    time: '28m ago',
  },
  {
    id: 'act-4',
    actor: 'Recruitment Insights Agent',
    summary: 'Completed a programme summary.',
    status: 'COMPLETED',
    tone: 'success',
    time: '1h ago',
  },
];

export const WORKFLOW_PLAN_PRESETS: Record<'scheduling' | 'screening', WorkflowPlanPreset> = {
  scheduling: {
    key: 'scheduling',
    label: 'Interview Scheduling Batch',
    objective:
      'Coordinate technical panel scheduling for the 18 shortlisted Data Science & Software Engineering candidates next week, without sending external invitations until I approve each batch.',
    interpretation:
      'Assign Candidate Scheduling Agent (Agent 02) to read availability for 18 shortlisted candidates (#TF-27-0412 to #TF-27-0891) and 6 technical interview panels, assemble 18 draft calendar invitations (#INV-401 to #INV-418), and pause at the Pending Human Decisions gate before any external email is sent.',
    steps: [
      {
        num: '01',
        title: 'Load Shortlisted Cohort & Panel Matrix',
        detail: 'Read-only query of 18 shortlisted candidates and 6 approved interviewers.',
        gate: 'AUTO',
      },
      {
        num: '02',
        title: 'Resolve Timezone & Buffer Constraints',
        detail: 'Verify 15-minute interviewer buffer across London and Zurich calendars.',
        gate: 'AUTO',
      },
      {
        num: '03',
        title: 'Generate 18 Draft Invitations (#INV-401–#INV-418)',
        detail: 'Store reversible drafts in staging queue; zero external SMTP calls.',
        gate: 'AUTO',
      },
      {
        num: '04',
        title: 'Human Approval Gate: Authorise Dispatch',
        detail: 'Route batch to Elena Vance in Pending Human Decisions Drawer.',
        gate: 'HUMAN GATE',
      },
    ],
    outputs: [
      '18 staged interview invitation drafts with panel assignments',
      'Conflict & buffer verification report across 6 hiring managers',
      'Pending Human Decisions approval packet',
    ],
    scope: [
      { label: 'Records Affected', value: '18 Candidates' },
      { label: 'Panels Queried', value: '6 Interviewers' },
      { label: 'External Sends', value: '0 (Gated)' },
      { label: 'Reversibility', value: '100% Reversible' },
    ],
    permissions: [
      { tool: 'Applicant Record Store', scope: 'READ-ONLY', risk: 'LOW' },
      { tool: 'Enterprise Calendar Bridge', scope: 'READ-ONLY', risk: 'LOW' },
      { tool: 'Invitation Draft Queue', scope: 'WRITE-DRAFT', risk: 'LOW' },
      { tool: 'Outbound Email Gateway', scope: 'LOCKED (GATE)', risk: 'GATED' },
    ],
    risks: [
      {
        title: 'Premature Candidate Contact Risk',
        detail: 'Mitigated: Outbound Email Gateway remains locked until explicit human approval.',
      },
      {
        title: 'Tight Panel Buffer',
        detail: 'Constraint: Minimum 15m buffer enforced between consecutive technical panels.',
      },
    ],
  },
  screening: {
    key: 'screening',
    label: 'Eligibility Re-Verification',
    objective:
      'Re-verify degree equivalency and transcript completeness for the 3 flagged eligibility exceptions and surface evidence packets for HR review.',
    interpretation:
      'Assign Application Screening Agent (Agent 01) to re-check accreditation registry entries for #TF-27-0194, #TF-27-0508, and #TF-27-0772, assemble structured missing-document summaries, and escalate to Pending Human Decisions without issuing any rejections.',
    steps: [
      {
        num: '01',
        title: 'Fetch 3 Flagged Exception Records',
        detail: 'Read transcripts and submitted equivalency attachments.',
        gate: 'AUTO',
      },
      {
        num: '02',
        title: 'Query Accreditation Registry',
        detail: 'Compare submitted grading scales against approved country tables.',
        gate: 'AUTO',
      },
      {
        num: '03',
        title: 'Human Assessment Gate',
        detail: 'Present evidence vs missing criteria to Elena Vance for final ruling.',
        gate: 'HUMAN GATE',
      },
    ],
    outputs: [
      'Structured discrepancy brief for 3 exception records',
      'Updated eligibility checklist in Candidate Intelligence',
    ],
    scope: [
      { label: 'Records Affected', value: '3 Candidates' },
      { label: 'Auto-Rejections', value: '0 (Prohibited)' },
      { label: 'Dependencies', value: 'Registry API' },
      { label: 'Reversibility', value: '100% Reversible' },
    ],
    permissions: [
      { tool: 'Applicant Record Store', scope: 'READ-ONLY', risk: 'LOW' },
      { tool: 'Accreditation Registry API', scope: 'READ-ONLY', risk: 'LOW' },
      { tool: 'Eligibility Flag Queue', scope: 'WRITE-FLAG', risk: 'LOW' },
    ],
    risks: [
      {
        title: 'False Negative Screening Risk',
        detail: 'Mitigated: Agent is strictly forbidden from rejecting any candidate.',
      },
    ],
  },
};

export const ORGANISATIONS = [
  { id: 'meridian-global', name: 'Meridian Global Group', programme: 'Summer Internship Programme 2027' },
  { id: 'meridian-emea', name: 'Meridian EMEA Campus', programme: 'EMEA Engineering Cohort 2027' },
  { id: 'meridian-apac', name: 'Meridian APAC Tech', programme: 'Singapore & Tokyo Internships 2027' },
];
