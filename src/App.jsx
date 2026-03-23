import { useEffect, useState } from 'react'
import CodingProfilesSection from './components/CodingProfilesSection'
import Navbar from './components/Navbar'
import ProjectsSection from './components/ProjectsSection'
import {
  achievements,
  certificates,
  codingProfiles,
  education,
  navItems,
  projects,
  skills,
} from './data/portfolioData'
import profilePic from './assets/My-Profile-Pic.jpeg'

function App() {
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const isDark = theme === 'dark'

  return (
    <div className="min-h-screen bg-[var(--sand)] text-[var(--ink)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <Navbar
          items={navItems}
          theme={theme}
          onToggleTheme={() => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))}
        />

        <main className="flex flex-col gap-8">
          <section
            id="home"
            className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-[var(--paper)] shadow-[0_30px_80px_rgba(23,31,38,0.08)]"
          >
            <div
              className="absolute inset-0"
              style={{
                background: isDark
                  ? 'radial-gradient(circle at top left, rgba(77,184,167,0.18), transparent 26%), radial-gradient(circle at 80% 18%, rgba(56,142,156,0.18), transparent 24%), linear-gradient(135deg, rgba(14,28,33,0.98), rgba(9,19,23,0.94))'
                  : 'radial-gradient(circle at top left, rgba(247,176,61,0.22), transparent 28%), radial-gradient(circle at 80% 20%, rgba(37,99,235,0.12), transparent 24%), linear-gradient(135deg, rgba(255,255,255,0.96), rgba(250,244,233,0.92))',
              }}
            />
            <div className="relative grid gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-start lg:px-14 lg:py-14">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--muted)] backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  Portfolio / 2026
                </div>

                <div className="max-w-3xl space-y-6">
                  <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--muted)]">
                    Preet Singh
                  </p>
                  <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-[var(--ink)] sm:text-6xl lg:text-7xl">
                    Building clean, reliable products with React, Rust, and a
                    builder&apos;s mindset.
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                    Computer Science student focused on practical systems, responsive
                    interfaces, and collaborative products. I enjoy turning ideas into
                    polished experiences, whether that means crafting a fast terminal
                    editor in Rust or shipping a real-time web app with React.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a className="btn-primary" href="mailto:preetrana1263@gmail.com">
                    Let&apos;s connect
                  </a>
                  <a
                    className="btn-secondary"
                    href="https://github.com/Preet-Singh-Rana-123"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View GitHub
                  </a>
                  <a
                    className="btn-secondary"
                    href="https://www.linkedin.com/in/preet-singh-rana"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open LinkedIn
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:self-start">
                <div className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white/70 shadow-[0_18px_50px_rgba(23,31,38,0.12)] backdrop-blur">
                  <div
                    className="relative aspect-[4/3] overflow-hidden"
                    style={{
                      background: isDark
                        ? 'linear-gradient(145deg, rgba(21,42,46,0.94), rgba(12,25,29,0.98))'
                        : 'linear-gradient(145deg, rgba(243,226,194,0.9), rgba(255,250,242,0.95))',
                    }}
                  >
                    <img
                      src={profilePic}
                      alt="Preet Singh portrait"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-black/10 px-5 py-4">
                    <div>
                      <p className="text-base font-semibold text-[var(--ink)]">Preet Singh</p>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        React • Rust • Full-stack
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--ink)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--paper)]">
                      Open
                    </span>
                  </div>
                </div>

                <div className="rotate-[-2deg] rounded-[1.75rem] border border-black/10 bg-[var(--ink)] p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.28)]">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                    Current focus
                  </p>
                  <p className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
                    Fast interfaces, real-time systems, and strong fundamentals.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-white/80">
                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-2xl font-semibold text-white">8.3</p>
                      <p className="mt-1">Current CGPA</p>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="text-2xl font-semibold text-white">3+</p>
                      <p className="mt-1">Featured builds</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="grid scroll-mt-28 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-black/10 bg-[var(--paper)] p-6 sm:p-8">
              <p className="section-label">About</p>
              <h2 className="mt-4 max-w-lg text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                A developer who likes depth, speed, and clarity.
              </h2>
              <p className="mt-5 text-base leading-8 text-[var(--muted)]">
                I enjoy building software that feels dependable under the hood and
                intuitive on the surface. My recent work spans terminal tooling in Rust,
                collaborative web experiences with React, and gameplay systems in C++.
              </p>
              <p className="mt-4 text-base leading-8 text-[var(--muted)]">
                I&apos;m especially interested in products that require thoughtful state
                management, good performance, and a strong engineering foundation.
              </p>
            </div>

            <div className="rounded-[2rem] border border-black/10 bg-[var(--paper)] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="section-label">Skills</p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                    My toolkit
                  </h2>
                </div>
                <div className="hidden h-px flex-1 bg-black/10 sm:block" />
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {skills.map((group) => (
                  <article
                    key={group.title}
                    className="rounded-[1.5rem] border border-black/8 bg-[var(--sand)] p-5"
                  >
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm text-[var(--muted)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <CodingProfilesSection profiles={codingProfiles} theme={theme} />

          <div className="scroll-mt-28" id="projects">
            <ProjectsSection projects={projects} theme={theme} />
          </div>

          <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div
              id="recognition"
              className="scroll-mt-28 rounded-[2rem] border border-black/10 bg-[var(--paper)] p-6 sm:p-8"
            >
              <p className="section-label">Certificates</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                Credentials I&apos;ve earned
              </h2>

              <div className="mt-8 space-y-4">
                {certificates.map((certificate) => (
                  <button
                    key={certificate.name}
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    className="group block w-full overflow-hidden rounded-[1.25rem] border border-black/10 bg-[var(--sand)] text-left transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(23,31,38,0.08)]"
                  >
                    <img
                      src={certificate.image}
                      alt={certificate.name}
                      className="h-48 w-full border-b border-black/10 object-cover object-top transition group-hover:scale-[1.01] sm:h-56"
                    />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold">{certificate.name}</p>
                          <p className="mt-2 text-sm text-[var(--muted)]">
                            {certificate.issuer} • {certificate.date}
                          </p>
                        </div>
                        <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                          View
                        </span>
                      </div>
                    </div>
                  </button>
                ))}

              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="rounded-[2rem] border border-black/10 bg-[var(--paper)] p-6 sm:p-8">
                <p className="section-label">Achievements</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                  Milestones worth highlighting
                </h2>

                <div className="mt-8 space-y-4">
                  {achievements.map((achievement) => (
                    <article
                      key={achievement.title}
                      className="rounded-[1.5rem] border border-black/10 bg-[var(--sand)] p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold">{achievement.title}</p>
                          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                            {achievement.detail}
                          </p>
                        </div>
                        <span className="rounded-full bg-[var(--ink)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--paper)]">
                          {achievement.date}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div
                id="education"
                className="scroll-mt-28 rounded-[2rem] border border-black/10 bg-[var(--paper)] p-6 sm:p-8"
              >
                <p className="section-label">Education</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                  Academic journey
                </h2>

                <div className="mt-8 space-y-4">
                  {education.map((item) => (
                    <article
                      key={`${item.school}-${item.period}`}
                      className="rounded-[1.5rem] border border-black/10 bg-white p-5"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">{item.school}</h3>
                          <p className="mt-1 text-sm text-[var(--muted)]">{item.detail}</p>
                          <p className="mt-2 text-sm font-medium text-[var(--ink)]">{item.meta}</p>
                        </div>
                        <div className="text-sm text-[var(--muted)] sm:text-right">
                          <p>{item.location}</p>
                          <p className="mt-1">{item.period}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            id="contact"
            className="scroll-mt-28 rounded-[2rem] border border-black/10 bg-[var(--paper)] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="section-label">Contact</p>
                <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                  Let&apos;s build something thoughtful together
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
                  I&apos;m open to internships, collaborations, and frontend or full-stack
                  opportunities. If you&apos;re working on something interesting, I&apos;d
                  love to hear about it.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a className="btn-primary" href="mailto:preetrana1263@gmail.com">
                    Email me
                  </a>
                  <a
                    className="btn-secondary"
                    href="https://www.linkedin.com/in/preet-singh-rana"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-black/10 bg-[var(--sand)] p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-[1.25rem] border border-black/10 bg-white p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
                      Email
                    </p>
                    <p className="mt-3 text-base font-semibold text-[var(--ink)]">
                      preetrana1263@gmail.com
                    </p>
                  </div>
                  <div className="rounded-[1.25rem] border border-black/10 bg-white p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
                      Phone
                    </p>
                    <p className="mt-3 text-base font-semibold text-[var(--ink)]">
                      +91 8237640211
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-[1.25rem] border border-black/10 bg-white p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
                    Availability
                  </p>
                  <p className="mt-3 text-base leading-8 text-[var(--muted)]">
                    Available for internships, project-based collaborations, and entry-level
                    frontend or full-stack roles.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/20 bg-[var(--paper)] shadow-[0_30px_80px_rgba(0,0,0,0.28)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-xl font-semibold text-white"
            >
              ×
            </button>

            <div className="border-b border-black/10 px-6 py-5 pr-16">
              <p className="text-xl font-semibold">{selectedCertificate.name}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {selectedCertificate.issuer} • {selectedCertificate.date}
              </p>
            </div>

            <div className="max-h-[78vh] overflow-auto bg-[#f8f4ec] p-4 sm:p-6">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.name}
                className="mx-auto h-auto w-full rounded-[1rem] border border-black/10 bg-white object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
