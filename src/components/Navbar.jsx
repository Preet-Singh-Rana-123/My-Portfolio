import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Volume2, VolumeX, Sun, Moon, Menu, X, Sparkles, Compass, MapPin } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'
import { UNIVERSES } from '../constants/universes'
import { navItems, contactDetails } from '../data/portfolioData'
import { getPersonality } from '../data/spiderPersonalities'

export default function Navbar() {
  const {
    universe,
    universeData,
    personality,
    switchUniverse,
    theme,
    toggleTheme,
    isMuted,
    toggleMute,
    triggerThwip,
  } = useUniverse()

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDimensionMenuOpen, setIsDimensionMenuOpen] = useState(false)

  const handleNavLinkClick = (e) => {
    triggerThwip(e.clientX, e.clientY, 'WARP!')
    setIsMobileMenuOpen(false)
    setIsDimensionMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-black bg-[var(--verse-paper)]/95 shadow-[0_6px_0px_#000] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3 select-none"
          onClick={(e) => triggerThwip(e.clientX, e.clientY, 'HOME!')}
        >
          {/* Animated Spider Emblem */}
          <div className="relative flex h-11 w-11 items-center justify-center rounded-lg border-3 border-black bg-[var(--verse-primary)] text-white shadow-[3px_3px_0px_#000] transition-transform group-hover:scale-105 group-hover:rotate-6">
            <svg
              className="h-7 w-7 text-white filter drop-shadow-[1px_1px_0px_#000]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              {/* Stylized Spider Icon */}
              <path d="M12 2C10.5 2 9.5 3.5 9.5 4.5C9.5 5 9.7 5.5 10 5.8C8 6.5 6 8.5 6 11C6 11.5 6.1 12 6.3 12.5C5.2 12.8 4 14 4 16C4 17.5 5.5 18 6.5 18C7 18 7.5 17.8 7.8 17.5C8.5 19.5 10.5 21 13 21C14.5 21 16 20.2 17 19C17.5 19.5 18.2 20 19 20C20.5 20 21.5 18.5 21.5 17C21.5 16 20.8 15.2 20 14.8C20.2 14.2 20.3 13.6 20.3 13C20.3 10 18 7.5 15.5 6.5C15.8 6 16 5.5 16 5C16 3.5 14.5 2 13 2H12ZM12 7C14.2 7 16 8.8 16 11C16 12.3 15.4 13.5 14.4 14.2L16 19H14L12.5 15H11.5L10 19H8L9.6 14.2C8.6 13.5 8 12.3 8 11C8 8.8 9.8 7 12 7Z" />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--verse-accent)] border border-black animate-ping" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-comic text-2xl tracking-wider uppercase text-[var(--verse-text)] glitch-text">
                PREET SINGH
              </span>
              <span className="hidden items-center gap-1 rounded border-2 border-black bg-[var(--verse-accent)] px-2 py-0.5 font-tech text-[10px] font-bold text-black sm:inline-flex shadow-[2px_2px_0px_#000]">
                <MapPin className="h-3 w-3 shrink-0" />
                {contactDetails.location}
              </span>
            </div>
            <p className="font-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--verse-muted)]">
              Across The Code-Verse
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-1.5 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleNavLinkClick}
              className={({ isActive }) =>
                `group relative rounded-md border-2 px-3.5 py-1.5 font-comic text-lg tracking-wider uppercase transition-all ${
                  isActive
                    ? 'border-black bg-[var(--verse-primary)] text-white shadow-[3px_3px_0px_#000] -translate-y-0.5'
                    : 'border-transparent text-[var(--verse-text)] hover:border-black hover:bg-[var(--verse-card)] hover:shadow-[3px_3px_0px_#000]'
                }`
              }
            >
              <span>{item.label}</span>
              <span className="ml-1.5 rounded bg-black/20 px-1 py-0.2 font-tech text-[10px] font-bold uppercase tracking-tight text-[var(--verse-accent)]">
                {item.badge}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Action Controls: Universe Switcher, Audio, Theme, Menu */}
        <div className="flex items-center gap-2">
          {/* Dimension / Universe Switcher Trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDimensionMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded border-2 border-black bg-[var(--verse-card)] px-2.5 py-1.5 font-tech text-xs font-bold uppercase text-[var(--verse-text)] shadow-[2px_2px_0px_#000] transition-all hover:bg-[var(--verse-card-hover)] active:translate-x-0.5 active:translate-y-0.5"
              title="Switch Multiverse Dimension"
            >
              <Compass className="h-4 w-4 text-[var(--verse-secondary)] animate-spin-slow" />
              <span className="hidden md:inline">{personality?.emblem} {universeData.dimension}</span>
              <span className="inline md:hidden">{personality?.emblem || 'DIM'}</span>
            </button>

            {/* Dimension Dropdown Menu */}
            {isDimensionMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-lg border-3 border-black bg-[var(--verse-card)] p-2 shadow-[6px_6px_0px_#000] z-50">
                <div className="border-b-2 border-black pb-1.5 mb-1.5 px-2">
                  <p className="font-comic text-sm tracking-wider uppercase text-[var(--verse-primary)]">
                    SELECT SPIDER-HERO
                  </p>
                  <p className="font-tech text-[10px] text-[var(--verse-muted)]">
                    Switches visual palette, audio SFX & character commentary
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  {UNIVERSES.map((u) => {
                    const heroPersona = getPersonality(u.id)
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => {
                          switchUniverse(u.id)
                          setIsDimensionMenuOpen(false)
                        }}
                        className={`flex items-center justify-between rounded p-2 text-left font-tech text-xs font-bold transition-colors ${
                          universe === u.id
                            ? 'border-2 border-black bg-[var(--verse-primary)] text-white shadow-[2px_2px_0px_#000]'
                            : 'border border-transparent text-[var(--verse-text)] hover:bg-[var(--verse-paper)]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="flex items-center gap-1.5">
                            <span>{heroPersona.emblem}</span>
                            <span
                              className="inline-block h-2 w-2 rounded-full border border-black"
                              style={{ backgroundColor: u.accentColor }}
                            />
                            <span className="font-comic text-sm uppercase tracking-wide">{u.hero}</span>
                            <span className="text-[10px] opacity-75">({u.dimension})</span>
                          </div>
                          <p className="text-[10px] opacity-80 truncate pl-5 italic font-normal">
                            &ldquo;{heroPersona.tagline}&rdquo;
                          </p>
                        </div>
                        {universe === u.id && <Sparkles className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sound FX Toggle Button */}
          <button
            type="button"
            onClick={toggleMute}
            className="flex h-9 w-9 items-center justify-center rounded border-2 border-black bg-[var(--verse-card)] text-[var(--verse-text)] shadow-[2px_2px_0px_#000] transition-all hover:bg-[var(--verse-card-hover)] active:translate-x-0.5 active:translate-y-0.5"
            aria-label={isMuted ? 'Unmute comic sound effects' : 'Mute sound effects'}
            title={isMuted ? 'Audio Muted' : 'Comic SFX Enabled'}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-[var(--verse-muted)]" />
            ) : (
              <Volume2 className="h-4 w-4 text-[var(--verse-secondary)] animate-pulse" />
            )}
          </button>

          {/* Theme Toggle (Dark / Comic Paper) */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded border-2 border-black bg-[var(--verse-card)] text-[var(--verse-text)] shadow-[2px_2px_0px_#000] transition-all hover:bg-[var(--verse-card-hover)] active:translate-x-0.5 active:translate-y-0.5"
            aria-label="Toggle comic paper light / dark mode"
            title={`Switch to ${theme === 'dark' ? 'Comic Paper Light' : 'Cosmic Void Dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--verse-accent)]" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--verse-primary)]" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded border-2 border-black bg-[var(--verse-primary)] text-white shadow-[2px_2px_0px_#000] lg:hidden transition-all active:translate-x-0.5 active:translate-y-0.5"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="border-t-3 border-black bg-[var(--verse-card)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleNavLinkClick}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-md border-2 p-3 font-comic text-xl tracking-wider uppercase transition-all ${
                    isActive
                      ? 'border-black bg-[var(--verse-primary)] text-white shadow-[4px_4px_0px_#000]'
                      : 'border-black bg-[var(--verse-paper)] text-[var(--verse-text)] shadow-[2px_2px_0px_#000]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="rounded bg-black/20 px-2 py-0.5 font-tech text-xs text-[var(--verse-accent)]">
                  {item.badge}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t-2 border-black/20 pt-3">
            <span className="font-tech text-xs text-[var(--verse-muted)] flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--verse-secondary)]" />
              {contactDetails.location}
            </span>
            <button
              type="button"
              onClick={(e) => triggerThwip(e.clientX, e.clientY, 'THWIP!')}
              className="rounded border-2 border-black bg-[var(--verse-accent)] px-3 py-1 font-comic text-xs tracking-wider text-black shadow-[2px_2px_0px_#000]"
            >
              TEST THWIP!
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
