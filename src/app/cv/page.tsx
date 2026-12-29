'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Printer } from 'lucide-react';
import { Badge, Button, Card } from '@/components/metro';
import { EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from '@/data/portfolio';

export default function CvPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] py-8 px-4 sm:px-6 print:bg-white print:py-0 print:px-0">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between gap-3 print:hidden">
          <Link href="/" className="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs no-underline">
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>
          <Button variant="primary" size="sm" onClick={() => window.print()}>
            <Printer size={14} />
            Print / Save as PDF
          </Button>
        </div>

        {/* Printable CV Sheet */}
        <Card className="p-6 sm:p-10 space-y-7 print:shadow-none print:border-0">
          <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-6">
            <div>
              <h1 className="text-3xl font-light tracking-tight text-[var(--ink)]">
                {PROFILE.name}
              </h1>
              <p className="text-base font-medium text-[var(--accent)] mt-0.5">
                {PROFILE.role} · Retail, Finance &amp; AI-Native
              </p>
              <p className="text-xs text-[var(--ink-3)] mt-1">{PROFILE.location}</p>
            </div>
            <div className="text-xs text-[var(--ink-2)] space-y-1 sm:text-right">
              <div className="inline-flex items-center gap-1.5">
                <Mail size={13} />
                {PROFILE.email}
              </div>
              <div>github.com/faturnangin</div>
              <Badge variant="ok">Open for Projects / Hiring / Consulting</Badge>
            </div>
          </header>

          <section className="space-y-2">
            <div className="metro-eyebrow">Summary</div>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">{PROFILE.bio}</p>
          </section>

          <section className="space-y-4">
            <div className="metro-eyebrow">Experience (3+ Years)</div>
            {EXPERIENCE.map((exp) => (
              <div key={exp.period} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[var(--ink)]">{exp.role}</h2>
                  <span className="text-xs font-mono text-[var(--ink-3)]">{exp.period}</span>
                </div>
                <div className="text-xs text-[var(--accent)]">{exp.domain}</div>
                <p className="text-xs text-[var(--ink-2)] leading-relaxed">{exp.summary}</p>
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <div className="metro-eyebrow">Selected Projects</div>
            <div className="space-y-3">
              {PROJECTS.map((p) => (
                <div key={p.id} className="border-l-2 border-[var(--accent)] pl-3 space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--ink)]">{p.title}</span>
                    <span className="text-[0.7rem] font-mono text-[var(--ink-3)]">{p.year} · {p.metric}</span>
                  </div>
                  <p className="text-xs text-[var(--ink-2)] leading-relaxed">{p.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="metro-eyebrow">Core Skills</div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {SKILL_GROUPS.map((g) => (
                <div key={g.id} className="space-y-1">
                  <div className="font-semibold uppercase tracking-wider text-[var(--ink)]">
                    {g.label}
                  </div>
                  <div className="text-[var(--ink-2)]">
                    {g.items.map((i) => i.name).join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Card>
      </div>
    </div>
  );
}
