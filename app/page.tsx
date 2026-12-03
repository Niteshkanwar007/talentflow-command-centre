'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { useTalentFlow } from '@/lib/talentflow-context';
import { borderTextTone, textTone } from '@/components/tone-helpers';
import { DecisionKey } from '@/lib/talentflow-data';

export default function CommandCentrePage() {
  const {
    activeOrg,
    agents,
    controlAgent,
    decisions,
    openDecisionCount,
    openDrawer,
    recentActivity,
    interviewsScheduledCount,
  } = useTalentFlow();

  const agentList = [agents['01'], agents['02'], agents['03']];
  const decisionOrder: DecisionKey[] = ['candidates', 'invitations', 'exceptions'];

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
            CONCEPT 06 · SWISS PRECISION
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Recruitment Command Centre
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Your recruitment operations, people and AI agents in one workspace.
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
            ● ACTIVE
          </span>
        </div>
      </section>

      {/* KPI Section */}
      <section
        aria-label="Key Performance Indicators"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 border border-outline bg-surface-container divide-y sm:divide-y-0 sm:divide-x divide-outline"
      >
        <div className="p-lg flex flex-col justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            Applications Received
          </span>
          <span className="font-kpi text-kpi-value text-on-surface tabular-nums">2,480</span>
          <div className="flex items-center justify-between">
            <span className="font-body text-label-sm text-on-surface-variant">6 tracks</span>
            <span className="font-mono text-mono-sm text-success tabular-nums">+14.2%</span>
          </div>
        </div>

        <div className="p-lg flex flex-col justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            Under Review
          </span>
          <span className="font-kpi text-kpi-value text-on-surface tabular-nums">186</span>
          <div className="flex items-center justify-between">
            <span className="font-body text-label-sm text-on-surface-variant">Eligibility</span>
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">94% SLA</span>
          </div>
        </div>

        <div className="p-lg flex flex-col justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            Shortlisted
          </span>
          <span className="font-kpi text-kpi-value text-on-surface tabular-nums">64</span>
          <div className="flex items-center justify-between">
            <span className="font-body text-label-sm text-on-surface-variant">Manager ready</span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              2.6% rate
            </span>
          </div>
        </div>

        <div className="p-lg flex flex-col justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            Interviews Scheduled
          </span>
          <span className="font-kpi text-kpi-value text-on-surface tabular-nums">
            {interviewsScheduledCount}
          </span>
          <div className="flex items-center justify-between">
            <span className="font-body text-label-sm text-on-surface-variant">Next 7 days</span>
            <span
              className={`font-mono text-mono-sm tabular-nums ${
                decisions.invitations.resolved ? 'text-success' : 'text-warning'
              }`}
            >
              {decisions.invitations.resolved ? 'dispatched' : '18 pending'}
            </span>
          </div>
        </div>

        <div className="p-lg flex flex-col justify-between gap-sm">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            Offers Pending
          </span>
          <span className="font-kpi text-kpi-value text-on-surface tabular-nums">12</span>
          <div className="flex items-center justify-between">
            <span className="font-body text-label-sm text-on-surface-variant">Final sign-off</span>
            <span className="font-mono text-mono-sm text-secondary tabular-nums">3 due 48h</span>
          </div>
        </div>
      </section>

      {/* Recruitment Pipeline */}
      <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
        <div className="flex items-center justify-between border-b border-outline pb-sm">
          <h2 className="font-headline text-headline-md text-on-surface uppercase">
            Recruitment Pipeline
          </h2>
          <Link
            href="/workflow"
            className="font-mono text-mono-sm text-on-surface-variant hover:text-secondary uppercase"
          >
            {activeOrg.programme} →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-outline border border-outline">
          <Link href="/workflow?stage=0" className="p-md flex flex-col gap-xs hover:bg-surface">
            <span className="font-label text-label-sm text-on-surface-variant">
              Applications Received
            </span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              2,480
            </span>
            <div className="w-full h-1 bg-surface-container-high">
              <div className="h-full w-full bg-primary" />
            </div>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              100%
            </span>
          </Link>

          <Link href="/workflow?stage=1" className="p-md flex flex-col gap-xs hover:bg-surface">
            <span className="font-label text-label-sm text-on-surface-variant">
              Eligibility Review
            </span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              186
            </span>
            <div className="w-full h-1 bg-surface-container-high">
              <div className="h-full w-4/5 bg-primary" />
            </div>
            <span className="font-mono text-mono-sm text-on-surface">AI Screen</span>
          </Link>

          <Link href="/workflow?stage=2" className="p-md flex flex-col gap-xs hover:bg-surface">
            <span className="font-label text-label-sm text-on-surface-variant">
              Initial Screening
            </span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              186
            </span>
            <div className="w-full h-1 bg-surface-container-high">
              <div className="h-full w-3/5 bg-primary" />
            </div>
            <span className="font-mono text-mono-sm text-on-surface">Rubric</span>
          </Link>

          <Link href="/workflow?stage=4" className="p-md flex flex-col gap-xs hover:bg-surface">
            <span className="font-label text-label-sm text-on-surface-variant">Human Review</span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">64</span>
            <div className="w-full h-1 bg-surface-container-high">
              <div className="h-full w-2/5 bg-secondary" />
            </div>
            <span className="font-mono text-mono-sm text-secondary">Human Gate</span>
          </Link>

          <Link href="/workflow?stage=5" className="p-md flex flex-col gap-xs hover:bg-surface">
            <span className="font-label text-label-sm text-on-surface-variant">Interview</span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              {interviewsScheduledCount}
            </span>
            <div className="w-full h-1 bg-surface-container-high">
              <div className="h-full w-1/3 bg-primary" />
            </div>
            <span className="font-mono text-mono-sm text-on-surface-variant">Scheduled</span>
          </Link>

          <Link href="/workflow?stage=6" className="p-md flex flex-col gap-xs hover:bg-surface">
            <span className="font-label text-label-sm text-on-surface-variant">
              Final Decision
            </span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">12</span>
            <div className="w-full h-1 bg-surface-container-high">
              <div className="h-full w-1/4 bg-success" />
            </div>
            <span className="font-mono text-mono-sm text-success">Offers</span>
          </Link>
        </div>
      </section>

      {/* Main Operational Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
        {/* Left 7 Columns: AI Agent Operations */}
        <section className="xl:col-span-7 border border-outline bg-surface-container p-lg flex flex-col gap-md">
          <div className="flex items-center justify-between border-b border-outline pb-sm">
            <h2 className="font-headline text-headline-md text-on-surface uppercase">
              AI Agent Operations
            </h2>
            <span className="font-mono text-mono-sm text-on-surface-variant">
              BOUNDED PERMISSIONS
            </span>
          </div>

          <div className="flex flex-col divide-y divide-outline">
            {agentList.map((agent) => (
              <article key={agent.id} className="py-md first:pt-0 last:pb-0 flex flex-col gap-sm">
                <div className="flex items-start justify-between gap-md">
                  <div className="flex items-center gap-sm">
                    <span className={`font-mono text-mono-sm ${textTone(agent.statusTone)}`}>
                      {agent.id}
                    </span>
                    <div>
                      <h3 className="font-title text-title-md text-on-surface">{agent.name}</h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {agent.shortDesc}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-sm py-0.5 border font-mono text-mono-sm whitespace-nowrap ${borderTextTone(agent.statusTone)}`}
                  >
                    {agent.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm pt-xs">
                  <div>
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      {agent.activityLabel}
                    </span>
                    <span
                      className={`text-label-sm ${
                        agent.id === '02'
                          ? 'font-label text-secondary'
                          : 'font-body text-on-surface'
                      }`}
                    >
                      {agent.activityValue}
                    </span>
                  </div>

                  <div>
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      Permissions
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface">
                      {agent.permissionsSummary}
                    </span>
                  </div>

                  <div className="flex items-end sm:justify-end gap-sm">
                    {agent.id === '01' && (
                      <button
                        type="button"
                        onClick={() =>
                          controlAgent(
                            '01',
                            agent.status === 'PAUSED BY HUMAN' ? 'resume' : 'pause'
                          )
                        }
                        className="px-sm py-xs border border-outline text-label-sm text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface whitespace-nowrap"
                      >
                        {agent.status === 'PAUSED BY HUMAN' ? 'Resume' : 'Pause'}
                      </button>
                    )}

                    {agent.id === '02' ? (
                      <button
                        type="button"
                        onClick={() => openDrawer('invitations')}
                        className="px-md py-xs border border-primary font-label text-label-sm text-primary hover:bg-surface-container-high whitespace-nowrap"
                      >
                        View Details
                      </button>
                    ) : (
                      <Link
                        href={`/agents?agent=${agent.id}`}
                        className="px-md py-xs border border-primary font-label text-label-sm text-primary hover:bg-surface-container-high whitespace-nowrap"
                      >
                        View Details
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Right 5 Columns: Pending Human Decisions + Recent Activity */}
        <div className="xl:col-span-5 flex flex-col gap-lg">
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Pending Human Decisions
              </h2>
              <span className="font-mono text-mono-sm text-secondary tabular-nums">
                0{openDecisionCount} REQUIRED
              </span>
            </div>

            <div className="flex flex-col divide-y divide-outline">
              {decisionOrder.map((key) => {
                const item = decisions[key];
                const lastHuman = item.history[item.history.length - 1];
                const subtitle =
                  item.resolved || item.status === 'AWAITING FURTHER INFORMATION'
                    ? `${item.status} by Elena Vance · ${lastHuman.time}`
                    : item.cardSubDefault;

                return (
                  <div
                    key={key}
                    className="py-sm first:pt-0 last:pb-0 flex items-center justify-between gap-md"
                  >
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-on-surface">
                        {item.cardTitle}
                      </span>
                      <span className="font-body text-label-sm text-on-surface-variant">
                        {subtitle}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openDrawer(key)}
                      className={`shrink-0 px-md py-sm rounded-sm font-label text-label-sm whitespace-nowrap ${
                        item.cardButtonTone === 'secondary'
                          ? 'bg-secondary text-on-secondary hover:bg-secondary/90'
                          : 'bg-primary text-on-primary hover:bg-primary/90'
                      }`}
                    >
                      {item.cardButtonLabel}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Recent Activity
              </h2>
              <Link
                href="/audit"
                className="font-mono text-mono-sm text-on-surface-variant hover:text-secondary"
              >
                AUDIT LOG →
              </Link>
            </div>

            <div className="flex flex-col divide-y divide-outline">
              {recentActivity.slice(0, 6).map((act) => (
                <div
                  key={act.id}
                  className="py-sm first:pt-0 last:pb-0 flex items-center justify-between gap-sm"
                >
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-on-surface">{act.actor}</span>
                    <span className="font-body text-label-sm text-on-surface-variant">
                      {act.summary}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`block font-mono text-mono-sm ${textTone(act.tone)}`}>
                      {act.status}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {act.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
