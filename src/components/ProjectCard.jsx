import { useState } from 'react'
import { ExternalLink, Maximize2, Play, Layers } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'
import MediaModal from './MediaModal'

export default function ProjectCard({ project, index }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { triggerThwip, personality } = useUniverse()

  const handleOpenMedia = (e) => {
    triggerThwip(e.clientX, e.clientY, 'ZOOM!')
    setIsModalOpen(true)
  }

  const heroReview = personality?.projects?.[project.id]

  return (
    <>
      <article className="comic-panel group relative overflow-hidden rounded-xl bg-[var(--verse-card)] p-5 sm:p-7 transition-all hover:border-black">
        {/* Comic Issue Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded border-2 border-black bg-[var(--verse-accent)] font-comic text-base text-black shadow-[2px_2px_0px_#000]">
              {project.issueNumber || `#0${index + 1}`}
            </span>
            <div>
              <span className="font-comic text-sm tracking-wider uppercase text-[var(--verse-primary)]">
                {project.dimension || 'MULTIVERSE MISSION'}
              </span>
              <p className="font-tech text-xs text-[var(--verse-muted)]">{project.period}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded border-2 border-black bg-[var(--verse-paper)] px-2.5 py-0.5 font-tech text-xs font-bold uppercase tracking-wider text-[var(--verse-text)] shadow-[2px_2px_0px_#000]">
              {project.category}
            </span>
          </div>
        </div>

        {/* Media Preview Box (Video or Image) */}
        {project.media && (
          <div className="relative mt-5 overflow-hidden rounded-lg border-3 border-black bg-black shadow-[4px_4px_0px_#000]">
            <button
              type="button"
              onClick={handleOpenMedia}
              className="group/media relative block w-full text-left focus:outline-none"
              aria-label={`View full media for ${project.title}`}
            >
              {project.media.type === 'video' ? (
                <div className="relative aspect-[16/7] w-full overflow-hidden bg-black">
                  <video
                    src={project.media.src}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover/media:scale-105"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded border-2 border-black bg-[var(--verse-primary)] px-2 py-0.5 font-comic text-xs tracking-wider text-white shadow-[2px_2px_0px_#000]">
                    <Play className="h-3 w-3 fill-current" />
                    <span>LIVE DEMO</span>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/7] w-full overflow-hidden bg-zinc-900">
                  <img
                    src={project.media.src}
                    alt={project.media.alt || project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover/media:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>
              )}

              {/* Expand overlay banner */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-comic text-sm tracking-wider uppercase drop-shadow-[1px_1px_0px_#000]">
                  CLICK TO EXPAND {project.media.type === 'video' ? 'DEMO' : 'PREVIEW'}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded border-2 border-black bg-[var(--verse-accent)] text-black shadow-[2px_2px_0px_#000]">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          </div>
        )}

        {/* Project Information */}
        <div className="mt-6 space-y-4">
          <div>
            <h3 className="font-comic text-2xl tracking-wide uppercase text-[var(--verse-text)] glitch-text sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--verse-muted)] sm:text-base">
              {project.summary}
            </p>
            {project.description && (
              <p className="mt-2 text-xs leading-relaxed text-[var(--verse-muted)]/80 sm:text-sm">
                {project.description}
              </p>
            )}
          </div>

          {/* Highlights Box */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="rounded-lg border-2 border-black bg-[var(--verse-paper)] p-4 shadow-[3px_3px_0px_#000]">
              <div className="flex items-center gap-2 font-comic text-sm tracking-wider uppercase text-[var(--verse-secondary)]">
                <Layers className="h-4 w-4" />
                <span>ARCHITECTURAL HIGHLIGHTS</span>
              </div>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--verse-muted)] sm:text-sm">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--verse-primary)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Spider-Hero Personality Review */}
          {heroReview && (
            <div className="comic-speech p-4 text-[var(--verse-text)] border-2 border-black">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/20 pb-1.5 mb-2">
                <span className="font-comic text-xs uppercase tracking-wider text-[var(--verse-primary)] flex items-center gap-1.5">
                  <span className="text-base">{personality?.emblem}</span>
                  <span>{personality?.hero} ({personality?.alias}):</span>
                </span>
                <span className="rounded bg-black px-2 py-0.2 font-comic text-[11px] tracking-wider text-[var(--verse-accent)]">
                  {heroReview.heroBadge}
                </span>
              </div>
              <p className="font-comic text-base tracking-wide uppercase text-[var(--verse-text)] leading-snug">
                &ldquo;{heroReview.quote}&rdquo;
              </p>
              <p className="mt-1.5 font-tech text-xs leading-relaxed text-[var(--verse-muted)]">
                {heroReview.analysis}
              </p>
            </div>
          )}

          {/* Tech Stack Comic Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded border-2 border-black bg-[var(--verse-card)] px-2.5 py-1 font-tech text-xs font-semibold text-[var(--verse-text)] shadow-[2px_2px_0px_#000] hover:bg-[var(--verse-accent)] hover:text-black transition-colors"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Actions: GitHub Link & Expand */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t-2 border-black/20">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="comic-btn-primary py-2 text-xs"
                onClick={(e) => triggerThwip(e.clientX, e.clientY, 'GITHUB!')}
              >
                <span>EXPLORE REPOSITORY</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            {project.media && (
              <button
                type="button"
                onClick={handleOpenMedia}
                className="comic-btn-secondary py-2 text-xs"
              >
                <span>EXPAND MEDIA</span>
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </article>

      {/* Fullscreen Media Modal */}
      {project.media && (
        <MediaModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={project.title}
          subtitle={`${project.period} • ${project.dimension || 'Project Showcase'}`}
          media={project.media}
          badge={`ISSUE ${project.issueNumber || ''}`}
          details={project.summary}
          link={project.link}
        />
      )}
    </>
  )
}
