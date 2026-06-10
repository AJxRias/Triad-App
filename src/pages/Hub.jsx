import { useStore } from '../store/useStore'
import { CATS } from '../store/seed'
import { today, dayScore } from '../lib/core'
import { Page, SubLink, Bar, Card } from '../components/ui'

export default function Hub({ cat }) {
  const c = CATS[cat]
  const date = today()
  const day = useStore((s) => s.days[date])
  const score = dayScore(day)[cat]
  const plan = day?.plan || []

  const meta = (sub) => {
    const t = plan.filter((x) => x.category === cat && x.sub === sub)
    return t.length ? `${t.filter((x) => x.done).length}/${t.length} goals done today` : 'No goals planned today'
  }

  return (
    <Page title={c.label} back="/" accent={c.color}>
      <Card className="mb-4">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-sm text-mute">Today</span>
          <span className="num text-2xl font-semibold" style={{ color: c.color }}>{score}%</span>
        </div>
        <Bar pct={score} color={c.color} />
      </Card>
      <div className="space-y-3">
        {Object.entries(c.subs).map(([k, name]) => (
          <SubLink key={k} to={`/${cat}/${k}`} title={name} meta={meta(k)} color={c.color} />
        ))}
      </div>
    </Page>
  )
}
