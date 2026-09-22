import { useEffect, useState } from 'react'

const numberFormatter = new Intl.NumberFormat('en-IN')
const difficultyColors = {
  basic: '#7c3aed',
  easy: '#d97706',
  medium: '#171f26',
  hard: '#22c55e',
}

const publicSnapshotColors = ['#171f26', '#d97706', '#22c55e']

function getDifficultyPalette(theme) {
  if (theme === 'dark') {
    return {
      basic: '#8b5cf6',
      easy: '#f59e0b',
      medium: '#7fa6b6',
      hard: '#22c55e',
    }
  }

  return difficultyColors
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

  return ['M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(
    ' ',
  )
}

function StatPill({ label, value }) {
  return (
    <div className="rounded-[1.15rem] border border-black/10 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)]">
        {value}
      </p>
    </div>
  )
}

function computeLegacyArcSegments(segments, total) {
  let currentAngle = 0
  return segments.map((segment) => {
    const startAngle = currentAngle
    const angle = total ? (segment.value / total) * 360 : 0
    const endAngle = currentAngle + angle
    currentAngle = endAngle

    return {
      ...segment,
      startAngle,
      endAngle,
      path: describeArc(70, 70, 48, startAngle, endAngle),
    }
  })
}

function DifficultyChart({ segments, available, theme }) {
  const isDark = theme === 'dark'
  const [activeSegment, setActiveSegment] = useState(null)

  if (!available) {
    return (
      <div className="rounded-[1.35rem] border border-dashed border-black/12 bg-white/70 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
          Difficulty Split
        </p>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          This platform does not publicly expose an easy / medium / hard breakdown from the
          profile data currently available.
        </p>
      </div>
    )
  }

  const total = segments.reduce((sum, segment) => sum + segment.value, 0)
  const arcSegments = computeLegacyArcSegments(segments, total)
  const activeItem = activeSegment ?? null

  return (
    <div className="rounded-[1.35rem] border border-black/10 bg-white/70 p-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
          <div
            className="absolute inset-0 rounded-full opacity-80"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 30% 30%, rgba(223,255,252,0.18), rgba(255,255,255,0.03) 55%, transparent 72%)'
                : 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(255,255,255,0.05) 55%, transparent 72%)',
            }}
          />
          <div
            className="absolute inset-[-10px] rounded-full blur-xl"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(77,184,167,0.14), rgba(23,31,38,0.02) 58%, transparent 72%)'
                : 'radial-gradient(circle, rgba(217,119,6,0.14), rgba(23,31,38,0.02) 58%, transparent 72%)',
            }}
          />
          <svg
            viewBox="0 0 140 140"
            className="relative h-34 w-34 overflow-visible drop-shadow-[0_16px_40px_rgba(23,31,38,0.12)]"
          >
            <circle
              cx="70"
              cy="70"
              r="48"
              fill="none"
              stroke="rgba(23,31,38,0.08)"
              strokeWidth="18"
            />
            {arcSegments.map((segment) => {
              const isActive = activeItem ? activeItem.label === segment.label : false
              const isDimmed = activeItem ? !isActive : false

              return (
                <path
                  key={segment.label}
                  d={segment.path}
                  fill="none"
                  stroke={segment.color}
                  strokeWidth={isActive ? 24 : 18}
                  strokeLinecap="round"
                  opacity={isDimmed ? 0.3 : 1}
                  className="cursor-pointer transition-all duration-300"
                  style={{
                    filter: isActive ? 'drop-shadow(0 10px 18px rgba(23,31,38,0.2))' : 'none',
                    transform: isActive ? 'scale(1.04)' : 'scale(1)',
                    transformOrigin: '70px 70px',
                  }}
                  onMouseEnter={() => setActiveSegment(segment)}
                  onMouseLeave={() => setActiveSegment(null)}
                />
              )
            })}
            <circle
              cx="70"
              cy="70"
              r="37"
              fill={isDark ? 'var(--surface)' : 'var(--paper)'}
              className="drop-shadow-[0_10px_24px_rgba(23,31,38,0.08)]"
            />
          </svg>
          <div className="absolute flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[var(--paper)] text-center shadow-[inset_0_0_0_1px_rgba(23,31,38,0.08),0_10px_24px_rgba(23,31,38,0.08)] backdrop-blur-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
              {activeItem ? activeItem.label : 'Total'}
            </span>
            <span className="mt-1 text-2xl font-semibold text-[var(--ink)]">
              {numberFormatter.format(activeItem ? activeItem.value : total)}
            </span>
          </div>
        </div>

        <div className="grid flex-1 gap-3">
          {segments.map((item) => (
            <div
              key={item.label}
              className="group relative flex items-center justify-between overflow-hidden rounded-[1rem] border border-black/10 bg-white px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-black/15 hover:shadow-[0_12px_24px_rgba(23,31,38,0.08)]"
              style={{
                opacity: activeItem && activeItem.label !== item.label ? 0.45 : 1,
                transform:
                  activeItem && activeItem.label === item.label
                    ? 'translateY(-2px)'
                    : undefined,
              }}
              onMouseEnter={() => setActiveSegment(item)}
              onMouseLeave={() => setActiveSegment(null)}
            >
              <div
                className="absolute inset-y-0 left-0 w-1.5 rounded-r-full opacity-90"
                style={{ backgroundColor: item.color }}
              />
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full shadow-[0_0_0_6px_rgba(23,31,38,0.03)] transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm font-medium text-[var(--muted)]">{item.label}</span>
              </div>
              <span className="text-lg font-semibold text-[var(--ink)]">
                {numberFormatter.format(item.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PublicSnapshotChart({ stats }) {
  const cards = [
    {
      label: 'Questions solved',
      value: stats.solved,
      accent: publicSnapshotColors[0],
      width: 100,
    },
    {
      label: 'Practice score',
      value: stats.score,
      accent: publicSnapshotColors[1],
      width: Math.max(42, Math.min(100, (stats.score / 400) * 100)),
    },
    {
      label: 'Institute rank',
      value: `#${numberFormatter.format(stats.instituteRank)}`,
      accent: publicSnapshotColors[2],
      width: Math.max(36, Math.min(100, 100 - stats.instituteRank / 80)),
      hint: 'Lower rank is better',
    },
  ]

  return (
    <div className="rounded-[1.35rem] border border-black/10 bg-white/70 p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
          Public Snapshot
        </p>
        <span className="text-xs font-medium text-[var(--muted)]">
          No login required
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-[1.1rem] border border-black/8 bg-white px-4 py-4"
          >
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                  {card.label}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[var(--ink)]">
                  {typeof card.value === 'number'
                    ? numberFormatter.format(card.value)
                    : card.value}
                </p>
              </div>
              {card.hint && (
                <span className="text-right text-xs leading-5 text-[var(--muted)]">
                  {card.hint}
                </span>
              )}
            </div>

            <div className="mt-4 h-2.5 rounded-full bg-[rgba(23,31,38,0.08)]">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${card.width}%`,
                  background: `linear-gradient(90deg, ${card.accent}, rgba(23,31,38,0.72))`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PlatformCard({ title, subtitle, href, status, metrics, note, logo, chart, theme }) {
  const isDark = theme === 'dark'

  return (
    <article
      className="rounded-[1.75rem] border border-black/10 p-6 shadow-[0_18px_40px_rgba(23,31,38,0.05)]"
      style={{
        background: isDark
          ? 'linear-gradient(180deg, rgba(16,31,36,1), rgba(10,22,27,0.96))'
          : 'linear-gradient(180deg, rgba(255,255,255,1), rgba(249,246,239,0.95))',
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_8px_20px_rgba(23,31,38,0.06)]">
            <img
              src={logo}
              alt={`${title} logo`}
              className="h-9 w-9 object-contain"
            />
          </div>
          <div>
            <p className="section-label">{title}</p>
            {typeof subtitle === 'string' ? (
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">{subtitle}</h3>
            ) : (
              subtitle
            )}
          </div>
        </div>
        <span className="rounded-full bg-[var(--ink)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--paper)]">
          Live
        </span>
      </div>

      {status === 'loading' && (
        <p className="mt-6 text-sm leading-7 text-[var(--muted)]">Loading latest profile data...</p>
      )}

      {status === 'error' && (
        <div className="mt-6 rounded-[1.25rem] border border-black/10 bg-white p-4">
          <p className="text-sm leading-7 text-[var(--muted)]">{note}</p>
        </div>
      )}

      {status === 'ready' && (
        <div className="mt-6 space-y-4">
          {chart}
          <div className="grid gap-4 sm:grid-cols-2">{metrics}</div>
        </div>
      )}

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-[var(--ink)] shadow-[0_12px_24px_rgba(23,31,38,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-black/15 hover:shadow-[0_16px_28px_rgba(23,31,38,0.1)]"
      >
        <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-black/8 bg-[var(--paper)]">
          <img src={logo} alt="" className="h-5 w-5 object-contain" />
        </span>
        <span>Open profile</span>
        <span className="text-base leading-none text-[var(--muted)]">↗</span>
      </a>
    </article>
  )
}

function GfgHeaderTitle({ name, score }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <h3 className="text-2xl font-semibold tracking-[-0.04em]">{name}</h3>
      <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
        Coding Score {numberFormatter.format(score)}
      </span>
    </div>
  )
}

function CodingProfilesSection({ profiles, theme }) {
  const [stats, setStats] = useState({
    leetcode: { status: 'loading', data: null, error: null },
    geeksforgeeks: { status: 'loading', data: null, error: null },
    syncedAt: null,
  })
  const palette = getDifficultyPalette(theme)

  useEffect(() => {
    let isCancelled = false

    async function loadProfiles() {
      const params = new URLSearchParams({
        leetcode: profiles.leetcode.username,
        geeksforgeeks: profiles.geeksforgeeks.username,
      })
      const response = await fetch(`/api/coding-profiles?${params.toString()}`)

      if (!response.ok) {
        throw new Error('Coding profile stats could not be loaded.')
      }

      const payload = await response.json()

      if (isCancelled) return

      setStats({
        leetcode: payload.leetcode,
        geeksforgeeks: payload.geeksforgeeks,
        syncedAt: payload.syncedAt
          ? new Date(payload.syncedAt).toLocaleString('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short',
            })
          : new Date().toLocaleString('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short',
            }),
      })
    }

    loadProfiles().catch((error) => {
      if (isCancelled) return

      setStats({
        leetcode: {
          status: 'error',
          data: null,
          error: error instanceof Error ? error.message : 'LeetCode stats are unavailable.',
        },
        geeksforgeeks: {
          status: 'error',
          data: null,
          error:
            error instanceof Error ? error.message : 'GeeksforGeeks stats are unavailable.',
        },
        syncedAt: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      })
    })

    return () => {
      isCancelled = true
    }
  }, [profiles.geeksforgeeks.username, profiles.leetcode.username])

  return (
    <section
      id="coding-profiles"
      className="scroll-mt-28 rounded-[2rem] border border-black/10 bg-[var(--paper)] p-6 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-label">Coding Profiles</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
            Platforms I practice on
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-[var(--muted)]">
          This section pulls live profile data through your portfolio backend, which keeps the
          stats reliable without needing browser hacks or login cookies. Last attempted sync:{' '}
          {stats.syncedAt ?? 'Loading...'}
        </p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <PlatformCard
          title="LeetCode"
          subtitle={stats.leetcode.data?.title ?? profiles.leetcode.username}
          href={profiles.leetcode.url}
          logo={profiles.leetcode.logo}
          status={stats.leetcode.status}
          note={stats.leetcode.error}
          theme={theme}
          chart={
            stats.leetcode.data && (
              <DifficultyChart
                theme={theme}
                available
                segments={[
                  {
                    label: 'Easy',
                    value: stats.leetcode.data.easy,
                    color: palette.easy,
                  },
                  {
                    label: 'Medium',
                    value: stats.leetcode.data.medium,
                    color: palette.medium,
                  },
                  {
                    label: 'Hard',
                    value: stats.leetcode.data.hard,
                    color: palette.hard,
                  },
                ]}
              />
            )
          }
          metrics={
            stats.leetcode.data && (
              <>
                <StatPill
                  label="Problems Solved"
                  value={numberFormatter.format(stats.leetcode.data.solved)}
                />
                <StatPill
                  label="Global Ranking"
                  value={`#${numberFormatter.format(stats.leetcode.data.ranking)}`}
                />
              </>
            )
          }
        />

        <PlatformCard
          title="GeeksforGeeks"
          subtitle={
            stats.geeksforgeeks.data ? (
              <GfgHeaderTitle
                name={stats.geeksforgeeks.data.title}
                score={stats.geeksforgeeks.data.score}
              />
            ) : (
              profiles.geeksforgeeks.username
            )
          }
          href={profiles.geeksforgeeks.url}
          logo={profiles.geeksforgeeks.logo}
          status={stats.geeksforgeeks.status}
          note={stats.geeksforgeeks.error}
          theme={theme}
          chart={
            stats.geeksforgeeks.data?.breakdown ? (
              <DifficultyChart
                theme={theme}
                available
                segments={[
                  {
                    label: 'Basic',
                    value: stats.geeksforgeeks.data.breakdown.basic,
                    color: palette.basic,
                  },
                  {
                    label: 'Easy',
                    value: stats.geeksforgeeks.data.breakdown.easy,
                    color: palette.easy,
                  },
                  {
                    label: 'Medium',
                    value: stats.geeksforgeeks.data.breakdown.medium,
                    color: palette.medium,
                  },
                  {
                    label: 'Hard',
                    value: stats.geeksforgeeks.data.breakdown.hard,
                    color: palette.hard,
                  },
                ]}
              />
            ) : (
              stats.geeksforgeeks.data && <PublicSnapshotChart stats={stats.geeksforgeeks.data} />
            )
          }
          metrics={
            stats.geeksforgeeks.data && (
              <>
                <StatPill
                  label="Questions Solved"
                  value={numberFormatter.format(stats.geeksforgeeks.data.solved)}
                />
                <StatPill
                  label="Institute Rank"
                  value={`#${numberFormatter.format(stats.geeksforgeeks.data.instituteRank)}`}
                />
              </>
            )
          }
        />
      </div>
    </section>
  )
}

export default CodingProfilesSection
