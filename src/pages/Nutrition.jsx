import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { today } from '../lib/core'
import { Page, Card, Check, Counter, Empty } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.physical.color

export default function Nutrition() {
  const date = today()
  const settings = useStore((s) => s.settings)
  const setSettings = useStore((s) => s.setSettings)
  const supplements = useStore((s) => s.supplements)
  const setLib = useStore((s) => s.setLib)
  const day = useStore((s) => s.days[date])
  const setDay = useStore((s) => s.setDay)
  const n = day?.nutrition || { water: 0, weight: '', meals: [], supplementsTaken: [], checks: {} }
  const [meal, setMeal] = useState('')
  const [edit, setEdit] = useState(false)
  const [sup, setSup] = useState({ name: '', dosage: '', timing: '' })

  const patch = (fn) => setDay(date, (d) => { fn(d.nutrition); return d })
  const t = settings.nutrition

  return (
    <Page title="Nutrition" back="/physical" accent={color} subtitle="Tracks what you choose — not medical advice.">
      <PlanSlice category="physical" sub="nutrition" color={color} />

      <Card className="mb-4">
        <div className="mb-3 text-sm font-medium">Targets</div>
        <div className="grid grid-cols-3 gap-2">
          <label className="text-xs text-mute">Goal
            <select value={t.goalType} onChange={(e) => setSettings((s) => { s.nutrition.goalType = e.target.value; return s })} className="mt-1">
              <option value="deficit">Deficit</option>
              <option value="maintenance">Maintenance</option>
              <option value="surplus">Surplus</option>
            </select>
          </label>
          <label className="text-xs text-mute">Calories
            <input type="number" className="mt-1" value={t.calories}
              onChange={(e) => setSettings((s) => { s.nutrition.calories = Number(e.target.value); return s })} />
          </label>
          <label className="text-xs text-mute">Protein (g)
            <input type="number" className="mt-1" value={t.protein}
              onChange={(e) => setSettings((s) => { s.nutrition.protein = Number(e.target.value); return s })} />
          </label>
        </div>
      </Card>

      <Card className="mb-4">
        <div className="mb-2 flex items-center justify-between text-sm font-medium">
          <span>Water</span><span className="text-xs text-mute">target {t.waterLiters} L</span>
        </div>
        <Counter value={n.water} step={0.25} suffix=" L" target={`${t.waterLiters} L`}
          onChange={(v) => patch((x) => { x.water = v })} />
      </Card>

      <Card className="mb-4 flex items-center justify-between gap-3">
        <span className="text-sm font-medium">Body weight</span>
        <div className="flex items-center gap-2">
          <input type="number" className="!w-24 text-right" placeholder="—" value={n.weight}
            onChange={(e) => patch((x) => { x.weight = e.target.value })} />
          <span className="text-sm text-mute">kg</span>
        </div>
      </Card>

      <Card className="mb-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium">Supplements</span>
          <button className="text-xs text-mute underline" onClick={() => setEdit(!edit)}>{edit ? 'Done' : 'Edit list'}</button>
        </div>
        <div className="space-y-2">
          {supplements.map((s) =>
            edit ? (
              <div key={s.id} className="flex items-center gap-2 rounded-xl border border-line bg-raised px-3 py-2 text-sm">
                <span className="flex-1">{s.name} <span className="text-xs text-mute">{s.dosage} · {s.timing}</span></span>
                <button onClick={() => setLib('supplements', (l) => l.filter((x) => x.id !== s.id))} className="text-mute hover:text-red-400" aria-label={`Remove ${s.name}`}><Trash2 size={15} /></button>
              </div>
            ) : (
              <Check key={s.id} color={color} checked={n.supplementsTaken.includes(s.id)} label={s.name} sub={`${s.dosage} · ${s.timing}`}
                onChange={() => patch((x) => {
                  x.supplementsTaken = x.supplementsTaken.includes(s.id)
                    ? x.supplementsTaken.filter((i) => i !== s.id) : [...x.supplementsTaken, s.id]
                })} />
            )
          )}
          {!supplements.length && <Empty>No supplements yet — add what you take below.</Empty>}
        </div>
        {edit && (
          <div className="mt-3 grid grid-cols-[2fr_1fr_1fr_auto] gap-2">
            <input placeholder="Name" value={sup.name} onChange={(e) => setSup({ ...sup, name: e.target.value })} />
            <input placeholder="Dose" value={sup.dosage} onChange={(e) => setSup({ ...sup, dosage: e.target.value })} />
            <input placeholder="Timing" value={sup.timing} onChange={(e) => setSup({ ...sup, timing: e.target.value })} />
            <button className="btn-ghost !px-3" aria-label="Add supplement" onClick={() => {
              if (!sup.name.trim()) return
              setLib('supplements', (l) => [...l, { id: uid(), notes: '', ...sup }])
              setSup({ name: '', dosage: '', timing: '' })
            }}><Plus size={16} /></button>
          </div>
        )}
      </Card>

      <Card>
        <div className="mb-2 text-sm font-medium">Meals & notes</div>
        <div className="mb-2 space-y-1 text-sm text-mute">
          {n.meals.map((m, i) => <div key={i} className="rounded-lg bg-raised px-3 py-1.5">{m}</div>)}
        </div>
        <div className="flex gap-2">
          <input placeholder="e.g. Lunch — rice, chicken, salad" value={meal}
            onChange={(e) => setMeal(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && meal.trim()) { patch((x) => x.meals.push(meal.trim())); setMeal('') } }} />
          <button className="btn-ghost !px-3" aria-label="Add meal" onClick={() => { if (meal.trim()) { patch((x) => x.meals.push(meal.trim())); setMeal('') } }}><Plus size={16} /></button>
        </div>
      </Card>
    </Page>
  )
}
