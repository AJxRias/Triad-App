import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { today, lastNDays } from '../lib/core'
import { Page, Card, Empty } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.mental.color
const LEVELS = ['Beginner', 'Intermediate', 'Advanced']

export default function Hobbies() {
  const date = today()
  const { days, hobbies, setDay, setLib } = useStore()
  const [form, setForm] = useState({ name: '', goal: '', cadence: 'daily', level: 'Beginner' })
  const [open, setOpen] = useState(false)

  const weekMins = (hid) =>
    lastNDays(7).reduce((a, k) => a + (days[k]?.hobbies || []).filter((h) => h.hobbyId === hid)
      .reduce((x, h) => x + (Number(h.minutes) || 0), 0), 0)
  const todayMins = (hid) =>
    (days[date]?.hobbies || []).filter((h) => h.hobbyId === hid).reduce((a, h) => a + (Number(h.minutes) || 0), 0)

  const log = (hid) => {
    const m = prompt('Minutes spent:')
    if (!m || isNaN(Number(m))) return
    setDay(date, (d) => { d.hobbies.push({ id: uid(), hobbyId: hid, minutes: Number(m), notes: '' }); return d })
  }

  return (
    <Page title="Hobbies" back="/mental" accent={color} subtitle="Life outside work and study."
      action={<button className="btn-ghost !px-3" onClick={() => setOpen(!open)} aria-label="Add hobby"><Plus size={16} /></button>}>
      <PlanSlice category="mental" sub="hobbies" color={color} />

      {open && (
        <Card className="mb-4">
          <div className="grid grid-cols-2 gap-2">
            <input placeholder="Hobby (e.g. Guitar, Boxing)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Goal (e.g. 20 min daily)" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} />
            <select value={form.cadence} onChange={(e) => setForm({ ...form, cadence: e.target.value })}>
              <option value="daily">Daily</option><option value="weekly">Weekly</option>
            </select>
            <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
              {LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <button className="btn-ghost mt-2 w-full" onClick={() => {
            if (!form.name.trim()) return
            setLib('hobbies', (l) => [...l, { id: uid(), notes: '', ...form }])
            setForm({ ...form, name: '', goal: '' }); setOpen(false)
          }}>Add hobby</button>
        </Card>
      )}

      <div className="space-y-2">
        {hobbies.map((h) => (
          <Card key={h.id} className="!p-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium">{h.name}</span>
                <span className="ml-2 text-xs text-mute">{h.level} · {h.goal || h.cadence}</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="chip border border-line text-mute hover:border-mental hover:text-mental" onClick={() => log(h.id)}>+ Log time</button>
                <button onClick={() => setLib('hobbies', (l) => l.filter((x) => x.id !== h.id))} className="text-mute hover:text-red-400" aria-label={`Delete ${h.name}`}><Trash2 size={15} /></button>
              </div>
            </div>
            <div className="mt-1.5 text-xs text-mute">
              Today <span className="num text-ink">{todayMins(h.id)}m</span> · This week <span className="num text-ink">{weekMins(h.id)}m</span>
            </div>
          </Card>
        ))}
        {!hobbies.length && <Empty>Add a hobby — instrument, reading, boxing, content, anything.</Empty>}
      </div>
    </Page>
  )
}
