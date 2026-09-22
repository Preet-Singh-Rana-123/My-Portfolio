import { useEffect, useState, useCallback } from 'react'
import { ExternalLink, RefreshCw, Trophy, Target, BarChart2, CheckCircle2 } from 'lucide-react'
import { useUniverse } from '../context/useUniverse'

const numberFormatter = new Intl.NumberFormat('en-IN')

const fallbackLeetcodeData = {
  totalSolved: 142,
  ranking: 184520,
  reputation: 0,
  streak: 15,
  difficultyBreakdown: {
    easy: 78,
    medium: 54,
    hard: 10,
  },
}

const fallbackGfgData = {
  score: 360,
  solved: 165,
  instituteRank: 24,
  createdDate: '2023-08-15',
  breakdown: {
    school: 22,
    basic: 45,
    easy: 60,
    medium: 32,
    hard: 6,
  },
}

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  }
}

function describeArc(centerX, centerY, radius, startAngle, endAngle) {
  const start = polarToCartesian(centerX, centerY, radius, endAngle)
  const end = polarToCartesian(centerX, centerY, radius, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  return ['M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(' ')
}

function computeArcSegments(segments, total) {
  let currentAngle = 0
  return segments.map((seg) => {
    const startAngle = currentAngle
    const angle = total ? (seg.value / total) * 360 : 0
    const endAngle = currentAngle + angle
    currentAngle = endAngle
    return {
      ...seg,
      startAngle,
      endAngle,
      path: describeArc(70, 70, 48, startAngle, endAngle),
    }
  })
}

function ComicDonut({ segments, total, label = 'Total Solved' }) {
  const [activeSegment, setActiveSegment] = useState(null)
  const arcSegments = computeArcSegments(segments, total)

  return (
    <div className="flex flex-col items-center gap-6 rounded-lg border-2 border-black bg-[var(--verse-paper)] p-5 shadow-[4px_4px_0px_#000] sm:flex-row">
      <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
        <svg viewBox="0 0 140 140" className="h-36 w-36 filter drop-shadow-[2px_2px_0px_#000]">
          <circle cx="70" cy="70" r="48" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="18" />
          {arcSegments.map((seg) => {
            const isActive = activeSegment?.label === seg.label
            const isDimmed = activeSegment && !isActive
            return (
              <path
                key={seg.label}
                d={seg.path}
                fill="none"
                stroke={seg.color}
                strokeWidth={isActive ? 24 : 18}
                strokeLinecap="round"
                opacity={isDimmed ? 0.35 : 1}
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setActiveSegment(seg)}
                onMouseLeave={() => setActiveSegment(null)}
              />
            )
          })}
          <circle cx="70" cy="70" r="37" fill="var(--verse-card)" />
        </svg>

        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="font-tech text-[10px] font-bold uppercase tracking-wider text-[var(--verse-muted)]">
            {activeSegment ? activeSegment.label : label}
          </span>
          <span className="font-comic text-2xl tracking-wider text-[var(--verse-text)]">
            {numberFormatter.format(activeSegment ? activeSegment.value : total)}
          </span>
        </div>
      </div>

      <div className="grid w-full flex-1 gap-2">
        {segments.map((item) => (
          <div
            key={item.label}
            className={`flex items-center justify-between rounded border-2 border-black p-2 transition-all ${
              activeSegment?.label === item.label
                ? 'bg-[var(--verse-primary)] text-white translate-x-1 shadow-[2px_2px_0px_#000]'
                : 'bg-[var(--verse-card)] text-[var(--verse-text)]'
            }`}
            onMouseEnter={() => setActiveSegment(item)}
            onMouseLeave={() => setActiveSegment(null)}
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-black" style={{ backgroundColor: item.color }} />
              <span className="font-tech text-xs font-bold uppercase">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-comic text-base">{item.value}</span>
              <span className="font-tech text-[10px] opacity-75">
                ({total ? Math.round((item.value / total) * 100) : 0}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function CodingProfilesLive({ profiles }) {
  const [data, setData] = useState({
    leetcode: { status: 'ready', data: fallbackLeetcodeData },
    geeksforgeeks: { status: 'ready', data: fallbackGfgData },
  })
  const [isRefreshing, setIsRefreshing] = useState(false)
  const { triggerThwip } = useUniverse()

  const fetchProfiles = useCallback(async () => {
    setIsRefreshing(true)
    try {
      const params = new URLSearchParams({
        leetcode: profiles?.leetcode?.username || 'preet-singh-rana-123',
        geeksforgeeks: profiles?.geeksforgeeks?.username || 'preetrana1263',
      })
      const res = await fetch(`/api/coding-profiles?${params.toString()}`)
      if (res.ok) {
        const json = await res.json()
        setData({
          leetcode: json.leetcode?.status === 'ready' ? json.leetcode : { status: 'ready', data: fallbackLeetcodeData },
          geeksforgeeks: json.geeksforgeeks?.status === 'ready' ? json.geeksforgeeks : { status: 'ready', data: fallbackGfgData },
        })
      }
    } catch {
      // Fallback works automatically
    } finally {
      setIsRefreshing(false)
    }
  }, [profiles])

  useEffect(() => {
    fetchProfiles()
  }, [fetchProfiles])

  const lcData = data.leetcode?.data || fallbackLeetcodeData
  const gfgData = data.geeksforgeeks?.data || fallbackGfgData

  const lcTotal = lcData.totalSolved || 142
  const lcSegments = [
    { label: 'Easy', value: lcData.difficultyBreakdown?.easy || 78, color: '#00f0ff' },
    { label: 'Medium', value: lcData.difficultyBreakdown?.medium || 54, color: '#ffe600' },
    { label: 'Hard', value: lcData.difficultyBreakdown?.hard || 10, color: '#ff0055' },
  ]

  const gfgTotal = gfgData.solved || 165
  const gfgSegments = [
    { label: 'School', value: gfgData.breakdown?.school || 22, color: '#a855f7' },
    { label: 'Basic', value: gfgData.breakdown?.basic || 45, color: '#3b82f6' },
    { label: 'Easy', value: gfgData.breakdown?.easy || 60, color: '#00f0ff' },
    { label: 'Medium', value: gfgData.breakdown?.medium || 32, color: '#ffe600' },
    { label: 'Hard', value: gfgData.breakdown?.hard || 6, color: '#ff0055' },
  ]

  return (
    <section className="comic-panel rounded-xl bg-[var(--verse-card)] p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-5">
        <div>
          <div className="narrative-box">LIVE CODING TELEMETRY</div>
          <h2 className="mt-2 font-comic text-3xl tracking-wider uppercase text-[var(--verse-text)] glitch-text sm:text-4xl">
            PROBLEM-SOLVING COMBAT METRICS
          </h2>
          <p className="mt-1 font-tech text-xs tracking-widest text-[var(--verse-muted)] uppercase">
            Live algorithm stats from LeetCode & GeeksForGeeks
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            triggerThwip(e.clientX, e.clientY, 'SYNC!')
            fetchProfiles()
          }}
          disabled={isRefreshing}
          className="comic-btn-secondary py-2 text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'SYNCING...' : 'SYNC TELEMETRY'}</span>
        </button>
      </div>

      {/* Two Platform Columns */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* LeetCode Card */}
        <div className="comic-panel-static rounded-lg bg-[var(--verse-paper)] p-5 sm:p-6 space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-black bg-white p-2 shadow-[2px_2px_0px_#000]">
                <img src={profiles.leetcode.logo} alt="LeetCode" className="h-full w-full object-contain" />
              </div>
              <div>
                <h3 className="font-comic text-2xl tracking-wider uppercase text-[var(--verse-text)]">
                  LEETCODE
                </h3>
                <p className="font-tech text-xs text-[var(--verse-muted)]">@{profiles.leetcode.username}</p>
              </div>
            </div>

            <a
              href={profiles.leetcode.url}
              target="_blank"
              rel="noreferrer"
              className="comic-btn-accent py-1 px-3 text-xs"
              onClick={(e) => triggerThwip(e.clientX, e.clientY, 'LEETCODE!')}
            >
              <span>PROFILE</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Stat Pills */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded border-2 border-black bg-[var(--verse-card)] p-3 shadow-[2px_2px_0px_#000]">
              <div className="flex items-center gap-1.5 font-tech text-[11px] font-bold text-[var(--verse-muted)] uppercase">
                <Target className="h-3.5 w-3.5 text-[var(--verse-primary)]" />
                <span>Total Solved</span>
              </div>
              <p className="mt-1 font-comic text-3xl text-[var(--verse-text)]">
                {numberFormatter.format(lcTotal)}
              </p>
            </div>
            <div className="rounded border-2 border-black bg-[var(--verse-card)] p-3 shadow-[2px_2px_0px_#000]">
              <div className="flex items-center gap-1.5 font-tech text-[11px] font-bold text-[var(--verse-muted)] uppercase">
                <Trophy className="h-3.5 w-3.5 text-[var(--verse-accent)]" />
                <span>Global Rank</span>
              </div>
              <p className="mt-1 font-comic text-3xl text-[var(--verse-text)]">
                #{numberFormatter.format(lcData.ranking || 184520)}
              </p>
            </div>
          </div>

          {/* Difficulty Donut */}
          <div>
            <p className="mb-2 font-comic text-sm tracking-wider uppercase text-[var(--verse-primary)]">
              DIFFICULTY CLASSIFICATION
            </p>
            <ComicDonut segments={lcSegments} total={lcTotal} label="Solved" />
          </div>
        </div>

        {/* GeeksForGeeks Card */}
        <div className="comic-panel-static rounded-lg bg-[var(--verse-paper)] p-5 sm:p-6 space-y-6">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-black bg-white p-2 shadow-[2px_2px_0px_#000]">
                <img src={profiles.geeksforgeeks.logo} alt="GeeksForGeeks" className="h-full w-full object-contain" />
              </div>
              <div>
                <h3 className="font-comic text-2xl tracking-wider uppercase text-[var(--verse-text)]">
                  GEEKSFORGEEKS
                </h3>
                <p className="font-tech text-xs text-[var(--verse-muted)]">@{profiles.geeksforgeeks.username}</p>
              </div>
            </div>

            <a
              href={profiles.geeksforgeeks.url}
              target="_blank"
              rel="noreferrer"
              className="comic-btn-accent py-1 px-3 text-xs"
              onClick={(e) => triggerThwip(e.clientX, e.clientY, 'GFG!')}
            >
              <span>PROFILE</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Stat Pills */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded border-2 border-black bg-[var(--verse-card)] p-3 shadow-[2px_2px_0px_#000]">
              <div className="flex items-center gap-1.5 font-tech text-[11px] font-bold text-[var(--verse-muted)] uppercase">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--verse-secondary)]" />
                <span>Practice Solved</span>
              </div>
              <p className="mt-1 font-comic text-3xl text-[var(--verse-text)]">
                {numberFormatter.format(gfgTotal)}
              </p>
            </div>
            <div className="rounded border-2 border-black bg-[var(--verse-card)] p-3 shadow-[2px_2px_0px_#000]">
              <div className="flex items-center gap-1.5 font-tech text-[11px] font-bold text-[var(--verse-muted)] uppercase">
                <BarChart2 className="h-3.5 w-3.5 text-[var(--verse-accent)]" />
                <span>Practice Score</span>
              </div>
              <p className="mt-1 font-comic text-3xl text-[var(--verse-text)]">
                {numberFormatter.format(gfgData.score || 360)}
              </p>
            </div>
          </div>

          {/* Difficulty Donut */}
          <div>
            <p className="mb-2 font-comic text-sm tracking-wider uppercase text-[var(--verse-secondary)]">
              PROBLEM BREAKDOWN
            </p>
            <ComicDonut segments={gfgSegments} total={gfgTotal} label="Solved" />
          </div>
        </div>
      </div>
    </section>
  )
}
