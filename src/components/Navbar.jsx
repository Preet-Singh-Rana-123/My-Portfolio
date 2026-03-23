import { useEffect, useRef, useState } from 'react'

function Navbar({ items, theme, onToggleTheme }) {
  const [isVisible, setIsVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY
      const delta = currentScrollY - lastScrollY.current

      if (Math.abs(delta) < 8) return

      if (currentScrollY < 24) {
        setIsVisible(true)
      } else if (delta > 0) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      lastScrollY.current = currentScrollY
    }

    lastScrollY.current = window.scrollY
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header
      className={`sticky top-4 z-50 transition duration-300 ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-[calc(100%+1rem)] opacity-0'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-black/10 bg-white/75 px-4 py-3 shadow-[0_18px_40px_rgba(23,31,38,0.08)] backdrop-blur sm:px-6">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] text-sm font-semibold text-white">
            PS
          </span>
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">Preet Singh</p>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
              Portfolio
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-2 md:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--muted)] transition hover:bg-[var(--sand)] hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 text-sm font-semibold text-[var(--ink)] shadow-[0_10px_24px_rgba(23,31,38,0.06)] transition hover:-translate-y-0.5"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            <span className="text-base leading-none">{theme === 'light' ? '◐' : '☼'}</span>
            <span className="hidden sm:inline">{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>

          <a href="mailto:preetrana1263@gmail.com" className="btn-primary px-4 py-2">
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
