'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  AgentRecord,
  AuditEventItem,
  CandidateRecord,
  DecisionItem,
  DecisionKey,
  INITIAL_AGENTS,
  INITIAL_AUDIT_EVENTS,
  INITIAL_CANDIDATES,
  INITIAL_DECISIONS,
  INITIAL_RECENT_ACTIVITY,
  INITIAL_WORKFLOW_STAGES,
  ORGANISATIONS,
  RecentActivityItem,
  Tone,
  WorkflowStageItem,
} from './talentflow-data';

interface TalentFlowContextValue {
  // Organisation
  activeOrgId: string;
  setActiveOrgId: (id: string) => void;
  activeOrg: { id: string; name: string; programme: string };

  // Drawer (Screen 02: Pending Human Decisions)
  drawerOpen: boolean;
  activeDecisionKey: DecisionKey;
  openDrawer: (key?: DecisionKey) => void;
  closeDrawer: () => void;
  selectDecision: (key: DecisionKey) => void;
  decisions: Record<DecisionKey, DecisionItem>;
  openDecisionCount: number;
  resolvedDecisionCount: number;
  recordHumanDecision: (
    key: DecisionKey,
    newStatus: 'APPROVED' | 'REJECTED' | 'CHANGES REQUESTED' | 'AWAITING FURTHER INFORMATION',
    note: string,
    isResolved: boolean
  ) => void;

  // Agents (Screen 03)
  agents: Record<'01' | '02' | '03', AgentRecord>;
  controlAgent: (agentId: '01' | '02' | '03', action: 'pause' | 'resume' | 'stop') => string;
  submitAgentIntervention: (agentId: '01' | '02' | '03', note: string) => void;

  // Candidates (Screen 04)
  candidates: Record<'0412' | '0619' | '0194', CandidateRecord>;
  addCandidateNote: (candidateKey: '0412' | '0619' | '0194', text: string) => void;

  // Audit Trail (Screen 06)
  auditEvents: AuditEventItem[];
  recoverAuditException: (
    eventId: string,
    type: 'retry' | 'reverse' | 'escalate'
  ) => string;
  logAuditEvent: (entry: Omit<AuditEventItem, 'id' | 'time'>) => void;

  // Workflow Stages (Screen 07)
  workflowStages: WorkflowStageItem[];
  toggleStageHold: (index: number) => void;

  // Command Centre Recent Activity & KPIs
  recentActivity: RecentActivityItem[];
  interviewsScheduledCount: number;

  // Help Modal
  helpOpen: boolean;
  setHelpOpen: (open: boolean) => void;
}

const TalentFlowContext = createContext<TalentFlowContextValue | null>(null);

function formatNowTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
}

function formatTodayTime(): string {
  const now = new Date();
  return `Today, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export function TalentFlowProvider({ children }: { children: React.ReactNode }) {
  const [activeOrgId, setActiveOrgId] = useState<string>(ORGANISATIONS[0].id);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [activeDecisionKey, setActiveDecisionKey] = useState<DecisionKey>('invitations');
  const [decisions, setDecisions] = useState<Record<DecisionKey, DecisionItem>>(INITIAL_DECISIONS);
  const [agents, setAgents] = useState<Record<'01' | '02' | '03', AgentRecord>>(INITIAL_AGENTS);
  const [candidates, setCandidates] =
    useState<Record<'0412' | '0619' | '0194', CandidateRecord>>(INITIAL_CANDIDATES);
  const [auditEvents, setAuditEvents] = useState<AuditEventItem[]>(INITIAL_AUDIT_EVENTS);
  const [workflowStages, setWorkflowStages] =
    useState<WorkflowStageItem[]>(INITIAL_WORKFLOW_STAGES);
  const [recentActivity, setRecentActivity] =
    useState<RecentActivityItem[]>(INITIAL_RECENT_ACTIVITY);
  const [interviewsScheduledCount, setInterviewsScheduledCount] = useState<number>(28);
  const [helpOpen, setHelpOpen] = useState<boolean>(false);

  const activeOrg = ORGANISATIONS.find((o) => o.id === activeOrgId) || ORGANISATIONS[0];

  const openDecisionCount = Object.values(decisions).filter((d) => !d.resolved).length;
  const resolvedDecisionCount = Object.values(decisions).filter((d) => d.resolved).length;

  const openDrawer = useCallback((key?: DecisionKey) => {
    if (key) setActiveDecisionKey(key);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const selectDecision = useCallback((key: DecisionKey) => {
    setActiveDecisionKey(key);
  }, []);

  const logAuditEvent = useCallback((entry: Omit<AuditEventItem, 'id' | 'time'>) => {
    setAuditEvents((prev) => [
      {
        ...entry,
        id: `LOG-${905 + prev.length}`,
        time: formatNowTime(),
      },
      ...prev,
    ]);
  }, []);

  const pushActivity = useCallback((actor: string, summary: string, status: string, tone: Tone) => {
    setRecentActivity((prev) => [
      {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        actor,
        summary,
        status,
        tone,
        time: 'Just now',
      },
      ...prev,
    ]);
  }, []);

  const recordHumanDecision = useCallback(
    (
      key: DecisionKey,
      newStatus: 'APPROVED' | 'REJECTED' | 'CHANGES REQUESTED' | 'AWAITING FURTHER INFORMATION',
      note: string,
      isResolved: boolean
    ) => {
      const timeStr = formatTodayTime();
      const target = decisions[key];
      const agentLabel = target.agent.includes('·')
        ? target.agent.split('·')[1].trim()
        : target.agent;

      const eventSummary =
        newStatus === 'CHANGES REQUESTED'
          ? `Returned to ${agentLabel} as revised-task request: "${note}"`
          : newStatus === 'AWAITING FURTHER INFORMATION'
            ? `Requested missing information: "${note}"`
            : `Human decision was recorded (${newStatus.toLowerCase()}).`;

      setDecisions((prev) => {
        const cur = prev[key];
        return {
          ...prev,
          [key]: {
            ...cur,
            status: newStatus,
            resolved: isResolved,
            decisionNote: note || cur.decisionNote,
            history: [
              ...cur.history,
              {
                actor: 'Elena Vance (Recruitment Manager)',
                event: eventSummary,
                time: timeStr,
                status: newStatus,
              },
            ],
          },
        };
      });

      const statusTone: Tone =
        newStatus === 'APPROVED' ? 'success' : newStatus === 'REJECTED' ? 'secondary' : 'warning';

      pushActivity('Elena Vance (Recruitment Manager)', `${target.heading}.`, newStatus, statusTone);

      logAuditEvent({
        actor: 'Elena Vance',
        actorType: 'human',
        role: 'Recruitment Manager',
        action: `${target.shortTitle}: ${newStatus}${note ? ` — "${note}"` : ''}`,
        prev: target.status,
        curr: newStatus,
        tone: statusTone,
        isException: false,
      });

      if (key === 'invitations' && newStatus === 'APPROVED') {
        setInterviewsScheduledCount(46);
        setAgents((prev) => ({
          ...prev,
          '02': {
            ...prev['02'],
            status: 'DISPATCHED',
            statusTone: 'success',
            stage: 'Completed — 18 invitations authorised & dispatched',
            progress: '18 / 18 dispatched',
            feed: [
              { time: 'Just now', text: 'Elena Vance approved 18 interview invitations.' },
              ...prev['02'].feed,
            ],
          },
        }));
      }

      setWorkflowStages((prev) =>
        prev.map((st) => {
          if (st.num === '05') {
            const nextOpen = Object.values({
              ...decisions,
              [key]: { ...decisions[key], resolved: isResolved },
            }).filter((d) => !d.resolved).length;
            return {
              ...st,
              status: nextOpen === 0 ? 'GATES CLEAR' : `0${nextOpen} GATES OPEN`,
              tone: nextOpen === 0 ? 'success' : 'secondary',
            };
          }
          if (st.num === '06' && key === 'invitations') {
            return {
              ...st,
              count: newStatus === 'APPROVED' ? '46' : st.count,
              status:
                newStatus === 'APPROVED'
                  ? '18 DISPATCHED'
                  : newStatus === 'REJECTED'
                    ? 'CANCELLED'
                    : st.status,
              tone: newStatus === 'APPROVED' ? 'success' : 'secondary',
            };
          }
          return st;
        })
      );
    },
    [decisions, logAuditEvent, pushActivity]
  );

  const controlAgent = useCallback(
    (agentId: '01' | '02' | '03', action: 'pause' | 'resume' | 'stop') => {
      const target = agents[agentId];
      let nextStatus = target.status;
      let nextTone: Tone = target.statusTone;
      let feedMsg = '';
      let bannerMsg = '';

      if (action === 'pause') {
        nextStatus = 'PAUSED BY HUMAN';
        nextTone = 'secondary';
        feedMsg = 'Paused by Elena Vance (Recruitment Manager).';
        bannerMsg = `${target.name} paused by Elena Vance. No further automated steps will execute.`;
      } else if (action === 'resume') {
        nextStatus = agentId === '02' ? 'AWAITING APPROVAL' : 'PROCESSING';
        nextTone = agentId === '02' ? 'secondary' : 'primary';
        feedMsg = 'Resumed within bounded permissions by Elena Vance.';
        bannerMsg = `${target.name} resumed within approved permission boundaries.`;
      } else {
        nextStatus = 'STOPPED';
        nextTone = 'secondary';
        feedMsg = 'Execution terminated by Elena Vance. State preserved in audit log.';
        bannerMsg = `${target.name} stopped. Partial progress preserved for audit.`;
      }

      setAgents((prev) => ({
        ...prev,
        [agentId]: {
          ...prev[agentId],
          status: nextStatus,
          statusTone: nextTone,
          feed: [{ time: 'Just now', text: feedMsg }, ...prev[agentId].feed],
        },
      }));

      pushActivity(target.name, feedMsg, nextStatus, nextTone);
      logAuditEvent({
        actor: 'Elena Vance',
        actorType: 'human',
        role: 'Recruitment Manager',
        action: `${action.toUpperCase()} command issued to ${target.name}`,
        prev: target.status,
        curr: nextStatus,
        tone: nextTone,
        isException: false,
      });

      return bannerMsg;
    },
    [agents, logAuditEvent, pushActivity]
  );

  const submitAgentIntervention = useCallback(
    (agentId: '01' | '02' | '03', rawNote: string) => {
      const note = rawNote.trim() || 'Manual review hold applied by Elena Vance.';
      const target = agents[agentId];

      setAgents((prev) => ({
        ...prev,
        [agentId]: {
          ...prev[agentId],
          status: 'INTERVENTION HOLD',
          statusTone: 'secondary',
          timeline: [
            {
              time: 'Just now',
              title: 'Human Intervention Recorded (Elena Vance)',
              meta: note,
              state: 'HOLD',
              tone: 'secondary',
            },
            ...prev[agentId].timeline,
          ],
          feed: [{ time: 'Just now', text: `Intervention: ${note}` }, ...prev[agentId].feed],
        },
      }));

      pushActivity('Elena Vance', `Intervention on ${target.name}: ${note}`, 'HOLD', 'secondary');
      logAuditEvent({
        actor: 'Elena Vance',
        actorType: 'human',
        role: 'Recruitment Manager',
        action: `Intervention Hold on ${target.name}: "${note}"`,
        prev: target.status,
        curr: 'INTERVENTION HOLD',
        tone: 'secondary',
        isException: false,
      });
    },
    [agents, logAuditEvent, pushActivity]
  );

  const addCandidateNote = useCallback(
    (candidateKey: '0412' | '0619' | '0194', text: string) => {
      const c = candidates[candidateKey];
      const timeStr = `${formatNowTime()} UTC`;
      setCandidates((prev) => ({
        ...prev,
        [candidateKey]: {
          ...prev[candidateKey],
          notes: [
            {
              author: 'Elena Vance',
              time: timeStr,
              text,
            },
            ...prev[candidateKey].notes,
          ],
        },
      }));

      pushActivity('Elena Vance', `Recorded Reviewer Note on ${c.id} (${c.name}).`, 'NOTE LOGGED', 'primary');
      logAuditEvent({
        actor: 'Elena Vance',
        actorType: 'human',
        role: 'Recruitment Manager',
        action: `Recorded Reviewer Note on ${c.id}`,
        prev: c.stage,
        curr: 'NOTE LOGGED',
        tone: 'primary',
        isException: false,
      });
    },
    [candidates, logAuditEvent, pushActivity]
  );

  const recoverAuditException = useCallback(
    (eventId: string, type: 'retry' | 'reverse' | 'escalate') => {
      const ev = auditEvents.find((e) => e.id === eventId) || auditEvents[0];
      let nextCurr = ev.curr;
      let nextTone: Tone = ev.tone;
      let feedback = '';

      if (type === 'retry') {
        nextCurr = 'RETRY QUEUED';
        nextTone = 'primary';
        feedback = `Retry queued for ${ev.action} by Elena Vance.`;
      } else if (type === 'reverse') {
        nextCurr = 'REVERSED';
        nextTone = 'success';
        feedback = `State reversed to clean pre-exception checkpoint for ${ev.action}.`;
      } else {
        nextCurr = 'ESCALATED TO HR';
        nextTone = 'secondary';
        feedback = `Escalated ${ev.excCode || ev.id} to HR Administrator with full audit context.`;
      }

      setAuditEvents((prev) =>
        prev.map((item) =>
          item.id === ev.id
            ? {
                ...item,
                prev: item.curr,
                curr: nextCurr,
                tone: nextTone,
              }
            : item
        )
      );

      pushActivity('Elena Vance', feedback, nextCurr, nextTone);
      return feedback;
    },
    [auditEvents, pushActivity]
  );

  const toggleStageHold = useCallback(
    (index: number) => {
      const st = workflowStages[index];
      const nextStatus = st.status === 'PAUSED (HOLD)' ? 'ACTIVE' : 'PAUSED (HOLD)';
      setWorkflowStages((prev) =>
        prev.map((item, idx) =>
          idx === index
            ? {
                ...item,
                status: nextStatus,
                tone: nextStatus === 'PAUSED (HOLD)' ? 'secondary' : 'primary',
              }
            : item
        )
      );
      logAuditEvent({
        actor: 'Elena Vance',
        actorType: 'human',
        role: 'Recruitment Manager',
        action: `Stage ${st.num} (${st.title}) transitioned to ${nextStatus}`,
        prev: st.status,
        curr: nextStatus,
        tone: nextStatus === 'PAUSED (HOLD)' ? 'secondary' : 'primary',
        isException: false,
      });
    },
    [logAuditEvent, workflowStages]
  );

  return (
    <TalentFlowContext.Provider
      value={{
        activeOrgId,
        setActiveOrgId,
        activeOrg,
        drawerOpen,
        activeDecisionKey,
        openDrawer,
        closeDrawer,
        selectDecision,
        decisions,
        openDecisionCount,
        resolvedDecisionCount,
        recordHumanDecision,
        agents,
        controlAgent,
        submitAgentIntervention,
        candidates,
        addCandidateNote,
        auditEvents,
        recoverAuditException,
        logAuditEvent,
        workflowStages,
        toggleStageHold,
        recentActivity,
        interviewsScheduledCount,
        helpOpen,
        setHelpOpen,
      }}
    >
      {children}
    </TalentFlowContext.Provider>
  );
}

export function useTalentFlow() {
  const ctx = useContext(TalentFlowContext);
  if (!ctx) {
    throw new Error('useTalentFlow must be used inside TalentFlowProvider');
  }
  return ctx;
}
