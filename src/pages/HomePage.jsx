import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Terminal, Radio, Shield, Star, Rocket, Zap } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'
import { UNIVERSES } from '../constants/universes'
import { quickStats, multiverseQuotes } from '../data/portfolioData'
import profilePic from '../assets/My-Profile-Pic.jpeg'
import ComicMarquee from '../components/ComicMarquee'

export default function HomePage() {
  const { universe, universeData, personality, switchUniverse, triggerThwip } = useUniverse()

  return (
    <div className="space-y-12 pb-16">
      {/* Animated Comic Marquee */}
      <ComicMarquee />

      {/* Hero Splash Page Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="comic-panel relative overflow-hidden rounded-2xl bg-[var(--verse-card)] p-6 sm:p-10 lg:p-14 bg-halftone-dots">
          {/* Subtle Ambient Spider Glow */}
          <div
            className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-40 blur-3xl"
            style={{ backgroundColor: universeData.accentColor }}
          />
          <div
            className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
            style={{ backgroundColor: universeData.secondaryColor }}
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            {/* Left Hero Content */}
            <div className="space-y-6">
              {/* Comic Issue Tag / Badge */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="narrative-box">
                  DIMENSION LOG // {universeData.dimension}
                </span>
                <span className="rounded border-2 border-black bg-[var(--verse-paper)] px-3 py-1 font-tech text-xs font-bold uppercase tracking-wider text-[var(--verse-text)] shadow-[2px_2px_0px_#000]">
                  PORTFOLIO ISSUE #2026
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[var(--verse-secondary)] px-3 py-0.5 font-comic text-xs tracking-wide text-black shadow-[2px_2px_0px_#000]">
                  <span className="h-2 w-2 rounded-full bg-black animate-ping" />
                  ONLINE IN MULTIVERSE
                </span>
              </div>

              {/* Main Headline with Across the Spider-Verse style */}
              <div className="space-y-3">
                <p className="font-tag text-lg text-[var(--verse-accent)] sm:text-xl">
                  &gt; Meet Preet Singh Rana
                </p>
                <h1 className="font-comic text-5xl tracking-wide uppercase text-[var(--verse-text)] glitch-text sm:text-6xl lg:text-7xl leading-none">
                  BUILDING SYSTEMS & WEB APPS ACROSS THE CODE-VERSE.
                </h1>
                <p className="max-w-2xl font-tech text-base leading-relaxed text-[var(--verse-muted)] sm:text-lg">
                  Computer Science engineer focused on zero-latency terminal tooling in <strong className="text-[var(--verse-text)]">C++17 (Texti)</strong>,
                  dynamic financial telemetry with <strong className="text-[var(--verse-text)]">React & Chart.js</strong>,
                  and sub-100ms real-time collaborative sync with <strong className="text-[var(--verse-text)]">WebSockets & CRDTs</strong>.
                  Turning complex computer science fundamentals into kinetic, reliable experiences.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/projects"
                  onClick={(e) => triggerThwip(e.clientX, e.clientY, 'MISSIONS!')}
                  className="comic-btn-primary"
                >
                  <span>EXPLORE MISSIONS</span>
                  <Rocket className="h-4 w-4" />
                </Link>

                <Link
                  to="/contact"
                  onClick={(e) => triggerThwip(e.clientX, e.clientY, 'COMM!')}
                  className="comic-btn-secondary"
                >
                  <span>OPEN COMM-LINK</span>
                  <Radio className="h-4 w-4 text-[var(--verse-secondary)]" />
                </Link>

                <button
                  type="button"
                  onClick={(e) => triggerThwip(e.clientX, e.clientY, 'THWIP!')}
                  className="comic-btn-accent"
                >
                  <span>WEB-SHOOTER (THWIP!)</span>
                  <Sparkles className="h-4 w-4 text-black" />
                </button>
              </div>

              {/* Quick Tech Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t-2 border-black/20">
                <span className="font-comic text-xs uppercase tracking-widest text-[var(--verse-muted)]">
                  PRIMARY WEAPONS:
                </span>
                {['C++17', 'React.js', 'Redux', 'Node.js', 'Chart.js', 'CRDT (Y.js)', 'Docker', 'AWS'].map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-black bg-[var(--verse-paper)] px-2 py-0.5 font-tech text-[11px] font-semibold text-[var(--verse-text)] shadow-[1.5px_1.5px_0px_#000]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Hero Image Card - Comic Book Halftone Portrait */}
            <div className="relative flex flex-col items-center">
              {/* Floating Sound Burst Sticker */}
              <div
                className="sfx-sticker absolute -top-5 -right-3 z-20 cursor-pointer bg-[var(--verse-accent)] px-4 py-1.5 text-black"
                onClick={(e) => triggerThwip(e.clientX, e.clientY, 'THWIP!')}
              >
                <span className="text-xl tracking-wider">THWIP!</span>
              </div>

              {/* Angled Comic Photo Frame */}
              <div className="group relative w-full max-w-sm rotate-[-1.5deg] overflow-hidden rounded-xl border-4 border-black bg-[var(--verse-paper)] shadow-[8px_8px_0px_#000] transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]">
                {/* Comic Top Bar */}
                <div className="flex items-center justify-between border-b-3 border-black bg-black px-3 py-2 text-white">
                  <span className="font-comic text-xs tracking-wider text-[var(--verse-accent)]">
                    OPERATIVE DOSSIER // PREET
                  </span>
                  <span className="font-tech text-[10px] uppercase tracking-widest text-[var(--verse-secondary)]">
                    LVL 8.41 CSE
                  </span>
                </div>

                <div className="relative aspect-[4/4] overflow-hidden bg-black">
                  <img
                    src={profilePic}
                    alt="Preet Singh portrait"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Halftone Screentone Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-halftone-dots opacity-40" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-4 text-white">
                    <p className="font-comic text-2xl uppercase tracking-wider text-[var(--verse-accent)]">
                      Preet Singh Rana
                    </p>
                    <p className="font-tech text-xs uppercase tracking-widest text-white/90">
                      Full-Stack & Systems Developer
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t-3 border-black bg-[var(--verse-accent)] px-4 py-2.5 font-comic text-sm uppercase text-black">
                  <span>SPECIALIZATION: SYSTEMS & WEBSOCKETS</span>
                  <span className="rounded bg-black px-2 py-0.5 text-white font-tech text-xs">
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Under-Card Quote Tape */}
              <div className="mt-4 rotate-[1deg] rounded border-2 border-black bg-[var(--verse-secondary)] px-4 py-1.5 font-comic text-xs tracking-wider uppercase text-black shadow-[3px_3px_0px_#000]">
                ★ &ldquo;ANYONE CAN WEAR THE MASK. ANYONE CAN SHIP CODE.&rdquo; ★
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Spider-Hero Persona Briefing & In-Place Switcher */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="comic-panel relative overflow-hidden rounded-xl bg-[var(--verse-card)] p-5 sm:p-7 border-3 border-black shadow-[6px_6px_0px_#000]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-black bg-[var(--verse-accent)] text-xl shadow-[2px_2px_0px_#000]">
                {personality?.emblem}
              </span>
              <div>
                <span className="rounded bg-black px-2 py-0.5 font-comic text-xs tracking-wider text-[var(--verse-accent)]">
                  {personality?.homeGreeting?.badge}
                </span>
                <h3 className="font-comic text-lg uppercase tracking-wider text-[var(--verse-text)]">
                  {personality?.hero} ({personality?.alias}) • {personality?.dimension}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded border border-black bg-[var(--verse-paper)] px-2.5 py-1 font-tech text-xs font-bold text-[var(--verse-muted)]">
                &ldquo;{personality?.tagline}&rdquo;
              </span>
            </div>
          </div>

          <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="comic-speech p-4 sm:p-5 text-[var(--verse-text)]">
              <p className="font-comic text-xl tracking-wide uppercase text-[var(--verse-primary)] mb-1">
                &ldquo;{personality?.homeGreeting?.headline}&rdquo;
              </p>
              <p className="font-tech text-sm leading-relaxed text-[var(--verse-text)]">
                {personality?.homeGreeting?.speech}
              </p>
            </div>

            {/* In-Place Hero Persona Quick Switcher */}
            <div className="flex flex-col gap-2 rounded-lg border-2 border-black bg-[var(--verse-paper)] p-3 shadow-[2px_2px_0px_#000]">
              <p className="font-comic text-xs uppercase tracking-wider text-[var(--verse-muted)]">
                HEAR ANOTHER SPIDER-HERO:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {UNIVERSES.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => switchUniverse(u.id)}
                    className={`rounded border-2 border-black px-2.5 py-1 font-tech text-xs font-bold transition-transform hover:scale-105 active:scale-95 ${
                      universe === u.id
                        ? 'bg-[var(--verse-primary)] text-white shadow-[2px_2px_0px_#000]'
                        : 'bg-[var(--verse-card)] text-[var(--verse-text)] hover:bg-[var(--verse-card-hover)]'
                    }`}
                  >
                    {u.hero.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Mission Stats Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {quickStats.map((stat, idx) => (
            <div
              key={idx}
              className="comic-panel-static rounded-lg bg-[var(--verse-card)] p-4 sm:p-5 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between border-b-2 border-black pb-2">
                <span className="font-tech text-xs font-bold uppercase text-[var(--verse-muted)]">
                  {stat.label}
                </span>
                <span className="rounded border border-black bg-[var(--verse-accent)] px-1.5 py-0.2 font-comic text-[11px] text-black">
                  {stat.badge}
                </span>
              </div>
              <p className="mt-2 font-comic text-4xl tracking-wider text-[var(--verse-text)] glitch-text-sm">
                {stat.value}
              </p>
              <p className="mt-1 font-tech text-xs text-[var(--verse-muted)]">{stat.subtext}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Multiverse Portal Jump Cards (Direct Access to Every Page) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b-3 border-black pb-4 mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="narrative-box">THE MULTIVERSE PORTALS</div>
            <h2 className="mt-2 font-comic text-3xl tracking-wider uppercase text-[var(--verse-text)] glitch-text sm:text-4xl">
              EXPLORE THE PORTFOLIO SECTORS
            </h2>
            <p className="font-tech text-xs tracking-widest uppercase text-[var(--verse-muted)]">
              Jump through comic issues for in-depth information
            </p>
          </div>
          <span className="font-comic text-sm tracking-wider text-[var(--verse-primary)] uppercase">
            4 ACTIVE DIMENSIONS
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Portal 1: Origin Story */}
          <Link
            to="/about"
            onClick={(e) => triggerThwip(e.clientX, e.clientY, 'ORIGIN!')}
            className="comic-panel group flex flex-col justify-between rounded-xl bg-[var(--verse-card)] p-6 transition-all hover:bg-[var(--verse-card-hover)]"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-black pb-3">
                <span className="rounded border border-black bg-[var(--verse-primary)] px-2 py-0.5 font-comic text-xs text-white">
                  ISSUE #01
                </span>
                <Shield className="h-5 w-5 text-[var(--verse-primary)]" />
              </div>
              <h3 className="mt-4 font-comic text-2xl tracking-wider uppercase text-[var(--verse-text)] group-hover:text-[var(--verse-primary)] transition-colors">
                ORIGIN STORY
              </h3>
              <p className="mt-2 font-tech text-xs leading-relaxed text-[var(--verse-muted)]">
                The journey, developer philosophy, academic milestones at LPU, and verified credentials.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t-2 border-black/20 pt-3 font-comic text-xs tracking-wider uppercase text-[var(--verse-primary)]">
              <span>EXPLORE ORIGIN</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          {/* Portal 2: Multiverse Missions */}
          <Link
            to="/projects"
            onClick={(e) => triggerThwip(e.clientX, e.clientY, 'BUILDS!')}
            className="comic-panel group flex flex-col justify-between rounded-xl bg-[var(--verse-card)] p-6 transition-all hover:bg-[var(--verse-card-hover)]"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-black pb-3">
                <span className="rounded border border-black bg-[var(--verse-secondary)] px-2 py-0.5 font-comic text-xs text-black">
                  ISSUE #02
                </span>
                <Terminal className="h-5 w-5 text-[var(--verse-secondary)]" />
              </div>
              <h3 className="mt-4 font-comic text-2xl tracking-wider uppercase text-[var(--verse-text)] group-hover:text-[var(--verse-secondary)] transition-colors">
                ACTIVE MISSIONS
              </h3>
              <p className="mt-2 font-tech text-xs leading-relaxed text-[var(--verse-muted)]">
                Texti Terminal Editor (C++17), Finance Tracker (React/Redux/Chart.js), and Real-Time Collaboration (CRDTs).
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t-2 border-black/20 pt-3 font-comic text-xs tracking-wider uppercase text-[var(--verse-secondary)]">
              <span>VIEW MISSIONS</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          {/* Portal 3: Hero Arsenal */}
          <Link
            to="/skills"
            onClick={(e) => triggerThwip(e.clientX, e.clientY, 'ARSENAL!')}
            className="comic-panel group flex flex-col justify-between rounded-xl bg-[var(--verse-card)] p-6 transition-all hover:bg-[var(--verse-card-hover)]"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-black pb-3">
                <span className="rounded border border-black bg-[var(--verse-accent)] px-2 py-0.5 font-comic text-xs text-black">
                  ISSUE #03
                </span>
                <Zap className="h-5 w-5 text-[var(--verse-accent)]" />
              </div>
              <h3 className="mt-4 font-comic text-2xl tracking-wider uppercase text-[var(--verse-text)] group-hover:text-[var(--verse-accent)] transition-colors">
                HERO ARSENAL
              </h3>
              <p className="mt-2 font-tech text-xs leading-relaxed text-[var(--verse-muted)]">
                Core superpowers, framework proficiencies, plus LIVE LeetCode and GFG Telemetry.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t-2 border-black/20 pt-3 font-comic text-xs tracking-wider uppercase text-[var(--verse-accent)]">
              <span>INSPECT WEAPONS</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          {/* Portal 4: Comm-Link */}
          <Link
            to="/contact"
            onClick={(e) => triggerThwip(e.clientX, e.clientY, 'CONTACT!')}
            className="comic-panel group flex flex-col justify-between rounded-xl bg-[var(--verse-card)] p-6 transition-all hover:bg-[var(--verse-card-hover)]"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-black pb-3">
                <span className="rounded border border-black bg-white px-2 py-0.5 font-comic text-xs text-black">
                  ISSUE #04
                </span>
                <Radio className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-4 font-comic text-2xl tracking-wider uppercase text-[var(--verse-text)] group-hover:text-[var(--verse-primary)] transition-colors">
                COMM-LINK
              </h3>
              <p className="mt-2 font-tech text-xs leading-relaxed text-[var(--verse-muted)]">
                Dispatch an encrypted message, book collaboration sessions, or connect across socials.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t-2 border-black/20 pt-3 font-comic text-xs tracking-wider uppercase text-[var(--verse-primary)]">
              <span>TRANSMIT SIGNAL</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </section>

      {/* Multiverse Quotes Carousel / Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="comic-panel-static rounded-xl bg-[var(--verse-paper)] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-comic text-sm uppercase text-[var(--verse-secondary)]">
            <Star className="h-4 w-4 fill-current" />
            <span>MULTIVERSE BROADCAST WIRE</span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {multiverseQuotes.slice(0, 2).map((item, idx) => (
              <blockquote
                key={idx}
                className="rounded-lg border-2 border-black bg-[var(--verse-card)] p-4 shadow-[3px_3px_0px_#000]"
              >
                <p className="font-comic text-lg tracking-wide text-[var(--verse-text)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <cite className="mt-2 block font-tech text-xs text-[var(--verse-muted)] not-italic font-bold">
                  — {item.author}
                </cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
