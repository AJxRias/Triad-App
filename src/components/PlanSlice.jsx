// Shows today's planned tasks for one subcategory so they can be checked off in context.
import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { today } from '../lib/core'
import { Check, Card } from './ui'

export default function PlanSlice({ category, sub, color }) {
  const date = today()
  const plan = useStore((s) => (s.days[date]?.plan || []).filter((t) => t.category === category && t.sub === sub))
  const setDay = useStore((s) => s.setDay)
  if (!plan.length)
    return (
      <Card className="mb-4 text-sm text-mute">
        No goals planned here today. <Link to="/plan" className="underline" style={{ color }}>Open the planner</Link>
      </Card>
    )
  return (
    <div className="mb-4 space-y-2">
      <div className="text-xs font-medium uppercase tracking-wider text-mute">Today's goals</div>
      {plan.map((t) => (
        <Check key={t.id} checked={t.done} label={t.title} color={color}
          onChange={() => setDay(date, (d) => { d.plan = d.plan.map((x) => x.id === t.id ? { ...x, done: !x.done } : x); return d })} />
      ))}
    </div>
  )
}
