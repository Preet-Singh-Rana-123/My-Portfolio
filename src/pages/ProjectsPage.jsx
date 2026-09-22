import { useState } from 'react'
import { Filter } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'
import { projects } from '../data/portfolioData'
import ProjectCard from '../components/ProjectCard'

export default function ProjectsPage() {
  const { universeData, triggerThwip, personality } = useUniverse()
  const [activeFilter, setActiveFilter] = useState('all')

  const filterOptions = [
    { id: 'all', label: 'ALL MISSIONS', count: projects.length },
    { id: 'systems', label: 'C++ & SYSTEMS', count: projects.filter((p) => p.category === 'systems').length },
    { id: 'fullstack', label: 'FULL-STACK & CLOUD', count: projects.filter((p) => p.category === 'fullstack').length },
  ]

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  const handleFilterClick = (filterId, e) => {
    triggerThwip(e.clientX, e.clientY, 'FILTER!')
    setActiveFilter(filterId)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10 pb-20">
      {/* Page Comic Issue Header */}
      <div className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 sm:p-8 bg-halftone-dots">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4">
          <div className="flex items-center gap-3">
            <span className="rounded border-2 border-black bg-[var(--verse-secondary)] px-3 py-1 font-comic text-base text-black shadow-[2px_2px_0px_#000]">
              ISSUE #02
            </span>
            <span className="narrative-box">
              FIELD MISSIONS // {universeData.dimension}
            </span>
          </div>
          <span className="font-tech text-xs uppercase tracking-widest text-[var(--verse-muted)]">
            3 VERIFIED COMBAT ARTIFACTS
          </span>
        </div>

        <div className="mt-6 space-y-4">
          <h1 className="font-comic text-4xl tracking-wide uppercase text-[var(--verse-text)] glitch-text sm:text-5xl lg:text-6xl">
            MULTIVERSE MISSIONS & SHIPPED ARTIFACTS
          </h1>
          <p className="max-w-3xl font-tech text-base leading-relaxed text-[var(--verse-muted)] sm:text-lg">
            A battle-tested catalog of projects built with a builder's mindset.
            From zero-latency terminal text editors in C++17 (Texti) with ncurses buffer rendering and time-reversal undo/redo engines,
            to dynamic financial command decks with React and Chart.js,
            and sub-100ms conflict-free collaborative document sync with CRDTs and WebSockets.
          </p>
        </div>
      </div>

      {/* Spider-Hero Missions Directive */}
      {personality && (
        <div className="comic-speech p-4 text-[var(--verse-text)] border-2 border-black shadow-[3px_3px_0px_#000]">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{personality.emblem}</span>
            <span className="font-comic text-xs uppercase tracking-wider text-[var(--verse-primary)]">
              {personality.hero} ({personality.alias}) Field Directive:
            </span>
          </div>
          <p className="font-comic text-base uppercase text-[var(--verse-text)] tracking-wide sm:text-lg">
            &ldquo;Every mission below has been battle-tested in our dimension. Flip between Spider-Heroes above to see our tactical breakdowns!&rdquo;
          </p>
        </div>
      )}

      {/* Filter Chips Bar */}
      <div className="flex flex-wrap items-center gap-3 border-b-3 border-black pb-5">
        <div className="flex items-center gap-2 font-comic text-sm uppercase text-[var(--verse-muted)]">
          <Filter className="h-4 w-4" />
          <span>MISSION CATEGORY:</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {filterOptions.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={(e) => handleFilterClick(filter.id, e)}
              className={`rounded border-2 border-black px-3.5 py-1.5 font-comic text-sm tracking-wider uppercase transition-all ${
                activeFilter === filter.id
                  ? 'bg-[var(--verse-primary)] text-white shadow-[3px_3px_0px_#000] -translate-y-0.5'
                  : 'bg-[var(--verse-card)] text-[var(--verse-text)] shadow-[2px_2px_0px_#000] hover:bg-[var(--verse-card-hover)]'
              }`}
            >
              <span>{filter.label}</span>
              <span className="ml-2 rounded bg-black/20 px-1.5 py-0.2 font-tech text-xs">
                {filter.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div className="grid gap-8">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  )
}
