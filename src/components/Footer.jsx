import { Link } from 'react-router-dom'
import { ArrowUp, Code, Radio } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { useUniverse } from '../context/useUniverse'
import { navItems, contactDetails } from '../data/portfolioData'

export default function Footer() {
  const { universeData, triggerThwip } = useUniverse()

  const scrollToTop = (e) => {
    triggerThwip(e.clientX, e.clientY, 'THWIP UP!')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative mt-20 border-t-4 border-black bg-[var(--verse-card)] text-[var(--verse-text)] shadow-[0_-6px_0px_#000]">
      {/* Decorative Comic Top Tape */}
      <div className="flex items-center justify-between border-b-2 border-black bg-[var(--verse-primary)] px-4 py-1 text-xs font-bold uppercase tracking-widest text-white select-none">
        <span>DIMENSIONAL ANCHOR: {universeData.dimension}</span>
        <span className="hidden sm:inline">MULTIVERSE BROADCAST PROTOCOL // 2026</span>
        <span>STATUS: 100% OPERATIONAL</span>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Col 1: Bio & Persona */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded border-3 border-black bg-[var(--verse-secondary)] font-comic text-xl text-black shadow-[3px_3px_0px_#000]">
                PS
              </span>
              <div>
                <h3 className="font-comic text-2xl tracking-wider text-[var(--verse-text)] glitch-text">
                  PREET SINGH RANA
                </h3>
                <p className="font-tech text-xs tracking-widest text-[var(--verse-muted)] uppercase">
                  Full-Stack & Systems Operative
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[var(--verse-muted)]">
              Building high-performance software across the multiverse with React, Rust, and C++.
              Believer in clean systems architecture, deterministic state models, and vibrant,
              unapologetic visual craft.
            </p>

            <div className="inline-block rounded border-2 border-black bg-[var(--verse-accent)] px-3 py-1 font-comic text-sm tracking-wider text-black shadow-[3px_3px_0px_#000]">
              &ldquo;Anyone can wear the mask. Anyone can build great things.&rdquo;
            </div>
          </div>

          {/* Col 2: Multiverse Portals / Pages */}
          <div className="space-y-3">
            <h4 className="font-comic text-lg tracking-wider uppercase text-[var(--verse-primary)]">
              MULTIVERSE PORTALS
            </h4>
            <ul className="space-y-2 font-tech text-sm">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={(e) => triggerThwip(e.clientX, e.clientY, 'JUMP!')}
                    className="group inline-flex items-center gap-2 text-[var(--verse-muted)] transition-colors hover:text-[var(--verse-secondary)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--verse-primary)] transition-transform group-hover:scale-150" />
                    <span>{item.label}</span>
                    <span className="text-[10px] text-[var(--verse-muted)] opacity-60">[{item.badge}]</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Signals & Socials */}
          <div className="space-y-3">
            <h4 className="font-comic text-lg tracking-wider uppercase text-[var(--verse-secondary)]">
              COMM TRANSMISSIONS
            </h4>
            <div className="flex flex-col gap-2 text-sm font-tech">
              <a
                href={`mailto:${contactDetails.email}`}
                className="text-[var(--verse-muted)] hover:text-[var(--verse-primary)] truncate"
              >
                ✉ {contactDetails.email}
              </a>
              <span className="text-[var(--verse-muted)]">
                📍 {contactDetails.location}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="https://github.com/Preet-Singh-Rana-123"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded border-2 border-black bg-[var(--verse-card)] text-[var(--verse-text)] shadow-[2px_2px_0px_#000] hover:bg-[var(--verse-primary)] hover:text-white transition-all"
                title="GitHub"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/preet-singh-rana"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded border-2 border-black bg-[var(--verse-card)] text-[var(--verse-text)] shadow-[2px_2px_0px_#000] hover:bg-[#0077b5] hover:text-white transition-all"
                title="LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="https://leetcode.com/u/preet-singh-rana-123/"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded border-2 border-black bg-[var(--verse-card)] text-[var(--verse-text)] shadow-[2px_2px_0px_#000] hover:bg-[var(--verse-accent)] hover:text-black transition-all"
                title="LeetCode"
              >
                <Code className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="flex h-9 w-9 items-center justify-center rounded border-2 border-black bg-[var(--verse-card)] text-[var(--verse-text)] shadow-[2px_2px_0px_#000] hover:bg-[var(--verse-secondary)] hover:text-black transition-all"
                title="Comm-Link"
              >
                <Radio className="h-4 w-4" />
              </Link>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToTop}
                className="comic-btn-secondary w-full py-1.5 text-xs flex items-center justify-center gap-1.5"
              >
                <span>THWIP TO TOP</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-black/20 pt-6 text-center font-tech text-xs text-[var(--verse-muted)] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Preet Singh Rana. Designed in Spider-Verse Comic Aesthetic.
          </p>
          <p className="max-w-md text-[11px] opacity-75">
            Spider-Man & Across the Spider-Verse are trademarks of Marvel & Sony Pictures.
            This portfolio is an artistic personal fan homage showcasing coding prowess.
          </p>
        </div>
      </div>
    </footer>
  )
}
