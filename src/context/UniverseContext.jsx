import { useEffect, useState, useCallback } from 'react'
import { playUniverseSound, playThwipSound } from '../utils/spiderVerseAudio'
import { UNIVERSES } from '../constants/universes'
import { getPersonality } from '../data/spiderPersonalities'
import { UniverseContext } from './UniverseContextInstance'

let burstCounter = 0

export function UniverseProvider({ children }) {
  const [universe, setUniverse] = useState(() => {
    return window.localStorage.getItem('spider-universe') || 'earth-1610'
  })

  const [theme, setTheme] = useState(() => {
    return window.localStorage.getItem('spider-theme') || 'dark'
  })

  const [isMuted, setIsMuted] = useState(() => {
    return window.localStorage.getItem('spider-muted') === 'true'
  })

  const [clickBursts, setClickBursts] = useState([])
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.universe = universe
    window.localStorage.setItem('spider-universe', universe)
  }, [universe])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('spider-theme', theme)
  }, [theme])

  useEffect(() => {
    window.localStorage.setItem('spider-muted', String(isMuted))
  }, [isMuted])

  const switchUniverse = useCallback((nextUniverse) => {
    if (nextUniverse === universe) return
    setIsGlitching(true)
    playUniverseSound(nextUniverse, isMuted)
    setUniverse(nextUniverse)
    setTimeout(() => {
      setIsGlitching(false)
    }, 450)
  }, [universe, isMuted])

  const toggleTheme = useCallback(() => {
    playUniverseSound(universe, isMuted)
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [universe, isMuted])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev
      if (!next) {
        playThwipSound(false)
      }
      return next
    })
  }, [])

  const currentPersonality = getPersonality(universe)

  const triggerThwip = useCallback((x, y, word = 'THWIP!') => {
    playThwipSound(isMuted)
    burstCounter += 1
    const id = burstCounter
    const wordsPool = currentPersonality.burstWords || ['THWIP!', 'POW!', 'BOOM!']
    const chosenWord = word === 'THWIP!'
      ? wordsPool[burstCounter % wordsPool.length]
      : word

    setClickBursts((prev) => [
      ...prev.slice(-12),
      {
        id,
        x: x || window.innerWidth / 2,
        y: y || window.innerHeight / 2,
        word: chosenWord,
      },
    ])

    setTimeout(() => {
      setClickBursts((prev) => prev.filter((item) => item.id !== id))
    }, 700)
  }, [isMuted, currentPersonality])

  const currentUniverseData = UNIVERSES.find((u) => u.id === universe) || UNIVERSES[0]

  return (
    <UniverseContext.Provider
      value={{
        universe,
        universeData: currentUniverseData,
        personality: currentPersonality,
        switchUniverse,
        theme,
        toggleTheme,
        isMuted,
        toggleMute,
        triggerThwip,
        isGlitching,
        setIsGlitching,
      }}
    >
      {children}
      {/* Floating Click Bursts Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
        {clickBursts.map((burst) => (
          <div
            key={burst.id}
            className="animate-thwip pointer-events-none absolute select-none"
            style={{
              left: `${burst.x}px`,
              top: `${burst.y}px`,
            }}
          >
            <span
              className="inline-block rounded-md border-3 border-black bg-[var(--verse-accent)] px-3 py-1 font-comic text-2xl tracking-wider text-black shadow-[4px_4px_0px_#000]"
              style={{
                textShadow: '1px 1px 0px #fff',
              }}
            >
              {burst.word}
            </span>
          </div>
        ))}
      </div>

      {/* Screen Glitch flash when switching dimensions */}
      {isGlitching && (
        <div className="pointer-events-none fixed inset-0 z-[9998] flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition duration-200">
          <div className="animate-verse-glitch flex flex-col items-center gap-3 rounded-lg border-4 border-black bg-[var(--verse-primary)] px-8 py-5 text-white shadow-[8px_8px_0px_#000]">
            <span className="font-comic text-3xl tracking-widest text-white">
              WARPING TO {currentUniverseData.dimension.toUpperCase()}...
            </span>
            <span className="font-tech text-xs uppercase tracking-[0.3em] text-black">
              DIMENSIONAL RE-ALIGNMENT IN PROGRESS
            </span>
          </div>
        </div>
      )}
    </UniverseContext.Provider>
  )
}
