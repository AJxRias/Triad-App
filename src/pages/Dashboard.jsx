import { Link } from 'react-router-dom'
import { Play, NotebookPen } from 'lucide-react'
import { useStore } from '../store/useStore'
import { CATS } from '../store/seed'
import { today, fmtLong, dayScore, streak, categoryStreak, weekStats } from '../lib/core'
import { Card, Bar, TripleRing, StreakChip } from '../components/ui'

const QUOTES = [
  'Discipline is choosing what you want most over what you want now.',
  'You don’t rise to your goals. You fall to your systems.',
  'Small daily wins compound into a different life.',
  'The plan is the easy part. Showing up is the work.',
]

export default function Dashboard() {
  const date = today()
  const days = useStore((s) => s.days)
  const settings = useStore((s) => s.settings)
  const day = days[date]
  const score = dayScore(day)
  const wk = weekStats(days)
  const mainStreak = streak(days, settings.streakThreshold)
  const planned = day?.plan?.length || 0
  const quote = QUOTES[new Date().getDate() % QUOTES.length]

  return (
    <div className="mx-auto max-w-xl px-4 pb-28 pt-6">
      <header className="mb-5">
        <div className="text-xs font-medium uppercase tracking-[0.2em] text-mute">Triad · Life OS</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">{fmtLong(date)}</h1>
      </header>

      <Card className="mb-4 flex flex-col items-center pb-5 pt-5">
        <TripleRing score={score} />
        <div className="mt-3 flex items-center gap-2 text-sm text-mute">
          <StreakChip n={mainStreak} color="#E8EDF5" />
          <span>weekly avg <span className="num text-ink">{wk.avg}</span></span>
          <span>· best <span className="num text-ink">{wk.best?.s.total ?? 0}</span></span>
        </div>
        <div className="mt-4 flex w-full gap-2">
          <Link to="/plan" className="btn flex-1 bg-ink text-bg font-semibold hover:opacity-90">
            <Play size={16} /> {planned ? 'Today’s plan' : 'Plan today'}
          </Link>
          <Link to="/mental/peace" className="btn-ghost flex-1">
            <NotebookPen size={16} /> Daily review
          </Link>
        </div>
      </Card>

      <div className="space-y-3">
        {Object.entries(CATS).map(([k, c]) => {
          const tasks = (day?.plan || []).filter((t) => t.category === k)
          const done = tasks.filter((t) => t.done).length
          return (
            <Link key={k} to={`/${k}`} className="card block hover:border-mute/60">
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                  <span className="font-medium">{c.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <StreakChip n={categoryStreak(days, k)} color={c.color} />
                  <span className="num text-lg font-semibold" style={{ color: c.color }}>{score[k]}%</span>
                </div>
              </div>
              <Bar pct={score[k]} color={c.color} />
              <div className="mt-2 text-xs text-mute">
                {done} done · {tasks.length - done} pending · {Object.values(c.subs).join(' · ')}
              </div>
            </Link>
          )
        })}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[['Done (7d)', wk.done], ['Missed (7d)', wk.missed], ['Workouts (7d)', wk.workouts]].map(([l, v]) => (
          <Card key={l} className="!p-3">
            <div className="num text-xl font-semibold">{v}</div>
            <div className="text-[11px] text-mute">{l}</div>
          </Card>
        ))}
      </div>

      <p className="mt-5 text-center text-xs italic text-mute/80">“{quote}”</p>
    </div>
  )
}
