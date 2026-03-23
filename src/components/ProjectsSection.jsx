import ProjectCard from './ProjectCard'

function ProjectsSection({ projects, theme }) {
  const isDark = theme === 'dark'

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-[var(--paper)] p-6 sm:p-8 lg:p-10">
      <div
        className="absolute inset-x-0 top-0 h-40"
        style={{
          background: isDark
            ? 'radial-gradient(circle at top left, rgba(77,184,167,0.16), transparent 35%), radial-gradient(circle at 85% 0%, rgba(55,130,140,0.22), transparent 24%)'
            : 'radial-gradient(circle at top left, rgba(227,139,44,0.14), transparent 35%), radial-gradient(circle at 85% 0%, rgba(23,31,38,0.07), transparent 24%)',
        }}
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="section-label">Projects</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
            Work that reflects how I think
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--muted)]">
            A selection of systems, full-stack, and gameplay projects that show how I approach
            performance, architecture, and user experience together.
          </p>
        </div>
        <div className="rounded-[1.25rem] border border-black/10 bg-white/75 px-5 py-4 text-sm leading-7 text-[var(--muted)] shadow-[0_12px_24px_rgba(23,31,38,0.04)] backdrop-blur sm:max-w-sm">
          These projects span Rust tooling, real-time collaboration, and interactive gameplay
          systems.
        </div>
      </div>

      <div className="relative mt-10 grid gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} theme={theme} />
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
