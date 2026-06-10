import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { today, lastNDays, fmtShort } from '../lib/core'
import { Page, Card, Check } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.physical.color

export default function HeightPosture() {
  const date = today()
  const { days, hpActivities, setDay, setLib } = useStore()
  const hp = days[date]?.hp || { selected: [], sleepHours: '', morningHeight: '', eveningHeight: '', notes: '' }
  const patch = (fn) => setDay(date, (d) => { fn(d.hp); return d })
  const picked = (aid) => hp.selected.find((s) => s.activityId === aid)
  const need = Math.max(0, 3 - hp.selected.length)

  const toggle = (a) =>
    patch((x) => {
      x.selected = picked(a.id)
        ? x.selected.filter((s) => s.activityId !== a.id)
        : [...x.selected, { id: uid(), activityId: a.id, value: '', done: false }]
    })

  return (
    <Page title="Height & Posture" back="/physical" accent={color}
      subtitle="Posture, mobility, sleep and athletic habits — no growth guarantees, just consistency.">
      <PlanSlice category="physical" sub="hp" color={color} />

      {need > 0 && (
        <Card className="mb-4 border-physical/40 text-sm">
          Select <span className="font-semibold text-physical">{need} more</span> {need === 1 ? 'activity' : 'activities'} — the daily minimum is 3. Below 3, your Physical score caps at 70%.
        </Card>
      )}

      <Card className="mb-4">
        <div className="mb-2 text-sm font-medium">Today's activities <span className="text-xs font-normal text-mute">({hp.selected.length}/3 min)</span></div>
        <div className="flex flex-wrap gap-2">
          {hpActivities.map((a) => (
            <button key={a.id} onClick={() => toggle(a)}
              className="chip border transition-colors"
              style={picked(a.id) ? { borderColor: color, color, background: color + '15' } : { borderColor: '#232B3A', color: '#8B96A8' }}>
              {a.name}
            </button>
          ))}
          <button className="chip border border-line text-mute hover:text-ink"
            onClick={() => {
              const name = prompt('Custom activity name:')
              if (name) setLib('hpActivities', (l) => [...l, { id: uid(), name, metric: 'min' }])
            }}>+ Custom</button>
        </div>
      </Card>

      {hp.selected.length > 0 && (
        <div className="mb-4 space-y-2">
          {hp.selected.map((s) => {
            const a = hpActivities.find((x) => x.id === s.activityId)
            if (!a) return null
            return (
              <div key={s.id} className="flex items-center gap-2">
                <div className="flex-1">
                  <Check checked={s.done} label={a.name} color={color}
                    onChange={() => patch((x) => { x.selected = x.selected.map((z) => z.id === s.id ? { ...z, done: !z.done } : z) })} />
                </div>
                {a.metric !== 'check' && (
                  <input type="number" inputMode="numeric" className="!w-24 text-center" placeholder={a.metric}
                    value={s.value}
                    onChange={(e) => patch((x) => { x.selected = x.selected.map((z) => z.id === s.id ? { ...z, value: e.target.value } : z) })} />
                )}
              </div>
            )
          })}
        </div>
      )}

      <Card className="mb-4 grid grid-cols-3 gap-2">
        {[['Sleep (h)', 'sleepHours'], ['AM height (cm)', 'morningHeight'], ['PM height (cm)', 'eveningHeight']].map(([l, k]) => (
          <label key={k} className="text-xs text-mute">{l}
            <input type="number" inputMode="decimal" className="mt-1" placeholder="—" value={hp[k]}
              onChange={(e) => patch((x) => { x[k] = e.target.value })} />
          </label>
        ))}
      </Card>

      <Card className="mb-4">
        <div className="mb-1 text-sm font-medium">Posture notes</div>
        <textarea rows={2} placeholder="Slouching at desk after 2pm…" value={hp.notes}
          onChange={(e) => patch((x) => { x.notes = e.target.value })} />
      </Card>

      <Card>
        <div className="mb-2 text-sm font-medium">This week</div>
        <div className="grid grid-cols-7 gap-1.5">
          {lastNDays(7).map((k) => {
            const sel = days[k]?.hp?.selected || []
            const done = sel.filter((s) => s.done).length
            const ok = sel.length >= 3
            return (
              <div key={k} className="flex flex-col items-center gap-1">
                <div className="grid h-9 w-full place-items-center rounded-lg border text-xs num font-semibold"
                  style={ok ? { borderColor: color, color } : { borderColor: '#232B3A', color: '#8B96A8' }}>
                  {done}/{sel.length || 0}
                </div>
                <span className="text-[10px] text-mute">{fmtShort(k)}</span>
              </div>
            )
          })}
        </div>
        <p className="mt-2 text-[11px] text-mute">Cyan days hit the 3-activity minimum.</p>
      </Card>
    </Page>
  )
}
