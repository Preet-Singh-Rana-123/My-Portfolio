import { Zap } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'
import { skills, codingProfiles } from '../data/portfolioData'
import CodingProfilesLive from '../components/CodingProfilesLive'

export default function SkillsPage() {
  const { universeData, personality } = useUniverse()

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12 pb-20">
      {/* Page Comic Issue Header */}
      <div className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 sm:p-8 bg-halftone-dots">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <span className="rounded border-2 border-black bg-[var(--verse-accent)] px-3 py-1 font-comic text-base text-black shadow-[2px_2px_0px_#000]">
              ISSUE #03
            </span>
            <span className="narrative-box">
              HERO ARSENAL // {universeData.dimension}
            </span>
          </div>
          <span className="font-tech text-xs uppercase tracking-widest text-[var(--verse-muted)]">
            POWERS FULLY CHARGED
          </span>
        </div>

        <div className="mt-6 space-y-4">
          <h1 className="font-comic text-4xl tracking-wide uppercase text-[var(--verse-text)] glitch-text sm:text-5xl lg:text-6xl">
            SUPERPOWERS, TOOLKIT & COMBAT TELEMETRY
          </h1>
          <p className="max-w-3xl font-tech text-base leading-relaxed text-[var(--verse-muted)] sm:text-lg">
            A versatile arsenal engineered across high-level reactive web frameworks and low-level
            systems programming. Explore the weapon systems, runtime proficiencies, and live algorithmic
            problem-solving telemetry below.
          </p>
        </div>
      </div>

      {/* Active Spider-Hero Tactical Evaluation of Arsenal */}
      {personality?.skillsReview && (
        <div className="comic-panel rounded-xl bg-[var(--verse-card)] p-5 sm:p-6 border-3 border-black shadow-[4px_4px_0px_#000]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-2.5">
            <div className="flex items-center gap-2 font-comic text-base uppercase text-[var(--verse-primary)]">
              <span className="text-xl">{personality.emblem}</span>
              <span>{personality.hero} ({personality.alias}) Tactical Evaluation</span>
            </div>
            <span className="rounded bg-black px-2 py-0.5 font-comic text-xs tracking-wider text-[var(--verse-accent)]">
              {personality.skillsReview.tag}
            </span>
          </div>
          <p className="mt-3 font-comic text-lg text-[var(--verse-text)] tracking-wide uppercase leading-relaxed sm:text-xl">
            &ldquo;{personality.skillsReview.commentary}&rdquo;
          </p>
        </div>
      )}

      {/* Superpowers Grid (Languages, Frameworks, Tools, Attributes) */}
      <section className="space-y-6">
        <div className="border-b-3 border-black pb-3 flex items-center justify-between">
          <div>
            <div className="narrative-box">ARSENAL BREAKDOWN</div>
            <h2 className="mt-2 font-comic text-3xl tracking-wider uppercase text-[var(--verse-text)] glitch-text sm:text-4xl">
              EQUIPPED SUPERPOWERS
            </h2>
          </div>
          <Zap className="h-8 w-8 text-[var(--verse-primary)]" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.title}
              className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 transition-all hover:bg-[var(--verse-card-hover)] space-y-5"
            >
              <div className="flex items-center justify-between border-b-2 border-black pb-3">
                <h3 className="font-comic text-2xl uppercase tracking-wider text-[var(--verse-text)]">
                  {group.title}
                </h3>
                <span className="rounded border-2 border-black bg-[var(--verse-primary)] px-2.5 py-0.5 font-comic text-xs text-white shadow-[2px_2px_0px_#000]">
                  {group.badge}
                </span>
              </div>

              <div className="space-y-4">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-lg border-2 border-black bg-[var(--verse-paper)] p-3.5 shadow-[2px_2px_0px_#000]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-tech text-sm font-bold text-[var(--verse-text)] uppercase">
                        {item.name}
                      </span>
                      <span className="font-comic text-sm tracking-wider text-[var(--verse-accent)]">
                        POWER: {item.power}%
                      </span>
                    </div>

                    {/* Comic Power Bar */}
                    <div className="mt-2 h-3 w-full rounded border-2 border-black bg-black/40 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--verse-primary)] via-[var(--verse-secondary)] to-[var(--verse-accent)] transition-all duration-500"
                        style={{ width: `${item.power}%` }}
                      />
                    </div>

                    <p className="mt-2 font-tech text-xs text-[var(--verse-muted)]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Coding Profiles Telemetry */}
      <CodingProfilesLive profiles={codingProfiles} />
    </div>
  )
}
