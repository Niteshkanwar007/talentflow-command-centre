'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useTalentFlow } from '@/lib/talentflow-context';
import { WORKFLOW_PLAN_PRESETS, WorkflowPlanPreset } from '@/lib/talentflow-data';

export default function WorkflowPlanningPage() {
  const { activeOrg, logAuditEvent } = useTalentFlow();

  const [presetKey, setPresetKey] = useState<'scheduling' | 'screening'>('scheduling');
  const [plan, setPlan] = useState<WorkflowPlanPreset>(WORKFLOW_PLAN_PRESETS.scheduling);
  const [objectiveInput, setObjectiveInput] = useState(
    WORKFLOW_PLAN_PRESETS.scheduling.objective
  );
  const [planDecision, setPlanDecision] = useState<'draft' | 'approved' | 'edit' | 'rejected'>(
    'draft'
  );
  const objectiveRef = useRef<HTMLTextAreaElement | null>(null);

  const loadPreset = (key: 'scheduling' | 'screening') => {
    const next = WORKFLOW_PLAN_PRESETS[key];
    setPresetKey(key);
    setPlan(next);
    setObjectiveInput(next.objective);
    setPlanDecision('draft');
  };

  const regeneratePlan = () => {
    const trimmed = objectiveInput.trim();
    if (!trimmed) return;
    const isScreeningIntent = /eligib|degree|transcript|screen|verify/i.test(trimmed);
    const base = isScreeningIntent
      ? WORKFLOW_PLAN_PRESETS.screening
      : WORKFLOW_PLAN_PRESETS.scheduling;

    setPlan({
      ...base,
      objective: trimmed,
      interpretation: `Custom objective parsed: "${trimmed}" — All external actions remain gated behind Pending Human Decisions.`,
    });
    setPlanDecision('draft');
  };

  const decidePlan = (state: 'approved' | 'edit' | 'rejected') => {
    setPlanDecision(state);
    if (state === 'edit') {
      objectiveRef.current?.focus();
    } else if (state === 'approved') {
      logAuditEvent({
        actor: 'Elena Vance',
        actorType: 'human',
        role: 'Recruitment Manager',
        action: `Authorised Workflow Plan (${plan.label})`,
        prev: 'DRAFT PLAN',
        curr: 'AUTHORISED',
        tone: 'success',
        isException: false,
      });
    } else if (state === 'rejected') {
      logAuditEvent({
        actor: 'Elena Vance',
        actorType: 'human',
        role: 'Recruitment Manager',
        action: `Rejected Workflow Plan (${plan.label})`,
        prev: 'DRAFT PLAN',
        curr: 'REJECTED',
        tone: 'secondary',
        isException: false,
      });
    }
  };

  const statusMeta = {
    draft: {
      label: 'Awaiting Manager Authorisation',
      badge: 'DRAFT PLAN',
      badgeCls: 'border-secondary text-secondary',
      feedback: 'Review steps and permission boundaries above before authorising execution.',
    },
    approved: {
      label: 'Authorised by Elena Vance (Prototype)',
      badge: 'AUTHORISED',
      badgeCls: 'border-success text-success',
      feedback:
        'Plan authorised and queued for Agent Operations. External dispatch remains gated until human sign-off.',
    },
    edit: {
      label: 'Plan Unlocked for Editing',
      badge: 'EDITING',
      badgeCls: 'border-primary text-primary',
      feedback:
        'Modify the objective above and click Update Plan Preview to revise execution steps.',
    },
    rejected: {
      label: 'Rejected by Elena Vance',
      badge: 'REJECTED',
      badgeCls: 'border-secondary text-secondary',
      feedback: 'Plan rejected. No agent tasks were scheduled or executed.',
    },
  }[planDecision];

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.14 }}
      className="flex flex-col gap-xl"
    >
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-lg pb-md border-b border-outline">
        <div className="flex flex-col gap-xs">
          <span className="self-start px-sm py-0.5 border border-outline bg-surface-container font-mono text-mono-sm text-secondary">
            SCREEN 05 · PRE-EXECUTION AUTHORISATION
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Agent Workflow Planning
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-balance">
            Translate a natural-language recruitment objective into a bounded, inspectable
            execution plan before any agent runs.
          </p>
        </div>

        <div className="border border-outline bg-surface-container rounded-sm px-lg py-sm flex items-center gap-md self-start md:self-auto">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Plan Status
            </span>
            <span className="font-title text-title-md text-on-surface">{statusMeta.label}</span>
          </div>
          <span
            className={`inline-flex items-center gap-xs px-sm py-xs border font-mono text-mono-sm whitespace-nowrap ${statusMeta.badgeCls}`}
          >
            {statusMeta.badge}
          </span>
        </div>
      </section>

      {/* Natural-Language Objective Input */}
      <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
        <div className="flex items-center justify-between border-b border-outline pb-sm">
          <h2 className="font-headline text-headline-md text-on-surface uppercase">
            Natural-Language Objective
          </h2>
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            {activeOrg.programme}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-md items-stretch sm:items-start">
          <textarea
            ref={objectiveRef}
            rows={2}
            value={objectiveInput}
            onChange={(e) => setObjectiveInput(e.target.value)}
            className="flex-1 p-sm rounded-sm border border-outline bg-surface text-body-md text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          <button
            type="button"
            onClick={regeneratePlan}
            className="shrink-0 px-lg py-sm rounded-sm border border-primary bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90"
          >
            Update Plan Preview
          </button>
        </div>

        <div className="flex items-center gap-sm flex-wrap">
          <span className="font-label text-label-sm text-on-surface-variant">Presets:</span>
          <button
            type="button"
            onClick={() => loadPreset('scheduling')}
            className={`px-sm py-xs border font-mono text-mono-sm transition-colors ${
              presetKey === 'scheduling'
                ? 'border-primary bg-surface-container-high text-on-surface'
                : 'border-outline bg-surface hover:bg-surface-container-high text-on-surface'
            }`}
          >
            Interview Scheduling Batch
          </button>
          <button
            type="button"
            onClick={() => loadPreset('screening')}
            className={`px-sm py-xs border font-mono text-mono-sm transition-colors ${
              presetKey === 'screening'
                ? 'border-primary bg-surface-container-high text-on-surface'
                : 'border-outline bg-surface hover:bg-surface-container-high text-on-surface'
            }`}
          >
            Eligibility Re-Verification
          </button>
        </div>
      </section>

      {/* Plan Breakdown Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
        {/* Left 7 Columns */}
        <div className="xl:col-span-7 flex flex-col gap-lg">
          {/* Agent Interpretation */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-sm">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Agent Interpretation
              </h2>
              <span className="font-mono text-mono-sm text-primary">STRUCTURED INTENT</span>
            </div>
            <p className="font-body text-body-md text-on-surface">{plan.interpretation}</p>
          </section>

          {/* Proposed Execution Steps */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Proposed Execution Steps
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                SEQUENTIAL PLAN
              </span>
            </div>
            <div className="flex flex-col divide-y divide-outline">
              {plan.steps.map((s) => (
                <div
                  key={s.num}
                  className="py-sm first:pt-0 last:pb-0 flex items-start justify-between gap-md"
                >
                  <div className="flex items-start gap-md">
                    <span className="font-mono text-mono-sm text-secondary tabular-nums">
                      {s.num}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-on-surface">{s.title}</span>
                      <span className="font-body text-label-sm text-on-surface-variant">
                        {s.detail}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-sm py-0.5 border font-mono text-mono-sm whitespace-nowrap ${
                      s.gate === 'HUMAN GATE'
                        ? 'border-secondary text-secondary'
                        : 'border-outline text-on-surface-variant'
                    }`}
                  >
                    {s.gate}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Expected Outputs */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Expected Outputs
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">DELIVERABLES</span>
            </div>
            <ul className="flex flex-col gap-xs font-body text-body-md text-on-surface">
              {plan.outputs.map((o, idx) => (
                <li key={idx} className="flex items-start gap-sm">
                  <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right 5 Columns */}
        <div className="xl:col-span-5 flex flex-col gap-lg">
          {/* Scope & Dependencies */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Scope &amp; Dependencies
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">ESTIMATED</span>
            </div>
            <div className="grid grid-cols-2 gap-sm">
              {plan.scope.map((sc, idx) => (
                <div key={idx} className="border border-outline bg-surface p-sm flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    {sc.label}
                  </span>
                  <span className="font-title text-title-md text-on-surface">{sc.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Tools & Permissions Required */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Tools &amp; Permissions Required
              </h2>
              <span className="font-mono text-mono-sm text-secondary">LEAST PRIVILEGE</span>
            </div>
            <div className="flex flex-col divide-y divide-outline">
              {plan.permissions.map((pm, idx) => (
                <div
                  key={idx}
                  className="py-xs first:pt-0 last:pb-0 flex items-center justify-between gap-sm"
                >
                  <span className="font-body text-body-md text-on-surface">{pm.tool}</span>
                  <span
                    className={`font-mono text-mono-sm ${
                      pm.risk === 'GATED' ? 'text-secondary' : 'text-primary'
                    }`}
                  >
                    {pm.scope}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Risks & Approval Gates */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Risks &amp; Approval Gates
              </h2>
              <span className="font-mono text-mono-sm text-secondary">MANDATORY</span>
            </div>
            <div className="flex flex-col gap-sm">
              {plan.risks.map((r, idx) => (
                <div key={idx} className="border border-outline bg-surface p-sm flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-secondary">{r.title}</span>
                  <span className="font-body text-label-sm text-on-surface">{r.detail}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Plan Authorisation Controls */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Plan Authorisation
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">ELENA VANCE</span>
            </div>
            <div
              role="status"
              aria-live="polite"
              className="font-body text-label-sm text-on-surface-variant"
            >
              {statusMeta.feedback}
            </div>
            <div className="flex items-center gap-sm flex-wrap">
              <button
                type="button"
                onClick={() => decidePlan('approved')}
                className="flex-1 px-md py-sm rounded-sm bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90"
              >
                Approve Plan
              </button>
              <button
                type="button"
                onClick={() => decidePlan('edit')}
                className="px-md py-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high font-label text-label-sm text-on-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Edit Plan
              </button>
              <button
                type="button"
                onClick={() => decidePlan('rejected')}
                className="px-md py-sm rounded-sm border border-secondary bg-secondary text-on-secondary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-secondary/90"
              >
                Reject Plan
              </button>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
