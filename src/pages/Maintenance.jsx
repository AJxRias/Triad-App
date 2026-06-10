import { useState } from 'react'
import { Plus, Trash2, Sun, Moon } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { today, addDays } from '../lib/core'
import { Page, Card, Check, StreakChip } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.lifestyle.color
const SECTIONS = ['Skincare', 'Haircare', 'Bodycare', 'Oral care', 'Grooming', 'Hygiene', 'Room', 'Digital', 'Outfit', 'Custom']

// Streak of days where at least 70% of all routine items were checked.
function maintenanceStreak(days, routines) {
  const total = routines.morning.length + routines.night.length
  const ok = (d) => {
    if (!d || !total) return false
    const done = (d.maintenance?.morning?.length || 0) + (d.maintenance?.night?.length || 0)
    return done / total >= 0.7
  }
  let n = 0, k = today()
  if (ok(days[k])) n++
  k = addDays(k, -1)
  while (ok(days[k])) { n++; k = addDays(k, -1) }
  return n
}

function Routine({ kind, icon: Icon, items, checked, onToggle, editing, onRemove }) {
  return (
    <Card className="mb-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-medium">
        <Icon size={15} style={{ color }} /> {kind} routine
        <span className="ml-auto text-xs font-normal text-mute">{checked.length}/{items.length}</span>
      </div>
      <div className="space-y-2">
        {items.map((it) =>
          editing ? (
            <div key={it.id} className="flex items-center gap-2 rounded-xl border border-line bg-raised px-3 py-2 text-sm">
              <span className="flex-1">{it.label} <span className="text-xs text-mute">{it.section}</span></span>
              <button onClick={() => onRemove(it.id)} className="text-mute hover:text-red-400" aria-label="Remove item"><Trash2 size={15} /></button>
            </div>
          ) : (
            <Check key={it.id} checked={checked.includes(it.id)} label={it.label} sub={it.section} color={color}
              onChange={() => onToggle(it.id)} />
          )
        )}
      </div>
    </Card>
  )
}

export default function Maintenance() {
  const date = today()
  const { days, routines, setDay, setLib } = useStore()
  const m = days[date]?.maintenance || { morning: [], night: [] }
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ label: '', section: 'Skincare', when: 'morning' })

  const toggle = (when, id) =>
    setDay(date, (d) => {
      const arr = d.maintenance[when]
      d.maintenance[when] = arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]
      return d
    })
  const remove = (when, id) =>
    setLib('routines', (r) => { r[when] = r[when].filter((x) => x.id !== id); return r })

  return (
    <Page title="Self Maintenance" back="/lifestyle" accent={color}
      action={
        <div className="flex items-center gap-2">
          <StreakChip n={maintenanceStreak(days, routines)} color={color} />
          <button className="text-xs text-mute underline" onClick={() => setEditing(!editing)}>{editing ? 'Done' : 'Edit'}</button>
        </div>
      }>
      <PlanSlice category="lifestyle" sub="maintenance" color={color} />

      <Routine kind="Morning" icon={Sun} items={routines.morning} checked={m.morning} editing={editing}
        onToggle={(id) => toggle('morning', id)} onRemove={(id) => remove('morning', id)} />
      <Routine kind="Night" icon={Moon} items={routines.night} checked={m.night} editing={editing}
        onToggle={(id) => toggle('night', id)} onRemove={(id) => remove('night', id)} />

      {editing && (
        <Card>
          <div className="mb-2 text-sm font-medium">Add routine item</div>
          <div className="grid grid-cols-[2fr_1fr_1fr_auto] gap-2">
            <input placeholder="e.g. Beard trim" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
            <select value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })}>
              {SECTIONS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={form.when} onChange={(e) => setForm({ ...form, when: e.target.value })}>
              <option value="morning">Morning</option><option value="night">Night</option>
            </select>
            <button className="btn-ghost !px-3" aria-label="Add item" onClick={() => {
              if (!form.label.trim()) return
              setLib('routines', (r) => { r[form.when].push({ id: uid(), label: form.label.trim(), section: form.section }); return r })
              setForm({ ...form, label: '' })
            }}><Plus size={16} /></button>
          </div>
        </Card>
      )}
    </Page>
  )
}
