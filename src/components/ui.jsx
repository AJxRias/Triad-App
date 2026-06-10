import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Check as CheckIcon, Minus, Plus, Flame } from 'lucide-react'
import { CATS } from '../store/seed'

export function Page({ title, subtitle, back, accent, children, action }) {
  const nav = useNavigate()
  return (
    <div className="mx-auto max-w-xl px-4 pb-28 pt-5">
      <header className="mb-5 flex items-start gap-2">
        {back && (
          <button onClick={() => nav(back)} className="mt-0.5 rounded-lg border border-line bg-raised p-1.5 text-mute hover:text-ink" aria-label="Back">
            <ChevronLeft size={18} />
          </button>
        )}
        <div className="flex-1">
          <h1 className="text-xl font-semibold tracking-tight" style={accent ? { color: accent } : undefined}>{title}</h1>
          {subtitle && <p className="mt-0.5 text-sm text-mute">{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </div>
  )
}

export const Card = ({ className = '', ...p }) => <div className={`card ${className}`} {...p} />

export function Bar({ pct, color }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-raised">
      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, pct)}%`, background: color }} />
    </div>
  )
}

export function Check({ checked, onChange, label, color = '#8B96A8', sub }) {
  return (
    <button onClick={onChange} className="flex w-full items-center gap-3 rounded-xl border border-line bg-raised px-3 py-2.5 text-left hover:border-mute/60">
      <span
        className="grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors"
        style={checked ? { background: color, borderColor: color, color: '#0B0E14' } : { borderColor: '#3a4356' }}
      >
        {checked && <CheckIcon size={14} strokeWidth={3} />}
      </span>
      <span className="flex-1">
        <span className={`block text-sm ${checked ? 'text-mute line-through' : 'text-ink'}`}>{label}</span>
        {sub && <span className="block text-xs text-mute">{sub}</span>}
      </span>
    </button>
  )
}

export function Counter({ value, onChange, step = 1, min = 0, suffix = '', target }) {
  return (
    <div className="flex items-center gap-3">
      <button className="btn-ghost !p-2" onClick={() => onChange(Math.max(min, +(value - step).toFixed(2)))} aria-label="Decrease"><Minus size={16} /></button>
      <div className="num min-w-[5.5rem] text-center text-2xl font-semibold">
        {value}<span className="ml-1 text-sm text-mute">{suffix}{target ? ` / ${target}` : ''}</span>
      </div>
      <button className="btn-ghost !p-2" onClick={() => onChange(+(value + step).toFixed(2))} aria-label="Increase"><Plus size={16} /></button>
    </div>
  )
}

export const StreakChip = ({ n, color }) => (
  <span className="chip border border-line bg-raised" style={{ color }}>
    <Flame size={12} /> {n}d
  </span>
)

// Signature element: three concentric category rings with total score in the middle.
export function TripleRing({ score, size = 196 }) {
  const rings = [
    { c: CATS.physical.color, pct: score.physical, r: 0.46 },
    { c: CATS.mental.color, pct: score.mental, r: 0.37 },
    { c: CATS.lifestyle.color, pct: score.lifestyle, r: 0.28 },
  ]
  const cx = size / 2
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Daily score ${score.total} of 300`}>
      {rings.map(({ c, pct, r }, i) => {
        const radius = size * r
        const circ = 2 * Math.PI * radius
        return (
          <g key={i}>
            <circle cx={cx} cy={cx} r={radius} fill="none" stroke="#1B2230" strokeWidth={size * 0.055} />
            <circle
              cx={cx} cy={cx} r={radius} fill="none" stroke={c} strokeWidth={size * 0.055}
              strokeLinecap="round" strokeDasharray={circ}
              strokeDashoffset={circ * (1 - Math.min(100, pct) / 100)}
              transform={`rotate(-90 ${cx} ${cx})`}
              style={{ transition: 'stroke-dashoffset .7s ease', filter: `drop-shadow(0 0 5px ${c}55)` }}
            />
          </g>
        )
      })}
      <text x={cx} y={cx - 4} textAnchor="middle" className="num" fill="#E8EDF5" fontSize={size * 0.16} fontWeight="700" fontFamily="Space Grotesk">{score.total}</text>
      <text x={cx} y={cx + size * 0.09} textAnchor="middle" fill="#8B96A8" fontSize={size * 0.055} fontFamily="Inter">of 300</text>
    </svg>
  )
}

export function SubLink({ to, title, meta, color }) {
  return (
    <Link to={to} className="card flex items-center justify-between hover:border-mute/60">
      <div>
        <div className="text-sm font-medium">{title}</div>
        {meta && <div className="mt-0.5 text-xs text-mute">{meta}</div>}
      </div>
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
    </Link>
  )
}

export function Empty({ children }) {
  return <div className="card border-dashed text-center text-sm text-mute">{children}</div>
}
