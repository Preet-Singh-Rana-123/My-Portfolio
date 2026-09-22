import { useEffect } from 'react'
import { X, ExternalLink, ShieldCheck } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'

export default function MediaModal({ isOpen, onClose, title, subtitle, media, badge, details, link }) {
  const { triggerThwip } = useUniverse()

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || !media) return null

  const handleClose = (e) => {
    triggerThwip(e.clientX, e.clientY, 'CLOSE!')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={handleClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border-4 border-black bg-[var(--verse-card)] shadow-[10px_10px_0px_#000] transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Comic Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-black bg-[var(--verse-primary)] px-5 py-3 text-white">
          <div className="flex items-center gap-3">
            <span className="rounded bg-black px-2.5 py-1 font-comic text-sm tracking-wider text-[var(--verse-accent)]">
              {badge || 'MULTIVERSE ARTIFACT'}
            </span>
            <div>
              <h3 className="font-comic text-xl tracking-wider uppercase sm:text-2xl">{title}</h3>
              {subtitle && <p className="font-tech text-xs tracking-wider text-white/80">{subtitle}</p>}
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-10 w-10 items-center justify-center rounded border-2 border-black bg-[var(--verse-accent)] text-black transition-transform hover:scale-110 active:scale-95 shadow-[2px_2px_0px_#000]"
            aria-label="Close modal"
          >
            <X className="h-6 w-6 stroke-[3]" />
          </button>
        </div>

        {/* Media Content Display */}
        <div className="relative flex-1 overflow-auto bg-black/90 p-3 sm:p-6 flex items-center justify-center">
          {media.type === 'video' ? (
            <video
              className="max-h-[65vh] w-full rounded border-3 border-black bg-black object-contain shadow-[4px_4px_0px_#000]"
              src={media.src}
              controls
              autoPlay
              playsInline
            />
          ) : (
            <img
              className="max-h-[68vh] w-auto max-w-full rounded border-3 border-black bg-white object-contain shadow-[4px_4px_0px_#000]"
              src={media.src}
              alt={media.alt || title}
            />
          )}
        </div>

        {/* Modal Footer / Details */}
        {(details || link) && (
          <div className="flex flex-col gap-3 border-t-3 border-black bg-[var(--verse-dark)] p-4 sm:flex-row sm:items-center sm:justify-between">
            {details && (
              <div className="flex items-center gap-2 text-sm text-[var(--verse-muted)]">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--verse-secondary)]" />
                <span>{details}</span>
              </div>
            )}
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="comic-btn-primary self-start text-xs sm:self-auto"
                onClick={(e) => triggerThwip(e.clientX, e.clientY, 'LAUNCH!')}
              >
                <span>OPEN REPOSITORY</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
