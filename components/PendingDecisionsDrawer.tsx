'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useTalentFlow } from '@/lib/talentflow-context';
import { DecisionKey } from '@/lib/talentflow-data';
import { borderTextTone } from '@/components/tone-helpers';

export default function PendingDecisionsDrawer() {
  const {
    drawerOpen,
    closeDrawer,
    activeDecisionKey,
    selectDecision,
    decisions,
    openDecisionCount,
    resolvedDecisionCount,
    recordHumanDecision,
  } = useTalentFlow();

  const [pendingConfirmType, setPendingConfirmType] = useState<'approve' | 'reject' | null>(null);
  const [confirmChecked, setConfirmChecked] = useState(false);
  const [confirmError, setConfirmError] = useState(false);

  const [pendingReasonType, setPendingReasonType] = useState<'changes' | 'info' | null>(null);
  const [reasonText, setReasonText] = useState('');
  const [reasonError, setReasonError] = useState(false);

  const [syncing, setSyncing] = useState(false);
  const [srMessage, setSrMessage] = useState('');

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const confirmCheckboxRef = useRef<HTMLInputElement | null>(null);
  const reasonTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const d = decisions[activeDecisionKey];

  // Reset transient forms on selection change or drawer close
  const resetTransientForms = () => {
    setPendingConfirmType(null);
    setConfirmChecked(false);
    setConfirmError(false);
    setPendingReasonType(null);
    setReasonText('');
    setReasonError(false);
  };

  useEffect(() => {
    if (drawerOpen) {
      const t = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);
      return () => clearTimeout(t);
    }
  }, [drawerOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && drawerOpen) {
        resetTransientForms();
        closeDrawer();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, closeDrawer]);

  const handleCloseDrawer = () => {
    resetTransientForms();
    closeDrawer();
  };

  const handleSelectDecision = (key: DecisionKey) => {
    resetTransientForms();
    setSyncing(true);
    selectDecision(key);
    setTimeout(() => setSyncing(false), 140);
  };

  const startConfirmation = (type: 'approve' | 'reject') => {
    if (d.resolved || d.status === 'AWAITING FURTHER INFORMATION') return;
    setPendingReasonType(null);
    setPendingConfirmType(type);
    setConfirmChecked(false);
    setConfirmError(false);
    setTimeout(() => confirmCheckboxRef.current?.focus(), 20);
  };

  const executeConfirmedAction = () => {
    if (!pendingConfirmType) return;
    if (!confirmChecked) {
      setConfirmError(true);
      return;
    }
    const newStatus = pendingConfirmType === 'approve' ? 'APPROVED' : 'REJECTED';
    setSyncing(true);
    recordHumanDecision(activeDecisionKey, newStatus, '', true);
    setSrMessage(`Decision updated for ${d.shortTitle}: ${newStatus} by Elena Vance.`);
    setPendingConfirmType(null);
    setConfirmChecked(false);
    setTimeout(() => setSyncing(false), 140);
  };

  const openReasonBox = (kind: 'changes' | 'info') => {
    if (d.resolved) return;
    if (kind === 'info' && d.status === 'AWAITING FURTHER INFORMATION') return;
    setPendingConfirmType(null);
    setPendingReasonType(kind);
    setReasonText('');
    setReasonError(false);
    setTimeout(() => reasonTextareaRef.current?.focus(), 20);
  };

  const submitReasonAction = () => {
    if (!pendingReasonType) return;
    const trimmed = reasonText.trim();
    if (trimmed.length < 10) {
      setReasonError(true);
      reasonTextareaRef.current?.focus();
      return;
    }
    setSyncing(true);
    if (pendingReasonType === 'changes') {
      recordHumanDecision(activeDecisionKey, 'CHANGES REQUESTED', trimmed, true);
      setSrMessage(`Decision updated for ${d.shortTitle}: CHANGES REQUESTED by Elena Vance.`);
    } else {
      recordHumanDecision(activeDecisionKey, 'AWAITING FURTHER INFORMATION', trimmed, false);
      setSrMessage(
        `Decision updated for ${d.shortTitle}: AWAITING FURTHER INFORMATION by Elena Vance.`
      );
    }
    setPendingReasonType(null);
    setReasonText('');
    setTimeout(() => setSyncing(false), 140);
  };

  const openList = Object.values(decisions).filter((item) => !item.resolved);
  const resolvedList = Object.values(decisions).filter((item) => item.resolved);

  const getQueueBadgeCls = (status: string) => {
    if (status === 'APPROVED') return 'border-success text-success';
    if (status === 'REJECTED' || status === 'AWAITING APPROVAL')
      return 'border-secondary text-secondary';
    if (
      status === 'CHANGES REQUESTED' ||
      status === 'AWAITING FURTHER INFORMATION' ||
      status === 'URGENT · 48H'
    ) {
      return 'border-warning text-warning';
    }
    return 'border-outline text-on-surface-variant';
  };

  const formatShortBadge = (status: string) => {
    if (status === 'AWAITING APPROVAL') return 'AWAITING';
    if (status === 'AWAITING FURTHER INFORMATION') return 'INFO REQ';
    return status;
  };

  const controlsLockedAll = d.resolved;
  const awaitingInfoLock = !d.resolved && d.status === 'AWAITING FURTHER INFORMATION';

  const bannerToneCls =
    d.status === 'APPROVED'
      ? 'border-success text-success'
      : d.status === 'REJECTED'
        ? 'border-secondary text-secondary'
        : 'border-warning text-warning';

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={handleCloseDrawer}
            aria-hidden="true"
            className="flex-1 bg-primary/20 backdrop-blur-[1px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            aria-describedby="drawer-subtitle"
            className="w-[820px] max-w-full h-full overflow-y-auto bg-surface-container border-l-2 border-primary shadow-[-16px_0_40px_rgba(17,24,39,0.14)] flex flex-col justify-between"
          >
            {/* Live Region for Screen Readers */}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {srMessage}
            </div>

            {/* Drawer Header */}
            <div className="px-2xl py-lg border-b border-outline bg-surface flex items-start justify-between gap-md shrink-0">
              <div className="flex flex-col gap-xs">
                <div className="flex items-center gap-sm flex-wrap">
                  <span className="px-sm py-0.5 border border-secondary font-mono text-mono-sm text-secondary">
                    {openDecisionCount > 0
                      ? `${openDecisionCount} OPEN DECISION${openDecisionCount === 1 ? '' : 'S'} · REVIEW REQUIRED`
                      : '0 OPEN DECISIONS · QUEUE CLEAR'}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">
                    SUMMER INTERNSHIP PROGRAMME 2027
                  </span>
                </div>
                <h2 id="drawer-title" className="font-headline text-headline-lg text-on-surface">
                  Pending Human Decisions
                </h2>
                <p id="drawer-subtitle" className="font-body text-body-md text-on-surface-variant">
                  Actions prepared by AI agents requiring authorised human review.
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close Pending Human Decisions drawer"
                className="p-sm border border-outline bg-surface-container hover:bg-surface-container-high text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-outline">
              {/* Left: Queue Management (Open vs Resolved) */}
              <div className="md:col-span-4 bg-surface flex flex-col justify-between divide-y divide-outline">
                <div className="flex flex-col divide-y divide-outline">
                  <div className="px-lg py-md flex items-center justify-between bg-surface-container-high/40">
                    <span className="font-label text-label-sm text-on-surface uppercase">
                      Open Decisions
                    </span>
                    <span className="font-mono text-mono-sm text-secondary tabular-nums">
                      {openDecisionCount} OPEN
                    </span>
                  </div>

                  {openList.length > 0 ? (
                    <div className="flex flex-col divide-y divide-outline">
                      {openList.map((item) => {
                        const isActive = item.key === activeDecisionKey;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => handleSelectDecision(item.key)}
                            aria-label={`Inspect ${item.tag}: ${item.shortTitle}, status ${item.status}`}
                            className={`text-left p-lg flex flex-col gap-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary border-l-2 transition-colors ${
                              isActive
                                ? 'bg-surface-container border-secondary'
                                : 'hover:bg-surface-container-high/50 border-transparent'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-xs w-full">
                              <span className="font-mono text-mono-sm text-on-surface-variant">
                                {item.tag}
                              </span>
                              <span
                                className={`px-xs py-0.5 border font-mono text-mono-sm ${getQueueBadgeCls(item.status)}`}
                              >
                                {formatShortBadge(item.status)}
                              </span>
                            </div>
                            <span className="font-title text-title-md text-on-surface">
                              {item.shortTitle}
                            </span>
                            <span className="font-body text-label-sm text-on-surface-variant">
                              {item.why.replace('Verified rule: ', '')}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-lg flex flex-col gap-xs bg-surface">
                      <span className="font-label text-label-sm text-success">
                        ALL OPEN ITEMS RESOLVED
                      </span>
                      <span className="font-body text-label-sm text-on-surface-variant">
                        Select a resolved item below to inspect its recorded outcome.
                      </span>
                    </div>
                  )}
                </div>

                {/* Resolved Decisions Section */}
                <div className="flex flex-col divide-y divide-outline">
                  <div className="px-lg py-md flex items-center justify-between bg-surface-container-high/40">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Resolved Decisions
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {resolvedDecisionCount} RESOLVED
                    </span>
                  </div>
                  <div className="flex flex-col divide-y divide-outline">
                    {resolvedList.length === 0 ? (
                      <div className="px-lg py-md font-body text-label-sm text-on-surface-variant">
                        No decisions resolved in this session yet.
                      </div>
                    ) : (
                      resolvedList.map((item) => {
                        const isActive = item.key === activeDecisionKey;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => handleSelectDecision(item.key)}
                            aria-label={`Inspect ${item.tag}: ${item.shortTitle}, status ${item.status}`}
                            className={`text-left p-lg flex flex-col gap-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary border-l-2 transition-colors ${
                              isActive
                                ? 'bg-surface-container border-secondary'
                                : 'hover:bg-surface-container-high/50 border-transparent'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-xs w-full">
                              <span className="font-mono text-mono-sm text-on-surface-variant">
                                {item.tag}
                              </span>
                              <span
                                className={`px-xs py-0.5 border font-mono text-mono-sm ${getQueueBadgeCls(item.status)}`}
                              >
                                {formatShortBadge(item.status)}
                              </span>
                            </div>
                            <span className="font-title text-title-md text-on-surface">
                              {item.shortTitle}
                            </span>
                            <span className="font-body text-label-sm text-on-surface-variant">
                              Outcome recorded · Inspect audit log
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              {/* Right: Selected Decision Detail */}
              <div className="md:col-span-8 p-xl flex flex-col gap-lg bg-surface-container">
                {syncing && (
                  <div className="border border-outline bg-surface px-md py-sm flex items-center justify-between">
                    <span className="font-mono text-mono-sm text-on-surface">
                      SYNCHRONISING DECISION RECORD...
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">AUDIT SYNC</span>
                  </div>
                )}

                {(d.resolved || d.status === 'AWAITING FURTHER INFORMATION') && (
                  <div
                    className={`border p-md flex items-center justify-between gap-md bg-surface ${bannerToneCls}`}
                  >
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-lg">
                        {d.resolved
                          ? `Decision Finalised (${d.status}) — Controls Locked`
                          : 'Awaiting Further Information (Not Approved or Rejected)'}
                      </span>
                      <span className="font-mono text-mono-sm">
                        Recorded by Elena Vance · Recruitment Manager
                      </span>
                      {d.decisionNote && (
                        <span className="font-body text-label-sm text-on-surface">
                          Recorded note: {d.decisionNote}
                        </span>
                      )}
                    </div>
                    <span
                      className={`shrink-0 px-sm py-0.5 border font-mono text-mono-sm ${bannerToneCls}`}
                    >
                      {d.status}
                    </span>
                  </div>
                )}

                {/* Agent Proposal & Rationale */}
                <section className="flex flex-col gap-sm pb-md border-b border-outline">
                  <div className="flex items-center justify-between gap-sm flex-wrap">
                    <span className="font-mono text-mono-sm text-secondary">{d.tag}</span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      {d.agent}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface">{d.heading}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-xs">
                    <div className="border border-outline bg-surface p-md flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-on-surface-variant uppercase">
                        What the AI Agent Proposes
                      </span>
                      <p className="font-body text-body-md text-on-surface">{d.proposal}</p>
                    </div>
                    <div className="border border-outline bg-surface p-md flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-on-surface-variant uppercase">
                        Why Prepared
                      </span>
                      <p className="font-body text-body-md text-on-surface">{d.why}</p>
                    </div>
                  </div>
                </section>

                {/* Supporting Evidence & Sample Data Distinction */}
                <section className="flex flex-col gap-sm pb-md border-b border-outline">
                  <div className="flex items-center justify-between gap-sm flex-wrap">
                    <span className="font-label text-label-sm text-on-surface uppercase">
                      Supporting Evidence &amp; Epistemic Status
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      ILLUSTRATIVE SAMPLE DATA · ADVISORY ONLY
                    </span>
                  </div>
                  <div className="flex flex-col divide-y divide-outline border border-outline bg-surface">
                    {d.evidence.map((e, i) => (
                      <div key={i} className="p-sm flex items-start gap-md">
                        <span
                          className={`shrink-0 px-xs py-0.5 border font-mono text-mono-sm ${borderTextTone(e.tone)}`}
                        >
                          {e.type}
                        </span>
                        <span className="font-body text-label-sm text-on-surface">{e.text}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Recipients, Affected Records & Bounded Agent Permissions */}
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-md pb-md border-b border-outline">
                  <div className="border border-outline bg-surface p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Recipients &amp; Affected Records
                    </span>
                    <p className="font-mono text-mono-sm text-on-surface">{d.records}</p>
                  </div>
                  <div className="border border-outline bg-surface p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Bounded Agent Permissions
                    </span>
                    <p className="font-mono text-mono-sm text-on-surface">{d.permissions}</p>
                  </div>
                </section>

                {/* Consequences & Reversibility */}
                <section className="grid grid-cols-1 sm:grid-cols-3 border border-outline divide-y sm:divide-y-0 sm:divide-x divide-outline bg-surface">
                  <div className="p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-success uppercase">
                      If Approved
                    </span>
                    <p className="font-body text-label-sm text-on-surface">{d.ifApproved}</p>
                  </div>
                  <div className="p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-secondary uppercase">
                      If Rejected
                    </span>
                    <p className="font-body text-label-sm text-on-surface">{d.ifRejected}</p>
                  </div>
                  <div className="p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Reversibility
                    </span>
                    <p className="font-body text-label-sm text-on-surface">{d.reversibility}</p>
                  </div>
                </section>

                {/* Confirmation Step */}
                {pendingConfirmType && (
                  <section className="border-2 border-primary bg-surface p-md flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-headline text-title-md text-on-surface">
                        {pendingConfirmType === 'approve'
                          ? 'Confirm Approval Authorisation'
                          : 'Confirm Rejection Authorisation'}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        REVIEWER: ELENA VANCE
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface">
                      {pendingConfirmType === 'approve'
                        ? `You are authorising Elena Vance (Recruitment Manager) to execute: "${d.heading}". ${d.reversibility}`
                        : `You are rejecting the agent proposal: "${d.heading}". ${d.ifRejected}`}
                    </p>
                    <p className="font-mono text-mono-sm text-on-surface-variant">
                      Scope: {d.records}
                    </p>
                    <label className="flex items-start gap-sm pt-xs cursor-pointer">
                      <input
                        ref={confirmCheckboxRef}
                        type="checkbox"
                        checked={confirmChecked}
                        onChange={(e) => {
                          setConfirmChecked(e.target.checked);
                          if (e.target.checked) setConfirmError(false);
                        }}
                        className="mt-0.5 rounded-sm border-outline text-primary focus:ring-primary"
                      />
                      <span className="font-body text-label-sm text-on-surface">
                        I confirm I am authorised as Elena Vance (Recruitment Manager) to record this
                        decision.
                      </span>
                    </label>
                    {confirmError && (
                      <p className="font-mono text-mono-sm text-secondary">
                        Confirmation checkbox is required before executing.
                      </p>
                    )}
                    <div className="flex items-center justify-end gap-sm pt-xs">
                      <button
                        type="button"
                        onClick={() => setPendingConfirmType(null)}
                        className="px-md py-xs border border-outline bg-surface-container font-label text-label-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={executeConfirmedAction}
                        className={`px-md py-xs font-label text-label-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          pendingConfirmType === 'approve'
                            ? 'bg-primary text-on-primary'
                            : 'bg-secondary text-on-secondary'
                        }`}
                      >
                        {pendingConfirmType === 'approve'
                          ? 'Confirm & Approve'
                          : 'Confirm & Reject'}
                      </button>
                    </div>
                  </section>
                )}

                {/* Reason Input Panel */}
                {pendingReasonType && (
                  <section className="border-2 border-outline bg-surface p-md flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="reason-input"
                        className="font-headline text-title-md text-on-surface"
                      >
                        {pendingReasonType === 'changes'
                          ? 'Request Changes — Revised-Task Instructions'
                          : 'Return for More Information'}
                      </label>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        REQUIRED EXPLANATION
                      </span>
                    </div>
                    <p className="font-body text-label-sm text-on-surface-variant">
                      {pendingReasonType === 'changes'
                        ? 'Explain what the agent must revise before re-submitting for human review.'
                        : 'Specify what missing information is required. Decision remains open and is not approved or rejected.'}
                    </p>
                    <textarea
                      ref={reasonTextareaRef}
                      id="reason-input"
                      rows={2}
                      value={reasonText}
                      onChange={(e) => {
                        setReasonText(e.target.value);
                        if (e.target.value.trim().length >= 10) setReasonError(false);
                      }}
                      placeholder="Enter specific instructions or missing information details..."
                      className="w-full p-sm rounded-sm border border-outline bg-surface-container text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
                    />
                    {reasonError && (
                      <p className="font-mono text-mono-sm text-secondary">
                        Please provide a meaningful explanation (at least 10 characters).
                      </p>
                    )}
                    <div className="flex items-center justify-end gap-sm">
                      <button
                        type="button"
                        onClick={() => setPendingReasonType(null)}
                        className="px-md py-xs border border-outline bg-surface-container font-label text-label-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={submitReasonAction}
                        className="px-md py-xs bg-primary text-on-primary font-label text-label-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        {pendingReasonType === 'changes'
                          ? 'Send Revision Request to Agent'
                          : 'Record Information Request'}
                      </button>
                    </div>
                  </section>
                )}

                {/* Human Approval Controls */}
                <section className="flex flex-wrap items-center justify-between gap-sm pt-xs">
                  <div className="flex items-center gap-sm">
                    <button
                      type="button"
                      disabled={controlsLockedAll || awaitingInfoLock}
                      aria-disabled={controlsLockedAll || awaitingInfoLock}
                      onClick={() => startConfirmation('approve')}
                      aria-label="Approve proposed action"
                      className={`px-lg py-sm rounded-sm bg-primary text-on-primary font-label text-label-lg whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        controlsLockedAll || awaitingInfoLock
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:bg-primary/90'
                      }`}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      disabled={controlsLockedAll || awaitingInfoLock}
                      aria-disabled={controlsLockedAll || awaitingInfoLock}
                      onClick={() => startConfirmation('reject')}
                      aria-label="Reject proposed action"
                      className={`px-lg py-sm rounded-sm bg-secondary text-on-secondary font-label text-label-lg whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        controlsLockedAll || awaitingInfoLock
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:bg-secondary/90'
                      }`}
                    >
                      Reject
                    </button>
                  </div>
                  <div className="flex items-center gap-sm">
                    <button
                      type="button"
                      disabled={controlsLockedAll}
                      aria-disabled={controlsLockedAll}
                      onClick={() => openReasonBox('changes')}
                      aria-label="Request changes from agent"
                      className={`px-md py-sm rounded-sm border border-outline bg-surface font-label text-label-sm text-on-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        controlsLockedAll
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:bg-surface-container-high'
                      }`}
                    >
                      Request Changes
                    </button>
                    <button
                      type="button"
                      disabled={controlsLockedAll || awaitingInfoLock}
                      aria-disabled={controlsLockedAll || awaitingInfoLock}
                      onClick={() => openReasonBox('info')}
                      aria-label="Return for more information"
                      className={`px-md py-sm rounded-sm border border-outline bg-surface font-label text-label-sm text-on-surface-variant whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        controlsLockedAll || awaitingInfoLock
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:text-on-surface'
                      }`}
                    >
                      Return for More Information
                    </button>
                  </div>
                </section>

                {/* Decision History */}
                <section className="border-t border-outline pt-md flex flex-col gap-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-on-surface uppercase">
                      Decision History &amp; Accountability
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      ATTRIBUTED AUDIT LOG
                    </span>
                  </div>
                  <div className="flex flex-col divide-y divide-outline border border-outline bg-surface">
                    {d.history.map((h, i) => {
                      const stColor =
                        h.status === 'APPROVED' || h.status === 'VERIFIED'
                          ? 'text-success'
                          : h.status === 'REJECTED' || h.status === 'AWAITING'
                            ? 'text-secondary'
                            : h.status === 'CHANGES REQUESTED' ||
                                h.status === 'AWAITING FURTHER INFORMATION' ||
                                h.status === 'URGENT'
                              ? 'text-warning'
                              : 'text-on-surface-variant';
                      return (
                        <div key={i} className="px-md py-sm flex items-center justify-between gap-sm">
                          <div className="flex flex-col">
                            <span className="font-label text-label-sm text-on-surface">
                              {h.actor}
                            </span>
                            <span className="font-body text-label-sm text-on-surface-variant">
                              {h.event}
                            </span>
                          </div>
                          <div className="text-right shrink-0">
                            <span className={`block font-mono text-mono-sm ${stColor}`}>
                              {h.status}
                            </span>
                            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                              {h.time}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
