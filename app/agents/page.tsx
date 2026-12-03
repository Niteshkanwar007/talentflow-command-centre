'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Info } from 'lucide-react';
import { useTalentFlow } from '@/lib/talentflow-context';
import { borderTextTone } from '@/components/tone-helpers';

function AgentOperationsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { activeOrg, agents, controlAgent, submitAgentIntervention, openDrawer } = useTalentFlow();

  const param = searchParams.get('agent');
  const selectedId: '01' | '02' | '03' =
    param === '02' || param === '03' ? param : '01';

  const [customBanner, setCustomBanner] = useState<{
    agentId: string;
    text: string;
  } | null>(null);
  const [interveneOpen, setInterveneOpen] = useState(false);
  const [interveneNote, setInterveneNote] = useState('');

  const a = agents[selectedId];
  const bannerText =
    customBanner && customBanner.agentId === selectedId
      ? customBanner.text
      : `Inspecting ${a.code} — ${a.name}. All actions remain inside approved read/flag permissions.`;

  const handleSelectAgent = (id: '01' | '02' | '03') => {
    setInterveneOpen(false);
    setCustomBanner({
      agentId: id,
      text: `Inspecting ${agents[id].code} — ${agents[id].name}.`,
    });
    router.replace(`/agents?agent=${id}`, { scroll: false });
  };

  const handleControl = (action: 'pause' | 'resume' | 'stop') => {
    const msg = controlAgent(selectedId, action);
    setCustomBanner({ agentId: selectedId, text: msg });
  };

  const handleInterventionSubmit = () => {
    submitAgentIntervention(selectedId, interveneNote);
    setInterveneNote('');
    setInterveneOpen(false);
    setCustomBanner({
      agentId: selectedId,
      text: 'Intervention directive recorded and agent placed on hold.',
    });
  };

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
            SCREEN 03 · BOUNDED AUTONOMY
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">AI Agent Operations</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Live execution telemetry, permission boundaries, approval checkpoints and intervention
            controls.
          </p>
        </div>

        <div className="border border-outline bg-surface-container rounded-sm px-lg py-sm flex items-center gap-md self-start md:self-auto">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Active Programme
            </span>
            <span className="font-title text-title-md text-on-surface">{activeOrg.programme}</span>
          </div>
          <span className="inline-flex items-center gap-xs px-sm py-xs border border-success text-success font-mono text-mono-sm whitespace-nowrap">
            ● 3 AGENTS REGISTERED
          </span>
        </div>
      </section>

      {/* Agent Selector Bar */}
      <section
        aria-label="Registered AI Agents"
        className="grid grid-cols-1 md:grid-cols-3 border border-outline bg-surface-container divide-y md:divide-y-0 md:divide-x divide-outline"
      >
        {(['01', '02', '03'] as const).map((id) => {
          const item = agents[id];
          const active = id === selectedId;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectAgent(id)}
              className={`p-lg text-left border-b-2 flex flex-col gap-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors ${
                active
                  ? 'bg-surface-container-high border-secondary'
                  : 'bg-surface-container hover:bg-surface-container-high/50 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`font-mono text-mono-sm ${
                    id === '01'
                      ? 'text-on-surface-variant'
                      : id === '02'
                        ? 'text-secondary'
                        : 'text-success'
                  }`}
                >
                  {item.code}
                </span>
                <span
                  className={`px-sm py-0.5 border font-mono text-mono-sm ${borderTextTone(item.statusTone)}`}
                >
                  {item.status}
                </span>
              </div>
              <span className="font-title text-title-md text-on-surface">{item.name}</span>
              <span className="font-body text-label-sm text-on-surface-variant">
                {item.tabStage}
              </span>
            </button>
          );
        })}
      </section>

      {/* Status Banner / Live Feedback */}
      <div
        role="status"
        aria-live="polite"
        className="border border-outline bg-surface-container px-lg py-sm flex flex-col sm:flex-row sm:items-center justify-between gap-md"
      >
        <div className="flex items-center gap-sm">
          <Info className="w-[18px] h-[18px] text-primary shrink-0" />
          <span className="font-body text-body-md text-on-surface">{bannerText}</span>
        </div>
        <span className="font-mono text-mono-sm text-on-surface-variant whitespace-nowrap">
          ILLUSTRATIVE TELEMETRY
        </span>
      </div>

      {/* Main Operational Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
        {/* Left 8 Columns */}
        <div className="xl:col-span-8 flex flex-col gap-lg">
          {/* Agent Identity & Control Strip */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-start justify-between gap-md border-b border-outline pb-md">
              <div className="flex flex-col gap-xs">
                <div className="flex items-center gap-sm flex-wrap">
                  <span className="font-mono text-mono-sm text-secondary">{a.code}</span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">·</span>
                  <span className="font-mono text-mono-sm text-on-surface">{a.autonomy}</span>
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">{a.name}</h2>
                <p className="font-body text-body-md text-on-surface-variant">{a.objective}</p>
              </div>
              <span
                className={`shrink-0 px-sm py-0.5 border font-mono text-mono-sm whitespace-nowrap ${borderTextTone(a.statusTone)}`}
              >
                {a.status}
              </span>
            </div>

            {/* Current Execution Stage + Controls */}
            <div className="flex items-center justify-between gap-md flex-wrap">
              <div className="flex items-center gap-xl flex-wrap">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Current Execution Stage
                  </span>
                  <span className="font-title text-title-md text-on-surface">{a.stage}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Progress
                  </span>
                  <span className="font-mono text-title-md text-on-surface tabular-nums">
                    {a.progress}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-sm flex-wrap">
                <button
                  type="button"
                  onClick={() => handleControl('pause')}
                  className="px-md py-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high font-label text-label-sm text-on-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Pause
                </button>
                <button
                  type="button"
                  onClick={() => handleControl('resume')}
                  className="px-md py-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high font-label text-label-sm text-on-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Resume
                </button>
                <button
                  type="button"
                  onClick={() => setInterveneOpen(true)}
                  className="px-md py-sm rounded-sm border border-primary bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Intervene
                </button>
                <button
                  type="button"
                  onClick={() => handleControl('stop')}
                  className="px-md py-sm rounded-sm border border-secondary bg-secondary text-on-secondary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Stop
                </button>
              </div>
            </div>

            {interveneOpen && (
              <div className="border border-secondary bg-surface p-md flex flex-col gap-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-lg text-secondary">
                    Human Intervention Directive
                  </span>
                  <button
                    type="button"
                    onClick={() => setInterveneOpen(false)}
                    className="font-mono text-mono-sm text-on-surface-variant hover:text-on-surface"
                  >
                    Cancel
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={interveneNote}
                  onChange={(e) => setInterveneNote(e.target.value)}
                  placeholder="Specify instruction for the agent (e.g. hold UK degree equivalency flags for manual review)..."
                  className="w-full p-sm rounded-sm border border-outline bg-surface-container text-body-md text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
                <div className="flex items-center justify-end gap-sm">
                  <button
                    type="button"
                    onClick={handleInterventionSubmit}
                    className="px-md py-sm rounded-sm bg-primary text-on-primary font-label text-label-sm whitespace-nowrap"
                  >
                    Record Intervention &amp; Hold
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Task Execution Timeline */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Task Execution Timeline
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                CHRONOLOGICAL RUN LOG
              </span>
            </div>
            <div className="flex flex-col divide-y divide-outline">
              {a.timeline.map((item, idx) => (
                <div
                  key={idx}
                  className="py-sm first:pt-0 last:pb-0 flex items-start justify-between gap-md"
                >
                  <div className="flex items-start gap-md">
                    <span className="font-mono text-mono-sm text-on-surface-variant w-16 shrink-0 tabular-nums">
                      {item.time}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-on-surface">{item.title}</span>
                      <span className="font-body text-label-sm text-on-surface-variant">
                        {item.meta}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-sm py-0.5 border font-mono text-mono-sm ${borderTextTone(item.tone)}`}
                  >
                    {item.state}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Planned vs Completed Actions */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Planned vs Completed Actions
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                SCOPE ENFORCEMENT
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-sm text-success uppercase">
                  Completed Actions
                </span>
                <ul className="flex flex-col divide-y divide-outline border border-outline bg-surface">
                  {a.completed.map((c, idx) => (
                    <li key={idx} className="p-sm flex items-start gap-sm text-body-md text-on-surface">
                      <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Planned / Remaining Actions
                </span>
                <ul className="flex flex-col divide-y divide-outline border border-outline bg-surface">
                  {a.planned.map((p, idx) => (
                    <li
                      key={idx}
                      className="p-sm flex items-start gap-sm text-body-md text-on-surface-variant"
                    >
                      <Circle className="w-[18px] h-[18px] text-on-surface-variant shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Right 4 Columns */}
        <div className="xl:col-span-4 flex flex-col gap-lg">
          {/* Permission Boundaries */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Permission Boundaries
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">HARD LIMITS</span>
            </div>
            <div className="flex flex-col gap-sm">
              {a.permissions.map((perm, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-sm py-xs border-b border-outline last:border-b-0"
                >
                  <span className="font-body text-body-md text-on-surface">{perm.label}</span>
                  <span
                    className={`font-mono text-mono-sm ${
                      perm.allowed ? 'text-success' : 'text-secondary'
                    }`}
                  >
                    {perm.allowed ? 'ALLOWED' : 'BLOCKED'}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Tools, Systems & Records Accessed */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase whitespace-nowrap">
                Tools &amp; Records
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">READ / WRITE</span>
            </div>
            <div className="flex flex-col divide-y divide-outline">
              {a.tools.map((t, idx) => (
                <div
                  key={idx}
                  className="py-xs first:pt-0 last:pb-0 flex items-center justify-between gap-sm"
                >
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-surface">{t.name}</span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {t.count}
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-primary">{t.access}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Pending Approval Checkpoints */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Approval Checkpoints
              </h2>
              <span className="font-mono text-mono-sm text-secondary">{a.checkpointCount}</span>
            </div>
            <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
              <span className="font-label text-label-lg text-on-surface">{a.checkpointTitle}</span>
              <span className="font-body text-label-sm text-on-surface-variant">
                {a.checkpointDesc}
              </span>
            </div>
            <button
              type="button"
              onClick={() => openDrawer(selectedId === '02' ? 'invitations' : 'exceptions')}
              className="w-full text-center px-md py-sm rounded-sm bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90"
            >
              Open Pending Human Decisions
            </button>
          </section>

          {/* Warnings & Recovery */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Warnings &amp; Recovery
              </h2>
              <Link href="/audit" className="font-mono text-mono-sm text-secondary hover:underline">
                Audit Trail →
              </Link>
            </div>
            <div className="flex flex-col gap-sm">
              {a.warnings.map((w, idx) => (
                <div
                  key={idx}
                  className={`border bg-surface p-sm flex flex-col gap-xs ${
                    w.level === 'WARNING' ? 'border-warning' : 'border-outline'
                  }`}
                >
                  <span
                    className={`font-mono text-mono-sm ${
                      w.level === 'WARNING' ? 'text-warning' : 'text-on-surface-variant'
                    }`}
                  >
                    {w.level}
                  </span>
                  <span className="font-body text-label-sm text-on-surface">{w.text}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Live Activity Feed */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Live Activity Feed
              </h2>
              <span className="font-mono text-mono-sm text-success">● LIVE</span>
            </div>
            <div className="flex flex-col divide-y divide-outline">
              {a.feed.slice(0, 5).map((f, idx) => (
                <div
                  key={idx}
                  className="py-xs first:pt-0 last:pb-0 flex items-start justify-between gap-sm"
                >
                  <span className="font-body text-label-sm text-on-surface">{f.text}</span>
                  <span className="font-mono text-mono-sm text-on-surface-variant shrink-0 tabular-nums">
                    {f.time}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

export default function AgentsPage() {
  return (
    <Suspense fallback={<div className="font-mono text-mono-sm text-on-surface-variant">Loading agent telemetry...</div>}>
      <AgentOperationsContent />
    </Suspense>
  );
}
