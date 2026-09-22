import { useUniverse } from '../context/useUniverse'

export default function ComicMarquee({ text }) {
  const { universeData } = useUniverse()

  const defaultItems = [
    `★ DIMENSION: ${universeData.dimension.toUpperCase()}`,
    '★ TEXTI C++17 TERMINAL BUFFER ENGINE ONLINE',
    '★ QUANTUM FINANCE MATRIX (CHART.JS) CALIBRATED',
    '★ REAL-TIME CRDT SYNC SUB-100MS STABLE',
    '★ 8.41 CGPA LOGGED IN ARCHIVES',
    '★ 200+ DSA COMBAT MISSIONS CLEARED',
    '★ DOCKER & AWS CLOUD PIPELINES ARMED',
    '★ MUMBATTAN SECTOR ACTIVE (CHAI MEANS TEA!) ☕',
    '★ READY FOR MULTIVERSE MISSIONS',
  ]

  const items = text || defaultItems

  return (
    <div className="relative overflow-hidden border-y-3 border-black bg-[var(--verse-accent)] py-2 text-black select-none shadow-[0_4px_0px_#000]">
      <div className="flex w-max animate-[marquee_24s_linear_infinite] items-center gap-8 font-comic text-base tracking-wider uppercase sm:text-lg">
        {[...items, ...items, ...items].map((item, index) => (
          <span key={index} className="inline-flex items-center gap-4">
            <span className="font-extrabold">{item}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
