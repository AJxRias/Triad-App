import { useState } from 'react'
import { Plus, Trash2, Trophy } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { today, addDays } from '../lib/core'
import { Page, Card, Empty } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.physical.color

// Last logged session for an exercise name, searching back up to 60 days.
function lastSession(days, name, before) {
  let k = addDays(before, -1)
  for (let i = 0; i < 60; i++) {
    const e = (days[k]?.workout?.entries || []).find((x) => x.name === name && x.sets.some((s) => s.w || s.r))
    if (e) return { date: k, sets: e.sets }
    k = addDays(k, -1)
  }
  return null
}

export default function Muscle() {
  const date = today()
  const { days, exercises, templates, cardioTypes, prs, setDay, setPR, setLib } = useStore()
  const day = days[date]
  const w = day?.workout || { entries: [], cardio: null }
  const [adding, setAdding] = useState(false)
  const [pick, setPick] = useState(exercises[0]?.id || '')

  const patch = (fn) => setDay(date, (d) => { fn(d.workout); return d })

  const loadTemplate = (t) =>
    patch((x) => {
      x.entries = t.items.map((it) => {
        const ex = exercises.find((e) => e.id === it.ex)
        return { id: uid(), name: ex?.name || '?', group: ex?.group || '', notes: '', done: false, sets: Array.from({ length: it.sets }, () => ({ w: '', r: '' })) }
      })
    })

  const addExercise = () => {
    const ex = exercises.find((e) => e.id === pick)
    if (!ex) return
    patch((x) => x.entries.push({ id: uid(), name: ex.name, group: ex.group, notes: '', done: false, sets: Array.from({ length: 3 }, () => ({ w: '', r: '' })) }))
    setAdding(false)
  }

  const updateSet = (eid, si, field, val) =>
    patch((x) => {
      const e = x.entries.find((z) => z.id === eid)
      e.sets[si][field] = val
      const best = prs[e.name]
      const wNum = Number(e.sets[si].w), rNum = Number(e.sets[si].r)
      if (wNum && rNum && (!best || wNum > best.w || (wNum === best.w && rNum > best.r)))
        setPR(e.name, { w: wNum, r: rNum, date })
    })

  const saveAsTemplate = () => {
    const name = prompt('Template name (e.g. Custom Day):')
    if (!name) return
    setLib('templates', (l) => [...l, {
      id: uid(), name,
      items: w.entries.map((e) => ({ ex: exercises.find((x) => x.name === e.name)?.id, sets: e.sets.length })).filter((i) => i.ex),
    }])
  }

  return (
    <Page title="Muscle Building" back="/physical" accent={color}>
      <PlanSlice category="physical" sub="muscle" color={color} />

      {!w.entries.length && (
        <Card className="mb-4">
          <div className="mb-2 text-sm font-medium">Start from a template</div>
          <div className="flex flex-wrap gap-2">
            {templates.map((t) => (
              <button key={t.id} className="btn-ghost" onClick={() => loadTemplate(t)}>{t.name}</button>
            ))}
          </div>
        </Card>
      )}

      <div className="space-y-3">
        {w.entries.map((e) => {
          const prev = lastSession(days, e.name, date)
          const pr = prs[e.name]
          const isPRToday = pr?.date === date
          return (
            <Card key={e.id}>
              <div className="mb-1 flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium">{e.name}</span>
                  <span className="ml-2 text-xs text-mute">{e.group}</span>
                  {isPRToday && <span className="chip ml-2 bg-physical/15 text-physical"><Trophy size={11} /> PR</span>}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => patch((x) => { x.entries = x.entries.map((z) => z.id === e.id ? { ...z, done: !z.done } : z) })}
                    className={`chip border ${e.done ? 'border-physical text-physical' : 'border-line text-mute'}`}>
                    {e.done ? 'Done' : 'Mark done'}
                  </button>
                  <button onClick={() => patch((x) => { x.entries = x.entries.filter((z) => z.id !== e.id) })} className="text-mute hover:text-red-400" aria-label="Remove exercise"><Trash2 size={15} /></button>
                </div>
              </div>
              <div className="mb-2 text-xs text-mute">
                {pr ? <>Best: <span className="num text-ink">{pr.w}kg × {pr.r}</span></> : 'No record yet'}
                {prev && <> · Last: {prev.sets.filter((s) => s.w).map((s) => `${s.w}×${s.r}`).join(', ')}</>}
              </div>
              <div className="space-y-1.5">
                {e.sets.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-10 text-xs text-mute">Set {i + 1}</span>
                    <input type="number" inputMode="decimal" placeholder="kg" value={s.w} className="!w-20 text-center"
                      onChange={(ev) => updateSet(e.id, i, 'w', ev.target.value)} />
                    <span className="text-mute">×</span>
                    <input type="number" inputMode="numeric" placeholder="reps" value={s.r} className="!w-20 text-center"
                      onChange={(ev) => updateSet(e.id, i, 'r', ev.target.value)} />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex gap-3 text-xs">
                <button className="text-mute underline" onClick={() => patch((x) => x.entries.find((z) => z.id === e.id).sets.push({ w: '', r: '' }))}>+ set</button>
              </div>
            </Card>
          )
        })}
        {!w.entries.length && <Empty>Pick a template above or add an exercise to start today's session.</Empty>}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {adding ? (
          <Card className="flex w-full items-center gap-2 !p-3">
            <select value={pick} onChange={(e) => setPick(e.target.value)}>
              {exercises.map((e) => <option key={e.id} value={e.id}>{e.group} — {e.name}</option>)}
            </select>
            <button className="btn-ghost" onClick={addExercise}>Add</button>
          </Card>
        ) : (
          <button className="btn-ghost" onClick={() => setAdding(true)}><Plus size={15} /> Exercise</button>
        )}
        {w.entries.length > 0 && <button className="btn-ghost" onClick={saveAsTemplate}>Save as template</button>}
      </div>

      <Card className="mt-4">
        <div className="mb-2 text-sm font-medium">Cardio <span className="text-xs font-normal text-mute">(optional)</span></div>
        {w.cardio ? (
          <div className="flex items-center gap-2">
            <span className="flex-1 text-sm">{w.cardio.type} — {w.cardio.minutes || 0} min</span>
            <input type="number" className="!w-20 text-center" value={w.cardio.minutes}
              onChange={(e) => patch((x) => { x.cardio.minutes = e.target.value })} placeholder="min" />
            <button className="text-mute hover:text-red-400" onClick={() => patch((x) => { x.cardio = null })} aria-label="Remove cardio"><Trash2 size={15} /></button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {cardioTypes.map((c) => (
              <button key={c} className="chip border border-line text-mute hover:border-physical hover:text-physical"
                onClick={() => patch((x) => { x.cardio = { type: c, minutes: '' } })}>{c}</button>
            ))}
            <button className="chip border border-line text-mute hover:text-ink"
              onClick={() => { const t = prompt('Cardio type:'); if (t) patch((x) => { x.cardio = { type: t, minutes: '' } }) }}>Custom…</button>
          </div>
        )}
      </Card>
    </Page>
  )
}
