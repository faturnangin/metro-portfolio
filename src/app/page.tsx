'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  Check,
  ChevronUp,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileDown,
  FolderKanban,
  Github,
  Layers,
  Loader2,
  Mail,
  Moon,
  Palette,
  Send,
  ShoppingBag,
  Sparkles,
  Sun,
  TrendingUp,
} from 'lucide-react';
import {
  Accordion,
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  METRO_PALETTES,
  Modal,
  Select,
  Tabs,
  Textarea,
  Tile,
  Toast,
  useMetroTheme,
} from '@/components/metro';
import {
  EXPERIENCE,
  FAQ_ITEMS,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SERVICES,
  SKILL_GROUPS,
} from '@/data/portfolio';
import { MetroSection } from '@/components/MetroSection';
import { Win8TiltTile } from '@/components/Win8TiltTile';
import { AIAdapterFlow } from '@/components/AIAdapterFlow';

export default function PortfolioPage() {
  const { theme, toggleTheme, depth, setDepth, blur, setBlur, palette, setPalette } =
    useMetroTheme();

  const [scrolled, setScrolled] = useState(false);
  const [styleOpen, setStyleOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lang, setLang] = useState<'en' | 'id'>('en');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [projectCat, setProjectCat] = useState<ProjectCategory>('All');
  const [skillTab, setSkillTab] = useState('frontend');
  const [skillFilterActive, setSkillFilterActive] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [engagement, setEngagement] = useState('Project Development');
  const [message, setMessage] = useState('');
  const [needNda, setNeedNda] = useState(false);
  const [sending, setSending] = useState(false);

  const popoverRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeHoveredRef = useRef(false);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as unknown as { __pfToast?: number }).__pfToast);
    (window as unknown as { __pfToast?: number }).__pfToast = window.setTimeout(
      () => setToast(null),
      3000
    );
  };

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 12);
        if (y < 200) setActiveSection('');
        document.documentElement.style.setProperty('--scroll-y', `${Math.min(y, 1200)}px`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const ids = ['projects', 'skills', 'experience', 'services', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Auto-sync Domains & stack active tab with the marquee card passing the center
  useEffect(() => {
    if (skillFilterActive) return;
    const timer = window.setInterval(() => {
      if (marqueeHoveredRef.current) return;
      const container = marqueeRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const cards = container.querySelectorAll<HTMLElement>('[data-skill-group]');
      let closestGroup: string | null = null;
      let minDist = Infinity;
      cards.forEach((card) => {
        const cr = card.getBoundingClientRect();
        const cardCenter = cr.left + cr.width / 2;
        const dist = Math.abs(cardCenter - centerX);
        if (dist < minDist) {
          minDist = dist;
          closestGroup = card.dataset.skillGroup ?? null;
        }
      });
      if (closestGroup) {
        setSkillTab((prev) => (prev === closestGroup ? prev : closestGroup!));
      }
    }, 350);
    return () => window.clearInterval(timer);
  }, [skillFilterActive]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setStyleOpen(false);
      }
      if (mobileNavRef.current && !mobileNavRef.current.contains(e.target as Node)) {
        setMobileNavOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('metro-pf-lang');
      if (saved === 'en' || saved === 'id') setLang(saved);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = () => {
    const next = lang === 'en' ? 'id' : 'en';
    setLang(next);
    try {
      window.localStorage.setItem('metro-pf-lang', next);
    } catch {
      // ignore
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    showToast(lang === 'id' ? 'Email disalin!' : 'Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const t =
    lang === 'id'
      ? {
          availability: 'Tersedia untuk proyek, hiring & konsultasi',
          headlineTop: 'Retail, Finance',
          headlineAccent: '& AI-Native Delivery.',
          bio: 'Fullstack developer dengan pengalaman 3+ tahun menerjemahkan kebutuhan bisnis retail & finance menjadi web marketplace dan sistem ERP yang andal. Menggabungkan pemahaman domain mendalam dengan agentic coding untuk pengiriman lebih cepat dan terverifikasi.',
          viewProjects: 'Lihat Project',
          discuss: 'Diskusi Proyek',
          resume: 'Lihat / Unduh CV',
          projectsTitle: 'Project pilihan.',
          skillsTitle: 'Domain & stack.',
          processEyebrow: 'Cara Kerja',
          processTitle: 'Dari bisnis ke sistem.',
          expTitle: '3+ tahun berkarya.',
          servicesTitle: 'Cara kita berkolaborasi.',
          contactTitle: 'Mari bangun sistem yang solid.',
          contactDesc: 'Terbuka untuk proyek marketplace & ERP, hiring fullstack, dan konsultasi teknis — didukung pemahaman domain serta workflow agentic coding.',
          copyEmail: 'Salin email',
          bookCall: 'Jadwalkan call 15 menit',
        }
      : {
          availability: PROFILE.availability,
          headlineTop: PROFILE.headlineTop,
          headlineAccent: PROFILE.headlineAccent,
          bio: PROFILE.bio,
          viewProjects: 'View Projects',
          discuss: 'Discuss a Project',
          resume: 'View / Download CV',
          projectsTitle: 'Selected projects.',
          skillsTitle: 'Domains & stack.',
          processEyebrow: 'How I Work',
          processTitle: 'From business to system.',
          expTitle: '3+ years shipping.',
          servicesTitle: 'How we can collaborate.',
          contactTitle: "Let's build something solid.",
          contactDesc: 'Available for custom marketplace & ERP projects, fullstack hiring, and technical consulting — powered by domain knowledge & agentic coding.',
          copyEmail: 'Copy email',
          bookCall: 'Book a 15-min call',
        };

  const filteredProjects =
    projectCat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === projectCat);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim()) {
      showToast('Please enter your name and email.');
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      showToast(`Inquiry sent for ${engagement}! I'll reply to ${senderEmail}.`);
      setSenderName('');
      setSenderEmail('');
      setMessage('');
      setNeedNda(false);
    }, 650);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] pb-24 md:pb-0">
      {/* ---------- Floating Frosted Navbar ---------- */}
      <div
        className={`sticky top-0 z-50 pt-3 pointer-events-none transition-all duration-300 ease-out ${
          scrolled ? 'px-5 sm:px-8' : 'px-3 sm:px-6'
        }`}
      >
        <header
          className={`!relative !top-0 mx-auto !h-14 sm:!h-15 rounded-[var(--r-float)] border pointer-events-auto overflow-hidden transition-all duration-300 ease-out ${
            scrolled
              ? 'max-w-[76rem] metro-nav border-[var(--line)]'
              : 'max-w-7xl bg-transparent border-transparent shadow-none backdrop-blur-none'
          }`}
          style={{ boxShadow: scrolled ? 'var(--shadow-float)' : 'none' }}
          data-scrolled={scrolled}
        >
          <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="inline-flex items-center text-[1.08rem] font-semibold tracking-tight text-[var(--ink)] no-underline"
          >
            <span>faturnangin</span>
          </a>

          <div className="flex items-center gap-3 sm:gap-5">
            <nav className="hidden md:flex items-center gap-6 text-[0.92rem] tracking-tight">
              {(['projects', 'skills', 'experience', 'services', 'contact'] as const).map((id) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setActiveSection(id)}
                    className={`py-1 no-underline inline-block origin-center transition-all duration-200 ${
                      isActive
                        ? 'text-[var(--accent)] font-semibold scale-110'
                        : 'text-[var(--ink-2)] hover:text-[var(--ink)] font-light scale-100'
                    }`}
                  >
                    {id}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Toggle language EN / ID"
                className="px-2 py-1 rounded-[var(--r-xs)] border border-[var(--line)] bg-transparent hover:bg-[var(--sunken)] text-[0.7rem] font-semibold text-[var(--ink-2)] hover:text-[var(--ink)] cursor-pointer transition-colors"
              >
                {lang.toUpperCase()}
              </button>

              <Button
                variant="icon"
                onClick={() => setStyleOpen((o) => !o)}
                aria-expanded={styleOpen}
                aria-label="Theme and surface settings"
                title={`Theme: ${depth === 'flat3d' ? 'Flat 3D' : 'Flat'} · Blur ${blur === 'on' ? 'On' : 'Off'}`}
              >
                <Palette size={17} />
              </Button>

              <Button variant="icon" onClick={toggleTheme} aria-label="Toggle light or dark mode">
                {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
              </Button>

              <a href="#contact" className="metro-btn metro-btn-primary !py-1.5 !px-3.5 !text-xs hidden sm:inline-flex">
                Hire Me
              </a>
            </div>
          </div>
          </div>
        </header>
      </div>

      {/* Vertical Metro Square-Dot Section Indicator (Tablet & Desktop only) */}
      <aside
        aria-label="Section progress"
        className="hidden md:flex fixed right-4 lg:right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5"
      >
        {[
          { id: 'top', label: 'Start' },
          { id: 'projects', label: 'Projects' },
          { id: 'skills', label: 'Skills' },
          { id: 'experience', label: 'Experience' },
          { id: 'services', label: 'Services' },
          { id: 'contact', label: 'Contact' },
        ].map(({ id, label }) => {
          const isActive = id === 'top' ? activeSection === '' : activeSection === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setActiveSection(id === 'top' ? '' : id)}
              title={label}
              aria-label={label}
              className="group relative flex items-center justify-center p-0.5"
            >
              <span
                className={`block rounded-none transition-all duration-200 ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-[var(--accent)] scale-110 shadow-sm'
                    : 'w-2 h-2 bg-[var(--line-strong)]/60 group-hover:bg-[var(--accent)]/70'
                }`}
              />
            </a>
          );
        })}
      </aside>

      {/* Theme Popover rendered outside <header> so true backdrop-filter blur works */}
      {styleOpen && (
        <div
          ref={popoverRef}
          className="metro-float fixed top-[5.25rem] right-3 sm:right-6 w-72 p-4 z-70 space-y-3"
        >
          <div>
            <div className="metro-eyebrow mb-2">Surface Depth</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(['flat', 'flat3d'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDepth(d)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[var(--r-page)] border cursor-pointer ${
                    depth === d
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                      : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)]'
                  }`}
                >
                  {d === 'flat' ? 'Flat' : 'Flat 3D'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="metro-eyebrow mb-2">Background Blur</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(['on', 'off'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBlur(b)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[var(--r-page)] border cursor-pointer ${
                    blur === b
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                      : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)]'
                  }`}
                >
                  {b === 'on' ? 'Blur On' : 'Solid'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="metro-eyebrow mb-2">Accent Palette</div>
            <div className="grid grid-cols-4 gap-1.5">
              {METRO_PALETTES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  title={p.label}
                  onClick={() => setPalette(p.id)}
                  className={`h-7 rounded-[2px] border-2 cursor-pointer ${
                    palette === p.id ? 'border-[var(--ink)]' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: p.swatch }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ---------- HERO (Metro Start Screen Aesthetic) ---------- */}
      <section className="metro-canvas-shapes border-b border-[var(--line)]/60">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14 lg:py-22 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6 metro-parallax-slow">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[var(--r-xs)] bg-[var(--ok-bg)] text-[var(--ok)] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[var(--ok)]" />
              {t.availability}
            </div>

            <h1 className="metro-display-xl text-[var(--ink)]">
              {t.headlineTop}
              <br />
              <span className="metro-accent-text">{t.headlineAccent}</span>
            </h1>

            <p className="metro-lead max-w-xl">{t.bio}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#projects" className="metro-btn metro-btn-primary">
                {t.viewProjects}
                <ArrowRight size={15} />
              </a>
              <a href="#contact" className="metro-btn metro-btn-secondary">
                <Mail size={15} />
                {t.discuss}
              </a>
              <Link href="/cv" className="metro-btn metro-btn-outline">
                <FileDown size={15} />
                {t.resume}
              </Link>
            </div>

            <p className="text-xs text-[var(--ink-3)]">
              {PROFILE.location} · Built with{' '}
              <a
                href="https://github.com/faturnangin/metro-ui"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-2 font-medium"
              >
                metro/ui
              </a>
            </p>
          </div>

          {/* Right: Animated Windows 8 Live Tile Flip Mosaic */}
          <div className="lg:col-span-6 min-w-0 grid grid-cols-2 sm:grid-cols-4 gap-3 auto-rows-[minmax(112px,auto)] sm:auto-rows-[118px] metro-parallax-reverse">
            {/* 3+ yrs Flipping Tile */}
            <div className="col-span-2 row-span-2 min-h-[210px] metro-flip metro-flip-auto metro-flip-delay-1 metro-animate-tile">
              <div className="metro-flip-inner">
                <div className="metro-flip-face metro-tile metro-tile-accent !p-5">
                  <div className="flex items-center justify-between text-xs text-white/85">
                    <span className="inline-flex items-center gap-1.5">
                      <Code2 size={14} /> Track Record
                    </span>
                    <span>2022–2026</span>
                  </div>
                  <div>
                    <div className="text-5xl font-extralight tracking-tight leading-none mb-2">
                      3+ yrs
                    </div>
                    <div className="text-sm text-white/85 leading-snug">
                      Shipping production fullstack web applications for real business operations.
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-white/85">Next.js · Node.js · PostgreSQL</div>
                </div>
                <div className="metro-flip-face metro-flip-back metro-tile metro-tile-accent !p-5">
                  <div className="flex items-center justify-between text-xs text-white/80 uppercase tracking-wider font-semibold">
                    <span>Core Domains</span>
                    <Sparkles size={14} />
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-light leading-tight">End-to-End Ownership</div>
                    <div className="text-xs text-white/85 leading-relaxed">
                      From database schema &amp; double-entry ledger to clean responsive Metro UI.
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[0.68rem] font-semibold bg-white/18 px-2 py-0.5 rounded-[2px]">Marketplace</span>
                    <span className="text-[0.68rem] font-semibold bg-white/18 px-2 py-0.5 rounded-[2px]">ERP</span>
                    <span className="text-[0.68rem] font-semibold bg-white/18 px-2 py-0.5 rounded-[2px]">Native AI</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Retail & Finance Flipping Tile */}
            <div className="col-span-2 row-span-1 metro-flip metro-flip-auto metro-flip-delay-2 metro-animate-tile">
              <div className="metro-flip-inner">
                <div className="metro-flip-face metro-tile metro-tile-deep !p-4">
                  <div className="flex items-start justify-between">
                    <span className="text-lg font-medium">Retail &amp; Finance</span>
                    <TrendingUp size={18} className="text-white/75" />
                  </div>
                  <div className="text-xs text-white/80">
                    ERP, double-entry ledger, POS &amp; settlement systems
                  </div>
                </div>
                <div className="metro-flip-face metro-flip-back metro-tile metro-tile-deep !p-4">
                  <div className="text-[0.68rem] uppercase tracking-wider text-white/65 font-semibold">
                    Business Impact
                  </div>
                  <div className="text-xs text-white/90 leading-relaxed">
                    Zero overselling · Audit-ready ledgers · Automated payout reconciliation
                  </div>
                </div>
              </div>
            </div>

            {/* Marketplace Flipping Tile */}
            <div className="col-span-1 row-span-1 metro-flip metro-flip-auto metro-flip-delay-3 metro-animate-tile">
              <div className="metro-flip-inner">
                <div className="metro-flip-face metro-tile metro-tile-glass !p-4">
                  <div className="flex items-start justify-between">
                    <ShoppingBag size={18} className="text-[var(--accent)]" />
                  </div>
                  <div className="text-xs font-semibold text-[var(--ink)]">Marketplace</div>
                </div>
                <div className="metro-flip-face metro-flip-back metro-tile metro-tile-glass !p-3.5 justify-center">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Commerce
                  </div>
                  <div className="text-[0.72rem] text-[var(--ink-2)] mt-1 leading-snug">
                    Split checkout &amp; escrow payouts
                  </div>
                </div>
              </div>
            </div>

            {/* AI-Native Flipping Tile */}
            <div className="col-span-1 row-span-1 metro-flip metro-flip-auto metro-flip-delay-4 metro-animate-tile">
              <div className="metro-flip-inner">
                <div className="metro-flip-face metro-tile metro-tile-surface !p-4">
                  <div className="flex items-start justify-between">
                    <Cpu size={18} className="text-[var(--accent)] metro-icon-float" />
                  </div>
                  <div className="text-xs font-semibold text-[var(--ink)]">AI-Native</div>
                </div>
                <div className="metro-flip-face metro-flip-back metro-tile metro-tile-surface !p-3.5 justify-center">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Agentic
                  </div>
                  <div className="text-[0.72rem] text-[var(--ink-2)] mt-1 leading-snug">
                    Faster delivery &amp; AI integration
                  </div>
                </div>
              </div>
            </div>

            {/* Dual-Face Auto-Peek Availability Tile */}
            <a
              href="#contact"
              className="col-span-2 sm:col-span-4 min-h-[82px] metro-tile metro-tile-hot metro-animate-tile metro-tile-peek metro-tile-live-peek metro-tile-pulse no-underline"
            >
              <div className="metro-tile-peek-inner">
                <div className="metro-tile-peek-face !flex-row items-center justify-between px-4 sm:px-5 gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Sparkles size={20} className="metro-icon-float shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[0.68rem] uppercase tracking-wider text-white/80 font-semibold">
                        Open for collaboration
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-white truncate">
                        Projects · Hiring · Consulting
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={18} className="shrink-0" />
                </div>
                <div className="metro-tile-peek-face metro-tile-peek-face-back !flex-row items-center justify-between px-4 sm:px-5 gap-3">
                  <div className="min-w-0">
                    <div className="text-[0.68rem] uppercase tracking-wider text-white/80 font-semibold">
                      Direct contact
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-white truncate">{PROFILE.email}</div>
                  </div>
                  <span className="text-xs font-semibold bg-white/15 px-2.5 py-1 rounded-[2px] shrink-0">
                    Inquiry →
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- SELECTED PROJECTS ---------- */}
      <MetroSection id="projects" className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-18 sm:py-22 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="metro-eyebrow mb-2">Case Studies</div>
            <h2 className="metro-display-lg text-[var(--ink)]">{t.projectsTitle}</h2>
          </div>

          <Tabs
            items={[
              { id: 'All', label: 'all' },
              { id: 'Marketplace', label: 'marketplace' },
              { id: 'ERP', label: 'erp & finance' },
              { id: 'AI', label: 'ai & agentic' },
            ]}
            activeId={projectCat}
            onChange={(id) => setProjectCat(id as ProjectCategory)}
            className="!border-b-0 !gap-x-4 !gap-y-1 flex-wrap max-w-full"
            tabClassName="!text-[0.95rem] !py-1.5"
          />
        </div>

        <div key={projectCat} className="grid md:grid-cols-2 gap-3.5">
          {filteredProjects.map((project) => (
            <Win8TiltTile
              key={project.id}
              variant={project.tone}
              className="!p-0 overflow-hidden metro-animate-tile group min-h-[180px]"
              onClick={() => setSelectedProject(project)}
            >
              <div className="flex flex-col sm:flex-row h-full">
                {/* Compact Thumbnail Side */}
                <div className="relative sm:w-44 lg:w-48 shrink-0 aspect-[16/9] sm:aspect-auto overflow-hidden border-b sm:border-b-0 sm:border-r border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <span className="absolute top-2 left-2 text-[0.62rem] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] bg-[#10213c]/75 backdrop-blur-sm text-white">
                    {project.category}
                  </span>
                </div>

                {/* Compact Content Side */}
                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 min-w-0 gap-3">
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-medium tracking-tight leading-snug">
                          {project.title}
                        </h3>
                      </div>
                      <span className="text-[0.68rem] font-mono opacity-75 shrink-0 pt-0.5">
                        {project.year}
                      </span>
                    </div>
                    <div className="text-[0.7rem] font-semibold opacity-90">{project.metric}</div>
                    <p className="text-xs leading-relaxed opacity-85 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1">
                      {project.stack.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className={`text-[0.65rem] font-medium px-1.5 py-0.5 rounded-[var(--r-xs)] ${
                            project.tone === 'glass'
                              ? 'bg-[var(--sunken)] text-[var(--ink-2)] border border-[var(--line)]'
                              : 'bg-white/15 text-white'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[0.72rem] font-semibold whitespace-nowrap">
                      Case study <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            </Win8TiltTile>
          ))}
        </div>

        {/* Featured Open Source Card: metro/ui */}
        <a
          href="https://github.com/faturnangin/metro-ui"
          target="_blank"
          rel="noreferrer"
          className="metro-card p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 no-underline hover:border-[var(--accent)] transition-colors group"
        >
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Featured Open Source</Badge>
              <Badge variant="neutral">MIT License</Badge>
              <Badge variant="ok">React &amp; Plain HTML</Badge>
            </div>
            <h3 className="text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
              metro/ui — Component Library &amp; Templates
            </h3>
            <p className="text-sm text-[var(--ink-2)] max-w-2xl">
              Open-source Metro / Swiss-editorial UI library powering this portfolio. Built with Tailwind CSS v4, Inter Variable, Flat &amp; Flat 3D modes, frosted background blur, and zero-dependency Plain HTML support.
            </p>
          </div>
          <span className="metro-btn metro-btn-secondary !py-2 !px-4 !text-xs shrink-0">
            <Github size={15} />
            View on GitHub
            <ExternalLink size={13} />
          </span>
        </a>
      </MetroSection>

      {/* ---------- SKILLS & DOMAIN MATRIX ---------- */}
      <MetroSection id="skills" className="border-y border-[var(--line)] bg-[var(--surface)]/55 py-18 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="metro-eyebrow">Capabilities</div>
              <h2 className="metro-display-lg text-[var(--ink)]">{t.skillsTitle}</h2>
              <div className="metro-progress-dots pt-1" role="status" aria-label="Streaming capabilities">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Tabs
                items={SKILL_GROUPS.map((g) => ({ id: g.id, label: g.label }))}
                activeId={skillTab}
                onChange={(id) => {
                  setSkillTab(id);
                  setSkillFilterActive(true);
                }}
                className="!border-b-0 !gap-x-4 !gap-y-1 flex-wrap max-w-full"
                tabClassName="!text-[0.95rem] !py-1.5"
              />
              {skillFilterActive && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSkillFilterActive(false)}
                >
                  ↻ Auto marquee
                </Button>
              )}
            </div>
          </div>

          {skillFilterActive ? (
            <div
              key={`filtered-${skillTab}`}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 metro-page-enter"
            >
              {(SKILL_GROUPS.find((g) => g.id === skillTab)?.items ?? []).map((skill) => (
                <Card
                  key={skill.name}
                  className="p-5 flex flex-col justify-between gap-4 metro-animate-tile !border-[var(--accent)] ring-1 ring-[var(--accent)]/25 bg-[color-mix(in_oklab,var(--accent-soft)_32%,var(--surface))]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
                      <Layers size={14} className="text-[var(--accent)]" />
                      {SKILL_GROUPS.find((g) => g.id === skillTab)?.label}
                    </span>
                    <Badge variant={skill.level === 'Specialist' ? 'accent' : 'ok'}>
                      {skill.level}
                    </Badge>
                  </div>
                  <div className="text-base font-medium text-[var(--ink)]">{skill.name}</div>
                </Card>
              ))}
            </div>
          ) : (
            <div
              key="marquee-mode"
              ref={marqueeRef}
              className="metro-marquee py-1 metro-page-enter"
              onMouseEnter={() => { marqueeHoveredRef.current = true; }}
              onMouseLeave={() => { marqueeHoveredRef.current = false; }}
            >
              <div className="metro-marquee-track">
                {[0, 1].map((dup) =>
                  SKILL_GROUPS.flatMap((group) =>
                    group.items.map((skill) => {
                      const isHighlighted = group.id === skillTab;
                      return (
                        <Card
                          key={`${dup}-${group.id}-${skill.name}`}
                          data-skill-group={group.id}
                          onClick={() => {
                            setSkillTab(group.id);
                            setSkillFilterActive(true);
                          }}
                          className={`w-64 shrink-0 p-5 flex flex-col justify-between gap-4 transition-all duration-200 cursor-pointer ${
                            isHighlighted
                              ? '!border-[var(--accent)] ring-1 ring-[var(--accent)]/30 bg-[color-mix(in_oklab,var(--accent-soft)_38%,var(--surface))]'
                              : 'opacity-85 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
                              <Layers size={14} className="text-[var(--accent)]" />
                              {group.label}
                            </span>
                            <Badge variant={skill.level === 'Specialist' ? 'accent' : 'ok'}>
                              {skill.level}
                            </Badge>
                          </div>
                          <div className="text-base font-medium text-[var(--ink)]">{skill.name}</div>
                        </Card>
                      );
                    })
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </MetroSection>

      {/* ---------- INTERACTIVE AI ADAPTER MOTION GRAPHIC ---------- */}
      <MetroSection className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-16 pb-2">
        <AIAdapterFlow />
      </MetroSection>

      {/* ---------- HOW I WORK (4-Step Process) ---------- */}
      <MetroSection className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-16 pb-2 space-y-6">
        <div>
          <div className="metro-eyebrow mb-2">{t.processEyebrow}</div>
          <h2 className="metro-display-lg text-[var(--ink)]">{t.processTitle}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PROCESS_STEPS.map((p) => (
            <Card key={p.step} className="p-5 space-y-2.5 metro-animate-tile">
              <span className="text-xs font-mono font-semibold text-[var(--accent)]">
                {p.step}
              </span>
              <h3 className="text-base font-semibold text-[var(--ink)]">
                {lang === 'id' ? p.titleId : p.title}
              </h3>
              <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                {lang === 'id' ? p.descId : p.desc}
              </p>
            </Card>
          ))}
        </div>
      </MetroSection>

      {/* ---------- EXPERIENCE ---------- */}
      <MetroSection id="experience" className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-18 space-y-8">
        <div>
          <div className="metro-eyebrow mb-2">Experience</div>
          <h2 className="metro-display-lg text-[var(--ink)]">{t.expTitle}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {EXPERIENCE.map((exp) => (
            <Card key={exp.period} className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="accent">{exp.period}</Badge>
                <span className="text-xs text-[var(--ink-3)] font-medium">{exp.domain}</span>
              </div>
              <div>
                <h3 className="text-xl font-medium text-[var(--ink)]">{exp.role}</h3>
                <p className="text-sm text-[var(--ink-2)] mt-2 leading-relaxed">{exp.summary}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.highlights.map((h) => (
                  <Badge key={h} variant="neutral">{h}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </MetroSection>

      {/* ---------- SERVICES ---------- */}
      <MetroSection id="services" className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--sunken)]/45 py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] w-80 h-80 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: 'var(--accent)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div>
            <div className="metro-eyebrow mb-2">Work With Me</div>
            <h2 className="metro-display-lg text-[var(--ink)]">{t.servicesTitle}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {SERVICES.map((svc, idx) => (
              <div
                key={svc.id}
                className={`min-h-[260px] metro-flip metro-flip-auto metro-flip-delay-${(idx % 3) + 1} metro-animate-tile cursor-pointer`}
                onClick={() => {
                  setEngagement(
                    svc.id === 'project'
                      ? 'Project Development'
                      : svc.id === 'hiring'
                        ? 'Full-Time / Contract Hiring'
                        : 'Technical Consulting'
                  );
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <div className="metro-flip-inner">
                  {/* Front Face */}
                  <div className={`metro-flip-face metro-tile metro-tile-${svc.tone} !p-6`}>
                    <div className="space-y-3">
                      <div className="text-xs font-semibold uppercase tracking-wider opacity-75">
                        {svc.eyebrow}
                      </div>
                      <h3 className="text-2xl font-light tracking-tight">{svc.title}</h3>
                      <p className="text-sm leading-relaxed opacity-85">{svc.description}</p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold opacity-80 pt-3 border-t border-current/15">
                      <span>Hover to view deliverables</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className={`metro-flip-face metro-flip-back metro-tile metro-tile-${svc.tone} !p-6`}>
                    <div className="space-y-3">
                      <div className="text-xs font-semibold uppercase tracking-wider opacity-75">
                        What&apos;s Included
                      </div>
                      <h3 className="text-xl font-medium tracking-tight">{svc.title}</h3>
                      <ul className="space-y-2 text-sm list-none p-0 m-0 pt-1">
                        {svc.points.map((pt) => (
                          <li key={pt} className="flex items-center gap-2 opacity-95">
                            <Check size={14} className="shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold pt-3 border-t border-current/15">
                      <span>Start a conversation</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </MetroSection>

      {/* ---------- CONTACT FORM ---------- */}
      <MetroSection id="contact" className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-18 sm:py-22">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="metro-eyebrow">Get In Touch</div>
            <h2 className="metro-display-lg text-[var(--ink)]">{t.contactTitle}</h2>
            <p className="metro-lead">{t.contactDesc}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={copyEmail}
                className="metro-btn metro-btn-secondary !py-1.5 !px-3 !text-xs"
              >
                {copiedEmail ? <Check size={14} className="text-[var(--ok)]" /> : <Copy size={14} />}
                {copiedEmail ? 'Copied!' : t.copyEmail}
              </button>
              <a
                href={`mailto:${PROFILE.email}?subject=15-min%20Discovery%20Call%20Request`}
                className="metro-btn metro-btn-primary !py-1.5 !px-3 !text-xs"
              >
                <CalendarClock size={14} />
                {t.bookCall}
              </a>
            </div>
            <div className="space-y-2.5 pt-2 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 text-[var(--ink)] hover:text-[var(--accent)] no-underline font-medium"
              >
                <Mail size={16} className="text-[var(--accent)]" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-[var(--ink)] hover:text-[var(--accent)] no-underline font-medium"
              >
                <Github size={16} className="text-[var(--accent)]" />
                github.com/faturnangin
              </a>
              <div className="flex items-center gap-2.5 text-[var(--ink-2)]">
                <Briefcase size={16} className="text-[var(--accent)]" />
                {PROFILE.location}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <form onSubmit={handleInquiry} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[var(--ink)]">Your name</label>
                    <Input
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Maya Okafor"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[var(--ink)]">Email address</label>
                    <Input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--ink)]">Engagement type</label>
                  <Select value={engagement} onChange={(e) => setEngagement(e.target.value)}>
                    <option>Project Development</option>
                    <option>Full-Time / Contract Hiring</option>
                    <option>Technical Consulting</option>
                    <option>AI Integration &amp; Agentic Workflow</option>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--ink)]">Project / role details</label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me briefly about your goals, timeline, or domain..."
                  />
                </div>

                <Checkbox
                  checked={needNda}
                  onChange={setNeedNda}
                  label="I'd like to discuss under an NDA before sharing sensitive details"
                />

                <Button type="submit" variant="primary" className="w-full" disabled={sending}>
                  {sending ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Sending inquiry...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send inquiry
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </MetroSection>

      {/* ---------- FAQ ---------- */}
      <MetroSection className="max-w-4xl w-full mx-auto px-5 sm:px-8 pb-18">
        <div className="mb-6">
          <div className="metro-eyebrow mb-2">FAQ</div>
          <h2 className="metro-display-lg text-[var(--ink)]">Common questions</h2>
        </div>
        <Accordion items={FAQ_ITEMS} />
      </MetroSection>

      {/* ---------- FOOTER ---------- */}
      <footer className="mt-auto border-t border-[var(--line)] bg-[var(--surface)]/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-3)]">
          <div className="font-semibold text-[var(--ink)]">
            {PROFILE.name} · Fullstack Developer
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-[var(--ink-2)] hover:text-[var(--ink)] no-underline">
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="text-[var(--ink-2)] hover:text-[var(--ink)] no-underline">
              Email
            </a>
            <span>
              Built with{' '}
              <a
                href="https://github.com/faturnangin/metro-ui"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--ink-2)] hover:text-[var(--accent)] underline underline-offset-2 font-medium"
              >
                metro/ui
              </a>
            </span>
          </div>
        </div>
      </footer>

      {/* ---------- Project Case Study Modal ---------- */}
      <Modal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ''}
        subtitle={
          selectedProject ? `${selectedProject.category} · ${selectedProject.role} · ${selectedProject.year}` : undefined
        }
      >
        {selectedProject && (
          <div className="space-y-4 text-sm">
            <div className="w-full h-44 sm:h-48 rounded-[var(--r-page)] overflow-hidden border border-[var(--line)]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="metro-eyebrow mb-1">Problem</div>
              <p className="text-[var(--ink-2)] leading-relaxed">{selectedProject.problem}</p>
            </div>
            <div>
              <div className="metro-eyebrow mb-1">Architecture</div>
              <p className="text-[var(--ink-2)] leading-relaxed">{selectedProject.architecture}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-[var(--r-page)] bg-[var(--sunken)]/70 border border-[var(--line)] space-y-1">
                <div className="metro-eyebrow text-[var(--accent)]">Key Decision</div>
                <p className="text-xs text-[var(--ink)] leading-relaxed">{selectedProject.decision}</p>
              </div>
              <div className="p-3 rounded-[var(--r-page)] bg-[var(--sunken)]/70 border border-[var(--line)] space-y-1">
                <div className="metro-eyebrow">Trade-off</div>
                <p className="text-xs text-[var(--ink-2)] leading-relaxed">{selectedProject.tradeoff}</p>
              </div>
            </div>
            <div>
              <div className="metro-eyebrow mb-1.5">Key Impact</div>
              <ul className="space-y-1.5 list-none p-0 m-0 text-[var(--ink)]">
                {selectedProject.impact.map((imp) => (
                  <li key={imp} className="flex items-start gap-2">
                    <Check size={14} className="text-[var(--ok)] mt-0.5 shrink-0" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {selectedProject.stack.map((tech) => (
                <Badge key={tech} variant="neutral">{tech}</Badge>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[var(--line)]">
              <Button variant="secondary" size="sm" onClick={() => setSelectedProject(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setEngagement('Project Development');
                  setMessage(`Interested in a project similar to: ${selectedProject.title}`);
                  setSelectedProject(null);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Discuss similar project
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ---------- Mobile Floating Glow Menu Popover (Metro square corners) ---------- */}
      <div
        ref={mobileNavRef}
        className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2.5"
      >
        {/* Popover Menu */}
        {mobileNavOpen && (
          <div
            role="menu"
            className="metro-float w-56 p-1.5 space-y-0.5 rounded-[var(--r-page)]"
            style={{
              boxShadow:
                '0 18px 42px -10px rgba(0,0,0,0.45), 0 0 28px -6px color-mix(in oklab, var(--accent) 45%, transparent)',
            }}
          >
            {[
              { id: 'projects', label: 'Projects', Icon: FolderKanban },
              { id: 'skills', label: 'Skills', Icon: Layers },
              { id: 'experience', label: 'Experience', Icon: Briefcase },
              { id: 'services', label: 'Services', Icon: Sparkles },
              { id: 'contact', label: 'Contact', Icon: Mail },
            ].map(({ id, label, Icon }) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  role="menuitem"
                  onClick={() => {
                    setActiveSection(id);
                    setMobileNavOpen(false);
                  }}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-[var(--r-xs)] no-underline text-sm transition-colors ${
                    isActive
                      ? 'bg-[var(--accent)] text-white font-semibold'
                      : 'text-[var(--ink)] hover:bg-[var(--sunken)] font-medium'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon size={16} />
                    <span>{label}</span>
                  </span>
                  {isActive && <Check size={14} />}
                </a>
              );
            })}
          </div>
        )}

        {/* Glowing Metro Trigger Button (inspired by reference, sharp Metro corners) */}
        <button
          type="button"
          onClick={() => setMobileNavOpen((o) => !o)}
          aria-expanded={mobileNavOpen}
          aria-label="Open section menu"
          className="relative inline-flex items-center gap-3 px-4 py-2.5 rounded-[var(--r-page)] border border-white/20 text-white text-sm font-semibold cursor-pointer overflow-hidden transition-transform duration-150 active:scale-95"
          style={{
            background:
              'linear-gradient(110deg, color-mix(in oklab, var(--accent) 82%, #0b1220) 0%, #0d1526 58%, color-mix(in oklab, var(--accent) 32%, #0b1220) 100%)',
            boxShadow:
              '0 14px 30px -6px rgba(0,0,0,0.5), 0 0 26px -4px color-mix(in oklab, var(--accent) 65%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}
        >
          <ChevronUp
            size={16}
            className={`transition-transform duration-200 ${mobileNavOpen ? 'rotate-180' : 'rotate-0'}`}
          />
          <span className="inline-flex -space-x-1.5" aria-hidden="true">
            <span className="w-5 h-5 rounded-[2px] bg-white/15 border border-white/25 inline-flex items-center justify-center">
              <FolderKanban size={11} />
            </span>
            <span className="w-5 h-5 rounded-[2px] bg-[var(--accent)] border border-white/30 inline-flex items-center justify-center">
              <Layers size={11} />
            </span>
            <span className="w-5 h-5 rounded-[2px] bg-[var(--tile-hot)] border border-white/25 inline-flex items-center justify-center">
              <Sparkles size={11} />
            </span>
          </span>
          <span className="capitalize tracking-tight">
            {activeSection || 'Menu'}
          </span>
        </button>
      </div>

      <Toast message={toast} />
    </div>
  );
}
