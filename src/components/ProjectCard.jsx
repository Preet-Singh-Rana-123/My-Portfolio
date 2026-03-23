import { useState } from 'react'

function ProjectMedia({ project, onOpen, theme }) {
  const isDark = theme === 'dark'

  if (!project.media) return null

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group/media block w-full max-w-4xl overflow-hidden rounded-[1.6rem] border border-black/10 bg-[var(--ink)] text-left shadow-[0_22px_50px_rgba(23,31,38,0.14)] transition hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-[linear-gradient(90deg,rgba(18,25,33,0.98),rgba(29,40,52,0.92))] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/65">
        <span>{project.media.type === 'video' ? 'Project Demo' : 'Project Preview'}</span>
        <span className="max-w-[55%] truncate text-right">{project.title}</span>
      </div>

      <div
        className="relative"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(7,18,21,1), rgba(13,29,34,0.96))'
            : 'linear-gradient(180deg, rgba(15,23,42,1), rgba(28,37,48,0.92))',
        }}
      >
        {project.media.type === 'video' ? (
          <video
            className="aspect-[16/5.2] h-full w-full object-cover transition duration-200 group-hover/media:scale-[1.01]"
            src={project.media.src}
            autoPlay
            loop
            muted
            playsInline
          />
        ) : (
          <img
            className="aspect-[16/5.2] h-full w-full object-cover transition duration-200 group-hover/media:scale-[1.01]"
            src={project.media.src}
            alt={project.media.alt}
          />
        )}

        <div className="absolute inset-0 flex items-end justify-between bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.45))] p-4">
          <span className="rounded-full bg-white/14 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
            Click to expand
          </span>
          <span className="rounded-full bg-white/14 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
            {project.media.type}
          </span>
        </div>
      </div>
    </button>
  )
}

function ProjectMediaModal({ project, onClose, theme }) {
  const isDark = theme === 'dark'

  if (!project.media) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/20 bg-[var(--paper)] shadow-[0_30px_80px_rgba(0,0,0,0.28)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-xl font-semibold text-white"
        >
          ×
        </button>

        <div className="border-b border-black/10 px-6 py-5 pr-16">
          <p className="text-xl font-semibold">{project.title}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {project.media.type === 'video' ? 'Project demo video' : 'Project screenshot'}
          </p>
        </div>

        <div
          className="max-h-[80vh] overflow-auto p-4 sm:p-6"
          style={{ backgroundColor: isDark ? 'var(--surface-soft)' : '#f8f4ec' }}
        >
          {project.media.type === 'video' ? (
            <video
              className="mx-auto h-auto max-h-[72vh] w-full rounded-[1rem] border border-black/10 bg-black object-contain"
              src={project.media.src}
              controls
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <img
              className="mx-auto h-auto w-full rounded-[1rem] border border-black/10 bg-white object-contain"
              src={project.media.src}
              alt={project.media.alt}
            />
          )}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index, theme }) {
  const [isOpen, setIsOpen] = useState(false)
  const isDark = theme === 'dark'

  return (
    <>
      <article
        className="group relative overflow-hidden rounded-[1.9rem] border border-black/10 p-6 shadow-[0_20px_45px_rgba(23,31,38,0.06)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_30px_60px_rgba(23,31,38,0.1)] lg:p-7"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(17,31,36,0.98), rgba(11,22,26,0.96))'
            : 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,243,234,0.96))',
        }}
      >
        <div
          className="absolute right-0 top-0 h-28 w-28 rounded-bl-[2rem]"
          style={{
            background: isDark
              ? 'radial-gradient(circle at top right, rgba(77,184,167,0.16), transparent 72%)'
              : 'radial-gradient(circle at top right, rgba(227,139,44,0.18), transparent 72%)',
          }}
        />

        <div className="relative space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/85 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ink)] text-[10px] text-white">
                0{index + 1}
              </span>
              Featured Project
            </div>
            <p className="text-sm font-medium text-[var(--muted)]">{project.period}</p>
          </div>

          <div className="flex justify-center">
            <ProjectMedia project={project} onOpen={() => setIsOpen(true)} theme={theme} />
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-5">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-[var(--muted)]">
                  {project.summary}
                </p>
                {project.description && (
                  <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
                    {project.description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[var(--ink)] shadow-[0_6px_14px_rgba(23,31,38,0.04)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-black/10 bg-white/75 p-5 shadow-[0_12px_30px_rgba(23,31,38,0.04)] backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Key Highlights
              </p>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted)]">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_0_5px_rgba(227,139,44,0.12)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <a className="text-link mt-6" href={project.link} target="_blank" rel="noreferrer">
                Explore repository
              </a>
            </div>
          </div>
        </div>
      </article>

      {isOpen && <ProjectMediaModal project={project} onClose={() => setIsOpen(false)} theme={theme} />}
    </>
  )
}

export default ProjectCard
