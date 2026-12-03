'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { useTalentFlow } from '@/lib/talentflow-context';
import { textTone } from '@/components/tone-helpers';

export default function AuditTrailPage() {
  const { auditEvents, recoverAuditException, openDrawer } = useTalentFlow();

  const [filter, setFilter] = useState<'all' | 'human' | 'ai' | 'exception'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExcId, setSelectedExcId] = useState('LOG-904');
  const [recoveryStatus, setRecoveryStatus] = useState('');
  const [exportPreviewOpen, setExportPreviewOpen] = useState(false);

  const exceptionCount = useMemo(
    () => auditEvents.filter((ev) => ev.isException).length,
    [auditEvents]
  );

  const filteredRows = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return auditEvents.filter((ev) => {
      if (filter === 'human' && ev.actorType !== 'human') return false;
      if (filter === 'ai' && ev.actorType !== 'ai') return false;
      if (filter === 'exception' && !ev.isException) return false;
      if (q && !`${ev.id} ${ev.actor} ${ev.action} ${ev.curr}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [auditEvents, filter, searchTerm]);

  const selectedEvent =
    auditEvents.find((e) => e.id === selectedExcId) || auditEvents[0];

  const handleRecover = (type: 'retry' | 'reverse' | 'escalate') => {
    const msg = recoverAuditException(selectedEvent.id, type);
    setRecoveryStatus(msg);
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
            SCREEN 06 · IMMUTABLE GOVERNANCE LEDGER
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Audit Trail &amp; Exception Recovery
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Chronological human and AI activity with state transitions, exception diagnostics and
            controlled recovery actions.
          </p>
        </div>

        <div className="flex items-center gap-sm flex-wrap">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-md py-sm rounded-sm border font-label text-label-sm whitespace-nowrap ${
              filter === 'all'
                ? 'border-primary bg-primary text-on-primary'
                : 'border-outline bg-surface-container text-on-surface hover:bg-surface-container-high'
            }`}
          >
            All Events
          </button>
          <button
            type="button"
            onClick={() => setFilter('human')}
            className={`px-md py-sm rounded-sm border font-label text-label-sm whitespace-nowrap ${
              filter === 'human'
                ? 'border-primary bg-primary text-on-primary'
                : 'border-outline bg-surface-container text-on-surface hover:bg-surface-container-high'
            }`}
          >
            Human Decisions
          </button>
          <button
            type="button"
            onClick={() => setFilter('ai')}
            className={`px-md py-sm rounded-sm border font-label text-label-sm whitespace-nowrap ${
              filter === 'ai'
                ? 'border-primary bg-primary text-on-primary'
                : 'border-outline bg-surface-container text-on-surface hover:bg-surface-container-high'
            }`}
          >
            AI Actions
          </button>
          <button
            type="button"
            onClick={() => setFilter('exception')}
            className={`px-md py-sm rounded-sm border font-label text-label-sm whitespace-nowrap ${
              filter === 'exception'
                ? 'border-secondary bg-secondary text-on-secondary'
                : 'border-secondary bg-surface-container text-secondary hover:bg-surface-container-high'
            }`}
          >
            Exceptions ({exceptionCount})
          </button>
          <button
            type="button"
            onClick={() => setExportPreviewOpen((prev) => !prev)}
            className="px-md py-sm rounded-sm border border-outline bg-surface-container hover:bg-surface-container-high font-label text-label-sm text-on-surface whitespace-nowrap"
          >
            Audit Summary Preview
          </button>
        </div>
      </section>

      {/* Audit Summary Preview Panel */}
      {exportPreviewOpen && (
        <section className="border border-primary bg-surface-container p-lg flex flex-col gap-sm">
          <div className="flex items-center justify-between border-b border-outline pb-sm">
            <span className="font-headline text-title-md text-on-surface">
              Local Audit Summary Preview (Illustrative Prototype)
            </span>
            <button
              type="button"
              onClick={() => setExportPreviewOpen(false)}
              className="font-mono text-mono-sm text-on-surface-variant hover:text-on-surface"
            >
              Close
            </button>
          </div>
          <pre className="font-mono text-mono-sm text-on-surface bg-surface border border-outline p-md overflow-x-auto">
            {auditEvents
              .map((e) => `${e.time} | ${e.id} | ${e.actor} | ${e.action} | ${e.prev} -> ${e.curr}`)
              .join('\n')}
          </pre>
        </section>
      )}

      {/* Status Feedback */}
      {recoveryStatus && (
        <div
          role="status"
          aria-live="polite"
          className="border border-outline bg-surface-container px-lg py-sm font-body text-body-md text-on-surface"
        >
          {recoveryStatus}
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
        {/* Left 8 Columns: Chronological Audit Ledger */}
        <section className="xl:col-span-8 border border-outline bg-surface-container p-lg flex flex-col gap-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm border-b border-outline pb-sm">
            <div className="flex items-center gap-md">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Chronological Activity Ledger
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {filteredRows.length} RECORDS
              </span>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-[15px] h-[15px] text-on-surface-variant absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by actor, record ID..."
                className="w-full pl-8 pr-3 py-1 rounded-sm bg-surface border border-outline text-label-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline font-label text-label-sm text-on-surface-variant uppercase">
                  <th className="py-sm pr-md">Timestamp</th>
                  <th className="py-sm pr-md">Actor &amp; Role</th>
                  <th className="py-sm pr-md">Action &amp; Target</th>
                  <th className="py-sm pr-md">State Transition</th>
                  <th className="py-sm text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {filteredRows.length > 0 ? (
                  filteredRows.map((ev) => (
                    <tr key={ev.id} className="hover:bg-surface-container-high/40">
                      <td className="py-sm pr-md font-mono text-mono-sm text-on-surface-variant whitespace-nowrap tabular-nums">
                        {ev.time}
                      </td>
                      <td className="py-sm pr-md">
                        <span className="font-label text-label-sm text-on-surface block">
                          {ev.actor}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant">
                          {ev.role}
                        </span>
                      </td>
                      <td className="py-sm pr-md font-body text-body-md text-on-surface">
                        {ev.action}
                      </td>
                      <td className="py-sm pr-md whitespace-nowrap">
                        <span className="font-mono text-mono-sm text-on-surface-variant">
                          {ev.prev}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant"> → </span>
                        <span className={`font-mono text-mono-sm ${textTone(ev.tone)}`}>
                          {ev.curr}
                        </span>
                      </td>
                      <td className="py-sm text-right">
                        {ev.isException ? (
                          <button
                            type="button"
                            onClick={() => setSelectedExcId(ev.id)}
                            className={`px-sm py-0.5 border border-secondary font-mono text-mono-sm transition-colors ${
                              selectedExcId === ev.id
                                ? 'bg-secondary text-on-secondary'
                                : 'text-secondary hover:bg-secondary hover:text-on-secondary'
                            }`}
                          >
                            Diagnose
                          </button>
                        ) : (
                          <span className="font-mono text-mono-sm text-on-surface-variant">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-lg text-center font-body text-body-md text-on-surface-variant"
                    >
                      No audit records match the current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right 4 Columns */}
        <div className="xl:col-span-4 flex flex-col gap-lg">
          {/* Exception Recovery */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Exception Recovery
              </h2>
              <span className="px-sm py-0.5 border border-secondary font-mono text-mono-sm text-secondary">
                {selectedEvent.excCode || selectedEvent.id}
              </span>
            </div>

            <div className="flex flex-col gap-sm">
              <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
                <span className="font-mono text-mono-sm text-secondary">
                  {selectedEvent.classification || 'AUDIT EVENT'}
                </span>
                <span className="font-label text-label-lg text-on-surface">
                  {selectedEvent.action}
                </span>
                {selectedEvent.explanation && (
                  <span className="font-body text-label-sm text-on-surface-variant">
                    {selectedEvent.explanation}
                  </span>
                )}
              </div>
              {selectedEvent.recommendation && (
                <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-on-surface uppercase">
                    Recommended Recovery
                  </span>
                  <span className="font-body text-label-sm text-on-surface">
                    {selectedEvent.recommendation}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-sm flex-wrap pt-xs">
              <button
                type="button"
                onClick={() => handleRecover('retry')}
                className="px-md py-sm rounded-sm bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90"
              >
                Retry
              </button>
              <button
                type="button"
                onClick={() => handleRecover('reverse')}
                className="px-md py-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high font-label text-label-sm text-on-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Reverse
              </button>
              <button
                type="button"
                onClick={() => handleRecover('escalate')}
                className="px-md py-sm rounded-sm border border-secondary bg-secondary text-on-secondary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-secondary/90"
              >
                Escalate
              </button>
            </div>
          </section>

          {/* Permission Log */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase whitespace-nowrap">
                Permission Log
              </h2>
              <button
                type="button"
                onClick={() => openDrawer('exceptions')}
                className="font-mono text-mono-sm text-secondary hover:underline"
              >
                Approvals →
              </button>
            </div>

            <div className="flex flex-col divide-y divide-outline">
              <div className="py-xs first:pt-0 flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface">
                    Agent 02 · Hold Gate Enforced
                  </span>
                  <span className="font-body text-label-sm text-on-surface-variant">
                    18 drafts blocked from SMTP
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-success">ENFORCED</span>
              </div>

              <div className="py-xs flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface">
                    Elena Vance · Shortlist Sign-Off
                  </span>
                  <span className="font-body text-label-sm text-on-surface-variant">
                    Batch #SP27-SL-04 approved
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-primary">ATTRIBUTED</span>
              </div>

              <div className="py-xs last:pb-0 flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface">
                    Agent 01 · Read/Flag Scope
                  </span>
                  <span className="font-body text-label-sm text-on-surface-variant">
                    Auto-rejection disabled
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-success">ACTIVE</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
