'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  Bot,
  Building2,
  Calendar,
  ChevronDown,
  FileText,
  GitBranch,
  GraduationCap,
  HelpCircle,
  History,
  LayoutDashboard,
  Menu,
  Network,
  Search,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { useTalentFlow } from '@/lib/talentflow-context';
import { ORGANISATIONS } from '@/lib/talentflow-data';
import PendingDecisionsDrawer from '@/components/PendingDecisionsDrawer';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    activeOrgId,
    setActiveOrgId,
    activeOrg,
    openDrawer,
    openDecisionCount,
    agents,
    candidates,
    auditEvents,
    workflowStages,
    helpOpen,
    setHelpOpen,
  } = useTalentFlow();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [orgMenuOpen, setOrgMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setOrgMenuOpen(false);
        setSearchFocused(false);
        setHelpOpen(false);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [setHelpOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { label: string; meta: string; href: string; action?: () => void }[] = [];

    Object.values(candidates).forEach((c) => {
      if (`${c.id} ${c.name} ${c.track} ${c.meta}`.toLowerCase().includes(q)) {
        results.push({
          label: `${c.name} (${c.id})`,
          meta: c.track,
          href: `/candidates?id=${c.key}`,
        });
      }
    });

    Object.values(agents).forEach((a) => {
      if (`${a.code} ${a.name} ${a.status}`.toLowerCase().includes(q)) {
        results.push({
          label: `${a.code} · ${a.name}`,
          meta: a.status,
          href: `/agents?agent=${a.id}`,
        });
      }
    });

    workflowStages.forEach((st, idx) => {
      if (`stage ${st.num} ${st.title} ${st.owner}`.toLowerCase().includes(q)) {
        results.push({
          label: `Stage ${st.num} — ${st.title}`,
          meta: st.mode,
          href: `/workflow?stage=${idx}`,
        });
      }
    });

    auditEvents.forEach((ev) => {
      if (`${ev.id} ${ev.actor} ${ev.action}`.toLowerCase().includes(q)) {
        results.push({
          label: `${ev.id} · ${ev.action}`,
          meta: ev.curr,
          href: `/audit`,
        });
      }
    });

    return results.slice(0, 6);
  }, [searchQuery, candidates, agents, workflowStages, auditEvents]);

  const searchPlaceholder =
    pathname === '/agents'
      ? 'Search agents, runs, checkpoints...'
      : pathname === '/candidates'
        ? 'Search candidate ID, track, university...'
        : pathname === '/planning'
          ? 'Search workflow templates, rules...'
          : pathname === '/audit'
            ? 'Filter by actor, record ID, exception...'
            : pathname === '/workflow'
              ? 'Search workflow stages, gates, rules...'
              : 'Search candidates, programmes, logs...';

  const navContent = (
    <aside className="w-60 shrink-0 min-h-screen bg-surface-container border-r border-outline flex flex-col justify-between p-lg">
      <div className="flex flex-col gap-xl">
        <div className="flex items-center justify-between px-sm pt-xs pb-md border-b border-outline">
          <Link href="/" className="flex items-center gap-sm focus:outline-none">
            <div className="w-7 h-7 rounded-sm bg-primary flex items-center justify-center">
              <Network className="w-4 h-4 text-on-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-on-surface tracking-tight">
                TalentFlow
              </span>
              <span className="font-mono text-mono-sm text-secondary">SWISS GRID</span>
            </div>
          </Link>
          <span className="font-mono text-mono-sm text-on-surface-variant">06</span>
        </div>

        <nav aria-label="Primary Navigation" className="flex flex-col gap-xs">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={pathname === '/' ? 'page' : undefined}
            className={`flex items-center gap-md px-md py-sm rounded-sm transition-colors ${
              pathname === '/'
                ? 'bg-surface-container-high border-l-2 border-secondary text-on-surface font-label text-label-lg'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
            }`}
          >
            <LayoutDashboard
              className={`w-[18px] h-[18px] shrink-0 ${pathname === '/' ? 'text-secondary' : ''}`}
            />
            <span className="text-body-md whitespace-nowrap">Overview</span>
          </Link>

          <Link
            href="/workflow"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={pathname === '/workflow' ? 'page' : undefined}
            className={`flex items-center gap-md px-md py-sm rounded-sm transition-colors ${
              pathname === '/workflow'
                ? 'bg-surface-container-high border-l-2 border-secondary text-on-surface font-label text-label-lg'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
            }`}
          >
            <GraduationCap
              className={`w-[18px] h-[18px] shrink-0 ${
                pathname === '/workflow' ? 'text-secondary' : ''
              }`}
            />
            <span className="text-body-md whitespace-nowrap">Internship Programmes</span>
          </Link>

          <Link
            href="/candidates"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-md px-md py-sm rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50 transition-colors"
          >
            <FileText className="w-[18px] h-[18px] shrink-0" />
            <span className="text-body-md whitespace-nowrap">Applications</span>
          </Link>

          <Link
            href="/candidates"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={pathname === '/candidates' ? 'page' : undefined}
            className={`flex items-center gap-md px-md py-sm rounded-sm transition-colors ${
              pathname === '/candidates'
                ? 'bg-surface-container-high border-l-2 border-secondary text-on-surface font-label text-label-lg'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
            }`}
          >
            <Users
              className={`w-[18px] h-[18px] shrink-0 ${
                pathname === '/candidates' ? 'text-secondary' : ''
              }`}
            />
            <span className="text-body-md whitespace-nowrap">Candidates</span>
          </Link>

          <Link
            href="/agents"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={pathname === '/agents' ? 'page' : undefined}
            className={`flex items-center gap-md px-md py-sm rounded-sm transition-colors ${
              pathname === '/agents'
                ? 'bg-surface-container-high border-l-2 border-secondary text-on-surface font-label text-label-lg'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
            }`}
          >
            <Bot
              className={`w-[18px] h-[18px] shrink-0 ${
                pathname === '/agents' ? 'text-secondary' : ''
              }`}
            />
            <span className="text-body-md whitespace-nowrap">AI Agents</span>
          </Link>

          <Link
            href="/audit"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={pathname === '/audit' ? 'page' : undefined}
            className={`flex items-center gap-md px-md py-sm rounded-sm transition-colors ${
              pathname === '/audit'
                ? 'bg-surface-container-high border-l-2 border-secondary text-on-surface font-label text-label-lg'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
            }`}
          >
            <History
              className={`w-[18px] h-[18px] shrink-0 ${
                pathname === '/audit' ? 'text-secondary' : ''
              }`}
            />
            <span className="text-body-md whitespace-nowrap">Agent Activity</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openDrawer('invitations');
            }}
            className="w-full flex items-center gap-md px-md py-sm rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50 text-left transition-colors"
          >
            <Calendar className="w-[18px] h-[18px] shrink-0" />
            <span className="text-body-md whitespace-nowrap">Interviews</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openDrawer('invitations');
            }}
            className="w-full flex items-center justify-between px-md py-sm rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50 text-left transition-colors"
          >
            <span className="flex items-center gap-md">
              <ShieldCheck className="w-[18px] h-[18px] shrink-0" />
              <span className="text-body-md whitespace-nowrap">Approvals</span>
            </span>
            <span className="font-mono text-mono-sm text-secondary tabular-nums">
              0{openDecisionCount}
            </span>
          </button>

          <Link
            href="/planning"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={pathname === '/planning' ? 'page' : undefined}
            className={`flex items-center gap-md px-md py-sm rounded-sm transition-colors ${
              pathname === '/planning'
                ? 'bg-surface-container-high border-l-2 border-secondary text-on-surface font-label text-label-lg'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
            }`}
          >
            <GitBranch
              className={`w-[18px] h-[18px] shrink-0 ${
                pathname === '/planning' ? 'text-secondary' : ''
              }`}
            />
            <span className="text-body-md whitespace-nowrap">Workflow Planning</span>
          </Link>

          <Link
            href="/workflow?stage=5"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-md px-md py-sm rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50 transition-colors"
          >
            <Network className="w-[18px] h-[18px] shrink-0" />
            <span className="text-body-md whitespace-nowrap">Integrations</span>
          </Link>

          <Link
            href="/audit"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-md px-md py-sm rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50 transition-colors"
          >
            <Settings className="w-[18px] h-[18px] shrink-0" />
            <span className="text-body-md whitespace-nowrap">Settings</span>
          </Link>
        </nav>
      </div>

      <div className="border-t border-outline pt-md flex flex-col gap-xs">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-sm text-on-surface">GOVERNANCE</span>
          <span className="w-2 h-2 rounded-full bg-success" />
        </div>
        <span className="font-body text-label-sm text-on-surface-variant">
          Human sign-off required
        </span>
      </div>
    </aside>
  );

  return (
    <div className="relative min-h-screen w-full flex bg-surface text-on-surface">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">{navContent}</div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-primary/25"
            aria-hidden="true"
          />
          <div className="relative z-10 h-full overflow-y-auto">{navContent}</div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-lg lg:px-2xl bg-surface-container border-b border-outline flex items-center justify-between gap-md lg:gap-lg sticky top-0 z-30">
          <div className="flex items-center gap-sm lg:gap-lg min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high text-on-surface"
            >
              <Menu className="w-[18px] h-[18px]" />
            </button>

            {/* Organisation Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOrgMenuOpen((prev) => !prev)}
                className="flex items-center gap-sm px-md py-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Building2 className="w-[18px] h-[18px] text-on-surface shrink-0" />
                <span className="font-label text-label-lg text-on-surface whitespace-nowrap">
                  {activeOrg.name}
                </span>
                <ChevronDown className="w-[16px] h-[16px] text-on-surface-variant shrink-0" />
              </button>

              {orgMenuOpen && (
                <div className="absolute left-0 mt-xs w-72 border border-outline bg-surface-container shadow-lg z-40 divide-y divide-outline">
                  {ORGANISATIONS.map((org) => (
                    <button
                      key={org.id}
                      type="button"
                      onClick={() => {
                        setActiveOrgId(org.id);
                        setOrgMenuOpen(false);
                      }}
                      className={`w-full text-left px-md py-sm flex flex-col gap-xs hover:bg-surface-container-high ${
                        org.id === activeOrgId ? 'bg-surface-container-high/60' : ''
                      }`}
                    >
                      <span className="font-label text-label-lg text-on-surface">{org.name}</span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {org.programme}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Global Search */}
            <div className="relative hidden md:block w-64 xl:w-80">
              <Search className="w-[16px] h-[16px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-12 py-1.5 rounded-sm bg-surface border border-outline text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary"
              />
              <span className="font-mono text-mono-sm text-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                ⌘K
              </span>

              {searchFocused && searchQuery.trim() && (
                <div className="absolute left-0 right-0 mt-xs border border-outline bg-surface-container shadow-lg z-40 divide-y divide-outline">
                  {searchResults.length > 0 ? (
                    searchResults.map((res, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onMouseDown={() => {
                          router.push(res.href);
                          setSearchQuery('');
                          setSearchFocused(false);
                        }}
                        className="w-full text-left px-md py-sm flex items-center justify-between gap-sm hover:bg-surface-container-high"
                      >
                        <span className="font-body text-body-md text-on-surface truncate">
                          {res.label}
                        </span>
                        <span className="font-mono text-mono-sm text-secondary shrink-0">
                          {res.meta}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="px-md py-sm font-body text-label-sm text-on-surface-variant">
                      No matching records found.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-sm lg:gap-md shrink-0">
            {pathname === '/planning' ? (
              <Link
                href="/agents"
                className="hidden sm:inline-flex px-md py-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high font-label text-label-sm text-on-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                View Running Agents
              </Link>
            ) : (
              <Link
                href="/planning"
                className="hidden sm:inline-flex px-md py-sm rounded-sm border border-outline bg-surface hover:bg-surface-container-high font-label text-label-sm text-on-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Plan New Workflow
              </Link>
            )}

            <button
              type="button"
              onClick={() => openDrawer('invitations')}
              aria-label="Notification centre"
              className="relative p-sm rounded-sm border border-outline text-on-surface-variant hover:text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Bell className="w-[18px] h-[18px]" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-secondary text-on-secondary font-mono text-mono-sm flex items-center justify-center tabular-nums">
                {openDecisionCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              aria-label="Help and Governance Principles"
              className="hidden sm:inline-flex p-sm rounded-sm border border-outline text-on-surface-variant hover:text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <HelpCircle className="w-[18px] h-[18px]" />
            </button>

            <div className="h-6 w-px bg-outline hidden sm:block" />

            <div className="flex items-center gap-sm pl-xs">
              <div className="w-8 h-8 rounded-sm bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                EV
              </div>
              <div className="hidden xl:flex flex-col">
                <span className="font-label text-label-lg text-on-surface leading-none whitespace-nowrap">
                  Elena Vance
                </span>
                <span className="font-body text-label-sm text-on-surface-variant whitespace-nowrap">
                  Recruitment Manager
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-lg lg:p-2xl flex flex-col gap-xl">{children}</main>
      </div>

      {/* Global Screen 02: Pending Human Decisions Review Drawer */}
      <PendingDecisionsDrawer />

      {/* Governance & Architecture Help Modal */}
      {helpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-lg bg-primary/25">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-modal-title"
            className="w-full max-w-xl border-2 border-primary bg-surface-container p-xl flex flex-col gap-md shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-outline pb-sm">
              <div className="flex flex-col gap-xs">
                <span className="font-mono text-mono-sm text-secondary">
                  TALENTFLOW · BOUNDED AUTONOMY ARCHITECTURE
                </span>
                <h2 id="help-modal-title" className="font-headline text-headline-md text-on-surface">
                  Human-Centred Agentic Governance
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                aria-label="Close help modal"
                className="p-xs border border-outline hover:bg-surface-container-high"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-sm font-body text-body-md text-on-surface">
              <p>
                TalentFlow separates automated preparation from accountable human decision-making across seven connected views:
              </p>
              <ul className="flex flex-col gap-xs border border-outline bg-surface p-md text-label-sm">
                <li>
                  <strong className="text-on-surface">01 Overview:</strong> Live KPIs, 6-stage funnel, active agent posture, and immediate decision triggers.
                </li>
                <li>
                  <strong className="text-on-surface">02 Pending Human Decisions:</strong> Approval drawer enforcing explicit confirmation before external invitations or shortlists advance.
                </li>
                <li>
                  <strong className="text-on-surface">03 AI Agent Operations:</strong> Pause, resume, stop, or record live human interventions on running agents.
                </li>
                <li>
                  <strong className="text-on-surface">04 Candidate Intelligence:</strong> Verified facts separated from AI-inferred observations, with no opaque hiring scores.
                </li>
                <li>
                  <strong className="text-on-surface">05 Agent Workflow Planning:</strong> Inspectable natural-language plans before any agent execution starts.
                </li>
                <li>
                  <strong className="text-on-surface">06 Audit Trail &amp; Exception Recovery:</strong> Chronological ledger with retry, reverse, and escalate recovery controls.
                </li>
                <li>
                  <strong className="text-on-surface">07 Connected Workflow:</strong> End-to-end 8-stage orchestration showing automated vs human-gated steps.
                </li>
              </ul>
            </div>
            <div className="flex justify-end pt-xs">
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="px-lg py-sm rounded-sm bg-primary text-on-primary font-label text-label-sm"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
