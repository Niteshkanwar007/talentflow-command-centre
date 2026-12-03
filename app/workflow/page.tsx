'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { useTalentFlow } from '@/lib/talentflow-context';
import { borderTextTone, textTone } from '@/components/tone-helpers';

function ConnectedWorkflowContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { activeOrg, workflowStages, toggleStageHold, openDrawer } = useTalentFlow();

  const stageParam = Number(searchParams.get('stage'));
  const selectedIdx =
    searchParams.get('stage') !== null &&
    Number.isInteger(stageParam) &&
    stageParam >= 0 &&
    stageParam < workflowStages.length
      ? stageParam
      : 4;

  const cur = workflowStages[selectedIdx];

  const setSelectedIdx = (idx: number) => {
    router.replace(`/workflow?stage=${idx}`, { scroll: false });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.14 }}
      className="flex flex-col gap-xl"
    >
      {/* Page Header */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-lg pb-md border-b border-outline">
        <div className="flex flex-col gap-xs">
          <span className="self-start px-sm py-0.5 border border-outline bg-surface-container font-mono text-mono-sm text-secondary">
            SCREEN 07 · END-TO-END ORCHESTRATION
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Connected Recruitment Workflow
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Complete 8-stage architecture for {activeOrg.programme} showing automation boundaries,
            approval gates and exception paths.
          </p>
        </div>

        <div className="flex items-center gap-sm flex-wrap">
          <span className="px-sm py-xs border border-primary font-mono text-mono-sm text-primary whitespace-nowrap">
            AUTOMATED
          </span>
          <span className="px-sm py-xs border border-secondary font-mono text-mono-sm text-secondary whitespace-nowrap">
            HUMAN APPROVAL GATE
          </span>
          <span className="px-sm py-xs border border-success font-mono text-mono-sm text-success whitespace-nowrap">
            HUMAN DECISION ONLY
          </span>
        </div>
      </section>

      {/* 8-Stage Connected Matrix */}
      <section
        aria-label="8-Stage Recruitment Architecture"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border border-outline bg-surface-container divide-y sm:divide-y-0 sm:divide-x divide-outline"
      >
        {workflowStages.map((st, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={st.num}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`p-lg text-left flex flex-col gap-xs border-b focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors ${
                isSelected
                  ? 'bg-surface-container-high/50 border-b-2 border-b-secondary'
                  : 'bg-surface-container hover:bg-surface-container-high/40 border-b-outline'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  STAGE {st.num}
                </span>
                <span className={`font-mono text-mono-sm ${textTone(st.tone)}`}>{st.status}</span>
              </div>
              <span className="font-title text-title-md text-on-surface">{st.title}</span>
              <span className="font-kpi text-headline-md text-on-surface tabular-nums">
                {st.count}
              </span>
              <span className={`font-mono text-mono-sm ${textTone(st.tone)}`}>{st.mode}</span>
            </button>
          );
        })}
      </section>

      {/* Stage Detail & Dependencies */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
        <section className="xl:col-span-7 border border-outline bg-surface-container p-lg flex flex-col gap-md">
          <div className="flex items-center justify-between border-b border-outline pb-sm">
            <div className="flex items-center gap-sm">
              <span className="font-mono text-mono-sm text-secondary">STAGE {cur.num}</span>
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                {cur.title}
              </h2>
            </div>
            <span className={`px-sm py-0.5 border font-mono text-mono-sm ${borderTextTone(cur.tone)}`}>
              {cur.mode}
            </span>
          </div>

          <p className="font-body text-body-md text-on-surface-variant">{cur.desc}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
            <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Volume
              </span>
              <span className="font-kpi text-kpi-value text-on-surface tabular-nums">
                {cur.count}
              </span>
            </div>
            <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Owner / Agent
              </span>
              <span className="font-title text-title-md text-on-surface">{cur.owner}</span>
            </div>
            <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Stage Status
              </span>
              <span className={`font-mono text-mono-sm ${textTone(cur.tone)}`}>{cur.status}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-md flex-wrap pt-xs border-t border-outline">
            {cur.drawerKey ? (
              <button
                type="button"
                onClick={() => openDrawer(cur.drawerKey)}
                className="px-md py-sm rounded-sm bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90"
              >
                {cur.linkText}
              </button>
            ) : (
              <Link
                href={cur.href}
                className="px-md py-sm rounded-sm bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90"
              >
                {cur.linkText}
              </Link>
            )}

            <button
              type="button"
              onClick={() => toggleStageHold(selectedIdx)}
              className="px-md py-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high font-label text-label-sm text-on-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Toggle Stage Hold (Prototype)
            </button>
          </div>
        </section>

        <section className="xl:col-span-5 border border-outline bg-surface-container p-lg flex flex-col gap-md">
          <div className="flex items-center justify-between border-b border-outline pb-sm">
            <h2 className="font-headline text-title-md text-on-surface uppercase">
              Dependencies &amp; Exception Paths
            </h2>
            <span className="font-mono text-mono-sm text-on-surface-variant">ROUTING RULES</span>
          </div>
          <div className="flex flex-col gap-sm">
            {cur.deps.map((d, idx) => (
              <div
                key={idx}
                className="border border-outline bg-surface p-sm font-body text-body-md text-on-surface"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="border-t border-outline pt-sm flex items-center justify-between gap-sm">
            <span className="font-body text-label-sm text-on-surface-variant">
              Exceptions route automatically to Audit Trail &amp; Human Decisions.
            </span>
            <Link
              href="/audit"
              className="font-mono text-mono-sm text-secondary hover:underline whitespace-nowrap"
            >
              Exception Log →
            </Link>
          </div>
        </section>
      </div>
    </motion.div>
  );
}

export default function WorkflowPage() {
  return (
    <Suspense fallback={<div className="font-mono text-mono-sm text-on-surface-variant">Loading recruitment workflow...</div>}>
      <ConnectedWorkflowContent />
    </Suspense>
  );
}
