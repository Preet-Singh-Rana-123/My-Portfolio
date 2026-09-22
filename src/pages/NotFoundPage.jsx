import { Link } from 'react-router-dom'
import { AlertTriangle, Compass, RotateCcw } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'

export default function NotFoundPage() {
  const { triggerThwip } = useUniverse()

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="comic-panel relative overflow-hidden rounded-2xl bg-[var(--verse-card)] p-8 sm:p-12 bg-halftone-dots space-y-6">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-black bg-[var(--verse-primary)] text-white shadow-[4px_4px_0px_#000] animate-verse-glitch">
          <AlertTriangle className="h-10 w-10 stroke-[2.5]" />
        </div>

        <div className="space-y-2">
          <span className="narrative-box">
            DIMENSIONAL COLLIDER ANOMALY // 404
          </span>
          <h1 className="font-comic text-5xl tracking-wide uppercase text-[var(--verse-text)] glitch-text sm:text-6xl">
            UNSTABLE DIMENSION DETECTED!
          </h1>
          <p className="mx-auto max-w-md font-tech text-base text-[var(--verse-muted)]">
            Whoa there, web-slinger! You stumbled through an anomaly into an unrendered coordinate of the multiverse.
          </p>
        </div>

        <div className="comic-speech max-w-md mx-auto p-4 font-comic text-lg text-[var(--verse-text)]">
          &ldquo;Every dimension needs a path home. Recalibrate your dimensional watch and return to HQ!&rdquo;
        </div>

        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            onClick={(e) => triggerThwip(e.clientX, e.clientY, 'WARP!')}
            className="comic-btn-primary"
          >
            <Compass className="h-5 w-5" />
            <span>RETURN TO HQ HUB (EARTH-1610)</span>
          </Link>

          <Link
            to="/projects"
            onClick={(e) => triggerThwip(e.clientX, e.clientY, 'MISSIONS!')}
            className="comic-btn-secondary"
          >
            <RotateCcw className="h-4 w-4" />
            <span>VIEW ACTIVE MISSIONS</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
