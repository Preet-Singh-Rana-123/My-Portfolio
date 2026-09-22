import { useState } from 'react'
import { GraduationCap, Award, CheckCircle, Maximize2, Shield, Calendar, MapPin } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'
import { education, certificates, achievements } from '../data/portfolioData'
import MediaModal from '../components/MediaModal'
import profilePic from '../assets/My-Profile-Pic.jpeg'

export default function AboutPage() {
  const { universeData, triggerThwip, personality } = useUniverse()
  const [selectedCert, setSelectedCert] = useState(null)

  const handleOpenCert = (cert, e) => {
    triggerThwip(e.clientX, e.clientY, 'INSPECT!')
    setSelectedCert(cert)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12 pb-20">
      {/* Page Comic Issue Header */}
      <div className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 sm:p-8 bg-halftone-dots">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <span className="rounded border-2 border-black bg-[var(--verse-primary)] px-3 py-1 font-comic text-base text-white shadow-[2px_2px_0px_#000]">
              ISSUE #01
            </span>
            <span className="narrative-box">
              ORIGIN DOSSIER // {universeData.dimension}
            </span>
          </div>
          <span className="font-tech text-xs uppercase tracking-widest text-[var(--verse-muted)]">
            RECORD AUTHENTICATED: 2026
          </span>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div className="space-y-4">
            <h1 className="font-comic text-4xl tracking-wide uppercase text-[var(--verse-text)] glitch-text sm:text-5xl lg:text-6xl">
              THE ORIGIN OF A SYSTEMS BUILDER
            </h1>
            <p className="font-tech text-base leading-relaxed text-[var(--verse-muted)] sm:text-lg">
              Every coder in the multiverse has an origin story. Mine began with an obsession
              to understand what actually happens when you press Enter in a terminal, send a packet
              over WebSockets, or compute an axis-aligned bounding box in game memory.
            </p>
            <p className="font-tech text-sm leading-relaxed text-[var(--verse-muted)] sm:text-base">
              Currently pursuing Computer Science & Engineering at Lovely Professional University (8.41 CGPA).
              I bridge the gap between low-level performance (C++17, Linux/Unix APIs & Systems) and reactive user interfaces (React.js, Redux & Tailwind).
              I like software that doesn't buckle under concurrent pressure.
            </p>

            {/* Active Spider-Hero Perspective on Origin */}
            {personality?.aboutBio && (
              <div className="comic-speech p-4 text-[var(--verse-text)] border-2 border-black">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-base">{personality.emblem}</span>
                  <span className="rounded bg-black px-2 py-0.2 font-comic text-[11px] text-[var(--verse-accent)]">
                    {personality.aboutBio.badge}
                  </span>
                  <span className="font-comic text-xs uppercase text-[var(--verse-primary)]">
                    {personality.aboutBio.headline}
                  </span>
                </div>
                <p className="font-tech text-xs leading-relaxed text-[var(--verse-text)]">
                  {personality.aboutBio.commentary}
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-center">
            <div className="group relative w-full max-w-xs rotate-[1.5deg] overflow-hidden rounded-xl border-4 border-black bg-[var(--verse-paper)] shadow-[6px_6px_0px_#000] transition-transform hover:rotate-0">
              <div className="relative aspect-square overflow-hidden bg-black">
                <img
                  src={profilePic}
                  alt="Preet portrait"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-halftone-dots opacity-30" />
              </div>
              <div className="border-t-3 border-black bg-[var(--verse-accent)] p-3 text-center text-black">
                <p className="font-comic text-lg uppercase">Preet Singh Rana</p>
                <p className="font-tech text-[10px] uppercase font-bold tracking-widest text-black/80">
                  Operative ID: PSR-1610
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Journey (Chronological Comic Chapters) */}
      <section className="space-y-6">
        <div className="border-b-3 border-black pb-3 flex items-center justify-between">
          <div>
            <div className="narrative-box">CHRONOLOGICAL LOG</div>
            <h2 className="mt-2 font-comic text-3xl tracking-wider uppercase text-[var(--verse-text)] glitch-text sm:text-4xl">
              ACADEMIC SAGA & FORMATION
            </h2>
          </div>
          <GraduationCap className="h-8 w-8 text-[var(--verse-secondary)]" />
        </div>

        <div className="grid gap-6">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 transition-all hover:bg-[var(--verse-card-hover)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-3">
                <div className="flex items-center gap-2">
                  <span className="rounded border-2 border-black bg-[var(--verse-accent)] px-2.5 py-0.5 font-comic text-xs text-black shadow-[2px_2px_0px_#000]">
                    {item.chapter}
                  </span>
                  <span className="font-comic text-xl text-[var(--verse-primary)] uppercase">
                    {item.school}
                  </span>
                </div>

                <span className="rounded border-2 border-black bg-[var(--verse-secondary)] px-3 py-0.5 font-comic text-sm text-black shadow-[2px_2px_0px_#000]">
                  {item.meta}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <h3 className="font-tech text-base font-bold text-[var(--verse-text)] sm:text-lg">
                  {item.degree}
                </h3>
                <p className="font-tech text-sm text-[var(--verse-muted)]">
                  {item.highlights}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2 font-tech text-xs text-[var(--verse-muted)]">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[var(--verse-primary)]" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[var(--verse-secondary)]" />
                    <span>{item.period}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accolades & Achievements */}
      <section className="space-y-6">
        <div className="border-b-3 border-black pb-3 flex items-center justify-between">
          <div>
            <div className="narrative-box">COMBAT RECORD</div>
            <h2 className="mt-2 font-comic text-3xl tracking-wider uppercase text-[var(--verse-text)] glitch-text sm:text-4xl">
              MULTIVERSE ACHIEVEMENTS
            </h2>
          </div>
          <Award className="h-8 w-8 text-[var(--verse-accent)]" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b-2 border-black pb-3">
                <span className="rounded border border-black bg-[var(--verse-accent)] px-2 py-0.5 font-comic text-xs text-black">
                  {ach.badge}
                </span>
                <span className="font-tech text-xs text-[var(--verse-muted)] font-bold">{ach.date}</span>
              </div>

              <div>
                <h3 className="font-comic text-2xl tracking-wide uppercase text-[var(--verse-text)]">
                  {ach.title}
                </h3>
                <p className="font-tech text-xs uppercase tracking-wider text-[var(--verse-secondary)] font-bold mt-1">
                  {ach.organization} • {ach.metric}
                </p>
                <p className="mt-3 font-tech text-sm leading-relaxed text-[var(--verse-muted)]">
                  {ach.detail}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-tech text-[var(--verse-text)] border-t border-black/20 pt-3">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>Verified in University Competitor Matrix</span>
              </div>
            </div>
          ))}
        </div>

        {/* Active Spider-Hero Perspective on Achievements */}
        {personality?.achievementsNote && (
          <div className="comic-speech p-4 text-[var(--verse-text)] border-2 border-black">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-base">{personality.emblem}</span>
              <span className="font-comic text-xs uppercase text-[var(--verse-primary)]">
                {personality.hero}&apos;s Review of Preet&apos;s Combat Record:
              </span>
            </div>
            <p className="font-comic text-base tracking-wide uppercase text-[var(--verse-text)] sm:text-lg">
              &ldquo;{personality.achievementsNote}&rdquo;
            </p>
          </div>
        )}
      </section>

      {/* Verified Certificates & Credentials Gallery */}
      <section className="space-y-6">
        <div className="border-b-3 border-black pb-3 flex items-center justify-between">
          <div>
            <div className="narrative-box">AUTHENTICATED LICENSES</div>
            <h2 className="mt-2 font-comic text-3xl tracking-wider uppercase text-[var(--verse-text)] glitch-text sm:text-4xl">
              CERTIFICATIONS & CREDENTIALS
            </h2>
          </div>
          <Shield className="h-8 w-8 text-[var(--verse-primary)]" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {certificates.map((cert) => (
            <button
              key={cert.name}
              type="button"
              onClick={(e) => handleOpenCert(cert, e)}
              className="comic-panel group flex flex-col overflow-hidden rounded-xl bg-[var(--verse-card)] text-left transition-all hover:bg-[var(--verse-card-hover)]"
            >
              {/* Certificate Image Preview */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b-3 border-black bg-zinc-900">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="rounded border-2 border-black bg-[var(--verse-accent)] px-2.5 py-0.5 font-comic text-xs text-black shadow-[2px_2px_0px_#000]">
                    {cert.badge}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded border-2 border-black bg-black/80 px-2.5 py-1 font-comic text-xs text-white shadow-[2px_2px_0px_#000]">
                  <Maximize2 className="h-3 w-3" />
                  <span>CLICK TO INSPECT</span>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-comic text-2xl uppercase tracking-wider text-[var(--verse-text)] group-hover:text-[var(--verse-primary)] transition-colors">
                    {cert.name}
                  </h3>
                  <p className="mt-1 font-tech text-xs text-[var(--verse-secondary)] font-bold">
                    {cert.issuer} • {cert.date}
                  </p>
                  <p className="mt-2 font-tech text-xs leading-relaxed text-[var(--verse-muted)]">
                    {cert.details}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t-2 border-black/20 pt-3">
                  <span className="font-tech text-[11px] font-bold text-[var(--verse-muted)]">
                    CODE: {cert.issueCode}
                  </span>
                  <span className="font-comic text-xs text-[var(--verse-primary)] uppercase">
                    VERIFIED SCAN &gt;&gt;
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Modal for Full-Resolution Certificate View */}
      {selectedCert && (
        <MediaModal
          isOpen={Boolean(selectedCert)}
          onClose={() => setSelectedCert(null)}
          title={selectedCert.name}
          subtitle={`${selectedCert.issuer} • ${selectedCert.date}`}
          media={{ type: 'image', src: selectedCert.image, alt: selectedCert.name }}
          badge="VERIFIED CREDENTIAL"
          details={selectedCert.details}
        />
      )}
    </div>
  )
}
