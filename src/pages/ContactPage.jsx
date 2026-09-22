import { useState } from 'react'
import { Mail, MapPin, Send, CheckCircle2, Copy, Radio } from 'lucide-react'
import confetti from 'canvas-confetti'
import { useUniverse } from '../context/useUniverse'
import { contactDetails } from '../data/portfolioData'

export default function ContactPage() {
  const { universeData, triggerThwip, personality } = useUniverse()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [copiedField, setCopiedField] = useState(null)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    triggerThwip(e.clientX, e.clientY, 'TRANSMIT!')

    // Comic Confetti Burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: [universeData.accentColor, universeData.secondaryColor, '#ffe600', '#ffffff'],
      })
    } catch {
      // Confetti fallback
    }

    setIsSubmitted(true)
  }

  const handleCopy = (text, field, e) => {
    navigator.clipboard?.writeText(text)
    triggerThwip(e.clientX, e.clientY, 'COPIED!')
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12 pb-20">
      {/* Page Comic Issue Header */}
      <div className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 sm:p-8 bg-halftone-dots">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <span className="rounded border-2 border-black bg-[var(--verse-primary)] px-3 py-1 font-comic text-base text-white shadow-[2px_2px_0px_#000]">
              ISSUE #04
            </span>
            <span className="narrative-box">
              COMM-LINK // {universeData.dimension}
            </span>
          </div>
          <span className="font-tech text-xs uppercase tracking-widest text-[var(--verse-muted)]">
            SECURE QUANTUM CHANNEL ACTIVE
          </span>
        </div>

        <div className="mt-6 space-y-4">
          <h1 className="font-comic text-4xl tracking-wide uppercase text-[var(--verse-text)] glitch-text sm:text-5xl lg:text-6xl">
            DISPATCH A SIGNAL ACROSS THE MULTIVERSE
          </h1>
          <p className="max-w-3xl font-tech text-base leading-relaxed text-[var(--verse-muted)] sm:text-lg">
            Have a project, internship opportunity, or want to discuss low-latency systems
            and real-time architecture? Transmit a dispatch or reach out via direct coordinates.
          </p>
        </div>
      </div>

      {/* Active Spider-Hero Comm-Link Dispatch Prompt */}
      {personality?.contactPitch && (
        <div className="comic-speech p-4 text-[var(--verse-text)] border-2 border-black max-w-4xl mx-auto shadow-[4px_4px_0px_#000]">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xl">{personality.emblem}</span>
            <span className="font-comic text-xs uppercase text-[var(--verse-primary)]">
              {personality.hero} ({personality.alias}) Dispatch Protocol:
            </span>
          </div>
          <p className="font-comic text-base tracking-wide uppercase text-[var(--verse-text)] sm:text-lg">
            &ldquo;{personality.contactPitch}&rdquo;
          </p>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Left Column: Interactive Comic Form */}
        <div className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <div className="flex items-center gap-2 font-comic text-xl uppercase text-[var(--verse-primary)]">
              <Radio className="h-5 w-5" />
              <span>QUANTUM TRANSMISSION CONSOLE</span>
            </div>
            <span className="rounded bg-[var(--verse-accent)] px-2 py-0.5 font-comic text-xs text-black border border-black">
              ENCRYPTED
            </span>
          </div>

          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center rounded-lg border-3 border-black bg-[var(--verse-paper)] p-8 text-center shadow-[4px_4px_0px_#000] space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-3 border-black bg-[var(--verse-secondary)] text-black shadow-[3px_3px_0px_#000]">
                <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
              </div>

              <div className="space-y-1">
                <span className="font-comic text-3xl tracking-wide uppercase text-[var(--verse-text)] glitch-text">
                  TRANSMISSION DISPATCHED!
                </span>
                <p className="font-tech text-sm text-[var(--verse-muted)]">
                  Your signal has traversed dimensions to Preet Singh Rana ({contactDetails.email}).
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`mailto:${contactDetails.email}?subject=${encodeURIComponent(formData.subject || 'Multiverse Collaboration')}&body=${encodeURIComponent(formData.message || '')}`}
                  className="comic-btn-primary text-xs"
                >
                  <span>LAUNCH MAIL CLIENT DIRECTLY</span>
                  <Send className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false)
                  setFormData({ name: '', email: '', subject: '', message: '' })
                }}
                className="font-tech text-xs text-[var(--verse-muted)] hover:text-[var(--verse-text)] underline pt-2"
              >
                Transmit another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="font-comic text-sm tracking-wider uppercase text-[var(--verse-text)]">
                    OPERATIVE NAME / ALIAS *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Miles Morales"
                    className="w-full rounded border-2 border-black bg-[var(--verse-paper)] px-3.5 py-2.5 font-tech text-sm text-[var(--verse-text)] shadow-[2px_2px_0px_#000] focus:border-[var(--verse-primary)] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-comic text-sm tracking-wider uppercase text-[var(--verse-text)]">
                    DIMENSIONAL FREQUENCY (EMAIL) *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. spider@earth1610.org"
                    className="w-full rounded border-2 border-black bg-[var(--verse-paper)] px-3.5 py-2.5 font-tech text-sm text-[var(--verse-text)] shadow-[2px_2px_0px_#000] focus:border-[var(--verse-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-comic text-sm tracking-wider uppercase text-[var(--verse-text)]">
                  MISSION OBJECTIVE / SUBJECT *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Full-Stack Mission / Internship Opportunity"
                  className="w-full rounded border-2 border-black bg-[var(--verse-paper)] px-3.5 py-2.5 font-tech text-sm text-[var(--verse-text)] shadow-[2px_2px_0px_#000] focus:border-[var(--verse-primary)] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-comic text-sm tracking-wider uppercase text-[var(--verse-text)]">
                  ENCRYPTED TRANSMISSION *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message, project specifications, or collaboration thoughts here..."
                  className="w-full rounded border-2 border-black bg-[var(--verse-paper)] px-3.5 py-2.5 font-tech text-sm text-[var(--verse-text)] shadow-[2px_2px_0px_#000] focus:border-[var(--verse-primary)] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button type="submit" className="comic-btn-primary w-full py-3">
                  <span>DISPATCH SIGNAL (TRANSMIT)</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Direct Coordinates & Status */}
        <div className="space-y-6">
          {/* Availability Beacon */}
          <div className="comic-panel-static rounded-xl bg-[var(--verse-card)] p-6 space-y-4">
            <div className="flex items-center gap-2 font-comic text-sm uppercase text-[var(--verse-secondary)]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span>CURRENT MULTIVERSE STATUS</span>
            </div>
            <p className="font-comic text-2xl uppercase tracking-wider text-[var(--verse-text)]">
              {contactDetails.status}
            </p>
            <p className="font-tech text-xs leading-relaxed text-[var(--verse-muted)]">
              Actively seeking frontend, full-stack, and systems engineering opportunities.
              Quick turnaround on code reviews, prototyping, and production builds.
            </p>
          </div>

          {/* Direct Coordinates */}
          <div className="comic-panel-static rounded-xl bg-[var(--verse-card)] p-6 space-y-4">
            <h3 className="font-comic text-xl uppercase tracking-wider text-[var(--verse-primary)] border-b-2 border-black pb-2">
              DIRECT COORDINATES
            </h3>

            {/* Email */}
            <div className="flex items-center justify-between rounded border-2 border-black bg-[var(--verse-paper)] p-3 shadow-[2px_2px_0px_#000]">
              <div className="flex items-center gap-3 overflow-hidden">
                <Mail className="h-5 w-5 shrink-0 text-[var(--verse-primary)]" />
                <div className="truncate">
                  <p className="font-tech text-[10px] uppercase font-bold text-[var(--verse-muted)]">Email</p>
                  <p className="font-tech text-xs font-bold text-[var(--verse-text)] truncate">
                    {contactDetails.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => handleCopy(contactDetails.email, 'email', e)}
                className="comic-btn-secondary p-1.5 text-xs shrink-0"
                title="Copy Email"
              >
                {copiedField === 'email' ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 rounded border-2 border-black bg-[var(--verse-paper)] p-3 shadow-[2px_2px_0px_#000]">
              <MapPin className="h-5 w-5 shrink-0 text-[var(--verse-accent)]" />
              <div>
                <p className="font-tech text-[10px] uppercase font-bold text-[var(--verse-muted)]">Dimension Coordinates</p>
                <p className="font-tech text-xs font-bold text-[var(--verse-text)]">
                  {contactDetails.location}
                </p>
              </div>
            </div>
          </div>

          {/* Social Links Matrix */}
          <div className="comic-panel-static rounded-xl bg-[var(--verse-card)] p-6 space-y-3">
            <h3 className="font-comic text-xl uppercase tracking-wider text-[var(--verse-accent)] border-b-2 border-black pb-2">
              PUBLIC BROADCAST NETWORKS
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {contactDetails.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => triggerThwip(e.clientX, e.clientY, 'BEACON!')}
                  className="comic-btn-secondary py-2 text-xs flex items-center justify-between"
                >
                  <span>{social.name}</span>
                  <span className="h-2 w-2 rounded-full border border-black" style={{ backgroundColor: social.color }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
