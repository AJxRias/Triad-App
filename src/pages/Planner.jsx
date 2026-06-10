import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { today, fmtLong } from '../lib/core'
import { Page, Check, Card } from '../components/ui'

export default function Planner() {
  const date = today()
  const [tab, setTab] = useState('physical')
  const [custom, setCustom] = useState('')
  const [customSub, setCustomSub] = useState('')
  const lib = useStore((s) => s.taskLibrary)
  const plan = useStore((s) => s.days[date]?.plan || [])
  const setDay = useStore((s) => s.setDay)
  const cat = CATS[tab]
  const inPlan = (taskId) => plan.find((t) => t.taskId === taskId)
  const catCount = (k) => plan.filter((t) => t.category === k).length

  const toggleLibTask = (t) =>
    setDay(date, (d) => {
      const existing = d.plan.find((x) => x.taskId === t.id)
      d.plan = existing
        ? d.plan.filter((x) => x.taskId !== t.id)
        : [...d.plan, { id: uid(), taskId: t.id, title: t.title, category: t.category, sub: t.sub, done: false }]
      return d
    })

  const addCustom = () => {
    if (!custom.trim()) return
    const sub = customSub || Object.keys(cat.subs)[0]
    setDay(date, (d) => {
      d.plan.push({ id: uid(), title: custom.trim(), category: tab, sub, done: false })
      return d
    })
    setCustom('')
  }

  return (
    <Page title="Daily Planner" subtitle={fmtLong(date)}>
      <div className="mb-4 grid grid-cols-3 gap-2">
        {Object.entries(CATS).map(([k, c]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`rounded-xl border px-2 py-2 text-sm font-medium transition-colors ${tab === k ? 'text-bg' : 'border-line bg-raised text-mute'}`}
            style={tab === k ? { background: c.color, borderColor: c.color } : undefined}>
            {c.label}
            <span className="ml-1 text-xs opacity-80">{catCount(k)}/3</span>
          </button>
        ))}
      </div>

      {catCount(tab) < 3 && (
        <Card className="mb-4 text-sm" style={{ borderColor: cat.color + '55' }}>
          Rule of 3 — pick at least <span className="font-semibold" style={{ color: cat.color }}>3 {cat.label} goals</span> for today. More is allowed.
        </Card>
      )}

      {Object.entries(cat.subs).map(([sk, sname]) => {
        const tasks = lib.filter((t) => t.category === tab && t.sub === sk && !t.archived)
        const adhoc = plan.filter((t) => t.category === tab && t.sub === sk && !t.taskId)
        if (!tasks.length && !adhoc.length) return null
        return (
          <section key={sk} className="mb-5">
            <h2 className="mb-2 text-xs font-medium uppercase tracking-wider text-mute">{sname}</h2>
            <div className="space-y-2">
              {tasks.map((t) => (
                <Check key={t.id} checked={!!inPlan(t.id)} label={t.title} color={cat.color} onChange={() => toggleLibTask(t)} />
              ))}
              {adhoc.map((t) => (
                <Check key={t.id} checked label={`${t.title} (custom)`} color={cat.color}
                  onChange={() => setDay(date, (d) => { d.plan = d.plan.filter((x) => x.id !== t.id); return d })} />
              ))}
            </div>
          </section>
        )
      })}

      <Card>
        <div className="mb-2 text-sm font-medium">Add a custom goal</div>
        <div className="flex gap-2">
          <input value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="e.g. Cold shower"
            onKeyDown={(e) => e.key === 'Enter' && addCustom()} />
          <select value={customSub} onChange={(e) => setCustomSub(e.target.value)} className="!w-40">
            {Object.entries(cat.subs).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="btn-ghost !px-3" onClick={addCustom} aria-label="Add goal"><Plus size={16} /></button>
        </div>
      </Card>
    </Page>
  )
}
