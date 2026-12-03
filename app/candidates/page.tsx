'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { useTalentFlow } from '@/lib/talentflow-context';
import { borderTextTone, borderTone, textTone } from '@/components/tone-helpers';

function CandidateIntelligenceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { candidates, addCandidateNote, openDrawer } = useTalentFlow();

  const paramId = searchParams.get('id');
  const activeId: '0412' | '0619' | '0194' =
    paramId === '0619' || paramId === '0194' ? paramId : '0412';

  const [noteInput, setNoteInput] = useState('');
  const [savedNotice, setSavedNotice] = useState<{ id: string; text: string } | null>(null);

  const c = candidates[activeId];
  const noteStatus = savedNotice && savedNotice.id === activeId ? savedNotice.text : '';

  const handleSelectCandidate = (id: '0412' | '0619' | '0194') => {
    setSavedNotice(null);
    router.replace(`/candidates?id=${id}`, { scroll: false });
  };

  const handleSaveNote = () => {
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    addCandidateNote(activeId, trimmed);
    setNoteInput('');
    setSavedNotice({ id: activeId, text: 'Note saved & logged' });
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
            SCREEN 04 · EVIDENCE-FIRST EVALUATION
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Candidate Intelligence
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Verified records, structured evidence, AI observations and human judgement — separated
            by provenance.
          </p>
        </div>

        <div className="border border-outline bg-surface-container rounded-sm px-lg py-sm flex items-center gap-md self-start md:self-auto">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Evidence Standard
            </span>
            <span className="font-title text-title-md text-on-surface">
              No Unverified Auto-Scoring
            </span>
          </div>
          <span className="inline-flex items-center gap-xs px-sm py-xs border border-primary text-primary font-mono text-mono-sm whitespace-nowrap">
            HUMAN DECISION ONLY
          </span>
        </div>
      </section>

      {/* Candidate Selector Strip */}
      <section
        aria-label="Candidate Queue"
        className="grid grid-cols-1 md:grid-cols-3 border border-outline bg-surface-container divide-y md:divide-y-0 md:divide-x divide-outline"
      >
        {(['0412', '0619', '0194'] as const).map((key) => {
          const item = candidates[key];
          const isActive = key === activeId;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectCandidate(key)}
              className={`p-lg text-left border-b-2 flex flex-col gap-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors ${
                isActive
                  ? 'bg-surface-container-high border-secondary'
                  : 'bg-surface-container hover:bg-surface-container-high/50 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`font-mono text-mono-sm ${
                    key === '0194' ? 'text-secondary' : 'text-on-surface-variant'
                  }`}
                >
                  {item.id}
                </span>
                <span
                  className={`px-sm py-0.5 border font-mono text-mono-sm ${borderTextTone(item.tabBadgeTone)}`}
                >
                  {item.tabBadge}
                </span>
              </div>
              <span className="font-title text-title-md text-on-surface">{item.name}</span>
              <span className="font-body text-label-sm text-on-surface-variant">
                {item.tabSubtitle}
              </span>
            </button>
          );
        })}
      </section>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
        {/* Left 7 Columns */}
        <div className="xl:col-span-7 flex flex-col gap-lg">
          {/* Profile & Application Info */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-start justify-between gap-md border-b border-outline pb-md">
              <div className="flex flex-col gap-xs">
                <div className="flex items-center gap-sm flex-wrap">
                  <span className="font-mono text-mono-sm text-secondary">{c.id}</span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">·</span>
                  <span className="font-mono text-mono-sm text-on-surface">{c.track}</span>
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">{c.name}</h2>
                <p className="font-body text-body-md text-on-surface-variant">{c.meta}</p>
              </div>
              <span className="shrink-0 px-sm py-0.5 border border-primary font-mono text-mono-sm text-primary whitespace-nowrap">
                {c.stage}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
              <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Submitted
                </span>
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  {c.submitted}
                </span>
              </div>
              <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Right to Work
                </span>
                <span className={`font-mono text-mono-sm ${textTone(c.rtwTone)}`}>{c.rtw}</span>
              </div>
              <div className="border border-outline bg-surface p-sm flex flex-col gap-xs">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Availability
                </span>
                <span className="font-mono text-mono-sm text-on-surface">{c.avail}</span>
              </div>
            </div>
          </section>

          {/* Education, Experience & Skills */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Education, Experience &amp; Skills
              </h2>
              <span className="px-sm py-0.5 border border-success font-mono text-mono-sm text-success">
                VERIFIED FACTS
              </span>
            </div>

            <div className="flex flex-col gap-md">
              <div>
                <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-xs">
                  Education
                </span>
                <p className="font-body text-body-md text-on-surface">{c.edu}</p>
              </div>

              <div className="border-t border-outline pt-sm">
                <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-xs">
                  Prior Experience
                </span>
                <ul className="flex flex-col gap-xs font-body text-body-md text-on-surface">
                  {c.exp.map((e, idx) => (
                    <li key={idx} className="flex items-start gap-xs">
                      <span className="font-mono text-mono-sm text-on-surface-variant">•</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-outline pt-sm">
                <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-xs">
                  Verified Technical Skills
                </span>
                <div className="flex flex-wrap gap-xs">
                  {c.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-sm py-0.5 border border-outline bg-surface font-mono text-mono-sm text-on-surface"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Evidence-Backed Assessment */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Evidence-Backed Assessment
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                RUBRIC v2027.2 · NO NUMERIC SCORE
              </span>
            </div>
            <div className="flex flex-col divide-y divide-outline">
              {c.assessment.map((a, idx) => (
                <div
                  key={idx}
                  className="py-sm first:pt-0 last:pb-0 flex items-start justify-between gap-md"
                >
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-lg text-on-surface">{a.criterion}</span>
                    <span className="font-body text-label-sm text-on-surface-variant">
                      {a.evidence}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 px-sm py-0.5 border font-mono text-mono-sm ${
                      a.status === 'MET'
                        ? 'border-success text-success'
                        : a.status === 'EXCEPTION'
                          ? 'border-secondary text-secondary'
                          : 'border-warning text-warning'
                    }`}
                  >
                    {a.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Recruitment Stage History */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Recruitment-Stage History
              </h2>
              <Link
                href="/workflow"
                className="font-mono text-mono-sm text-secondary hover:underline"
              >
                View Pipeline →
              </Link>
            </div>
            <div className="flex flex-col divide-y divide-outline">
              {c.history.map((h, idx) => (
                <div
                  key={idx}
                  className="py-xs first:pt-0 last:pb-0 flex items-center justify-between gap-md"
                >
                  <div className="flex items-center gap-md flex-wrap">
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {h.time}
                    </span>
                    <span className="font-label text-label-sm text-on-surface">{h.event}</span>
                    <span className="font-body text-label-sm text-on-surface-variant">
                      ({h.actor})
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-primary shrink-0">{h.state}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right 5 Columns */}
        <div className="xl:col-span-5 flex flex-col gap-lg">
          {/* Eligibility Verification */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Eligibility Verification
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                PROGRAMME RULES
              </span>
            </div>
            <div className="flex flex-col divide-y divide-outline">
              {c.eligibility.map((el, idx) => (
                <div
                  key={idx}
                  className="py-xs first:pt-0 last:pb-0 flex items-center justify-between gap-sm"
                >
                  <span className="font-body text-body-md text-on-surface">{el.rule}</span>
                  <span className={`font-mono text-mono-sm shrink-0 ${textTone(el.tone)}`}>
                    {el.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Agent Observations */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Agent Observations
              </h2>
              <span className="px-sm py-0.5 border border-primary font-mono text-mono-sm text-primary">
                AI-INFERRED
              </span>
            </div>
            <p className="font-body text-label-sm text-on-surface-variant">
              Derived from submitted materials by Application Screening Agent; requires human
              verification before hiring decisions.
            </p>
            <ul className="flex flex-col gap-sm">
              {c.observations.map((o, idx) => (
                <li
                  key={idx}
                  className="border border-outline bg-surface p-sm font-body text-label-sm text-on-surface"
                >
                  {o}
                </li>
              ))}
            </ul>
          </section>

          {/* Missing Info & Discrepancies */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Missing Info &amp; Discrepancies
              </h2>
              <span className="px-sm py-0.5 border border-secondary font-mono text-mono-sm text-secondary">
                {c.gaps[0]?.tone === 'success' ? 'CLEAR' : 'UNRESOLVED'}
              </span>
            </div>
            <div className="flex flex-col gap-sm">
              {c.gaps.map((g, idx) => (
                <div key={idx} className={`border bg-surface p-sm flex flex-col gap-xs ${borderTone(g.tone)}`}>
                  <span className={`font-label text-label-sm ${textTone(g.tone)}`}>{g.title}</span>
                  <span className="font-body text-label-sm text-on-surface">{g.detail}</span>
                </div>
              ))}
            </div>
          </section>

          {/* System Recommendation */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                System Recommendation
              </h2>
              <span className="px-sm py-0.5 border border-outline font-mono text-mono-sm text-on-surface-variant">
                ADVISORY ONLY
              </span>
            </div>
            <div className="border border-outline bg-surface p-md flex flex-col gap-xs">
              <span className="font-label text-label-lg text-on-surface">{c.recAction}</span>
              <span className="font-body text-label-sm text-on-surface-variant">
                {c.recDetail}
              </span>
            </div>
            <div className="flex items-center gap-sm pt-xs">
              <button
                type="button"
                onClick={() => openDrawer(c.decisionLinkKey)}
                className="flex-1 text-center px-md py-sm rounded-sm bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90"
              >
                Review in Approval Drawer
              </button>
            </div>
          </section>

          {/* Human Reviewer Notes */}
          <section className="border border-outline bg-surface-container p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between border-b border-outline pb-sm">
              <h2 className="font-headline text-title-md text-on-surface uppercase">
                Human Reviewer Notes
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant">ELENA VANCE</span>
            </div>

            <div className="flex flex-col gap-sm">
              {c.notes.length > 0 ? (
                c.notes.map((n, idx) => (
                  <div
                    key={idx}
                    className="border border-outline bg-surface p-sm flex flex-col gap-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-on-surface">{n.author}</span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {n.time}
                      </span>
                    </div>
                    <span className="font-body text-label-sm text-on-surface">{n.text}</span>
                  </div>
                ))
              ) : (
                <span className="font-body text-label-sm text-on-surface-variant">
                  No human reviewer notes recorded yet.
                </span>
              )}
            </div>

            <div className="flex flex-col gap-sm">
              <label
                htmlFor="reviewer-note-input"
                className="font-label text-label-sm text-on-surface-variant"
              >
                Add attributable reviewer note
              </label>
              <textarea
                id="reviewer-note-input"
                rows={2}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Record interview focus areas or verification notes..."
                className="w-full p-sm rounded-sm border border-outline bg-surface text-body-md text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <div className="flex items-center justify-between gap-sm">
                <span role="status" aria-live="polite" className="font-mono text-mono-sm text-success">
                  {noteStatus}
                </span>
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="px-md py-sm rounded-sm border border-primary bg-primary text-on-primary font-label text-label-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90"
                >
                  Save Reviewer Note
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

export default function CandidatesPage() {
  return (
    <Suspense fallback={<div className="font-mono text-mono-sm text-on-surface-variant">Loading candidate intelligence...</div>}>
      <CandidateIntelligenceContent />
    </Suspense>
  );
}
