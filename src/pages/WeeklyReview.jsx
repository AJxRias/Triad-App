import { useStore } from '../store/useStore'
import { CATS } from '../store/seed'
import { weekStats, weekKey, fmtShort, dayScore } from '../lib/core'
import { Page, Card, Bar } from '../components/ui'

export default function WeeklyReview() {
  const days = useStore((s) => s.days)
  const weeklyNotes = useStore((s) => s.weeklyNotes)
  const setWeeklyNote = useStore((s) => s.setWeeklyNote)
  const wk = weekStats(days)
  const wkey = weekKey()

  const ranked = Object.entries(wk.catAvg).sort((a, b) => b[1] - a[1])
  const [bestCat] = ranked[0]
  const [worstCat] = ranked[ranked.length - 1]

  return (
    <Page title="Weekly Review" subtitle="Last 7 days">
      <Card className="mb-4">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="text-sm font-medium">Daily scores</span>
          <span className="text-xs text-mute">avg <span className="num text-ink">{wk.avg}</span> / 300</span>
        </div>
        <div className="flex h-24 items-end gap-1.5">
          {wk.range.map((k) => {
            const s = dayScore(days[k])
            return (
              <div key={k} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex w-full flex-1 items-end overflow-hidden rounded-md bg-raised">
                  <div className="w-full rounded-md bg-gradient-to-t from-physical via-mental to-lifestyle opacity-90 transition-all"
                    style={{ height: `${(s.total / 300) * 100}%` }} />
                </div>
                <span className="text-[10px] text-mute">{fmtShort(k)}</span>
              </div>
            )
          })}
        </div>
      </Card>

      <div className="mb-4 grid grid-cols-2 gap-2">
        <Card className="!p-3">
          <div className="text-[11px] uppercase tracking-wider text-mute">Best category</div>
          <div className="mt-1 font-medium" style={{ color: CATS[bestCat].color }}>{CATS[bestCat].label} · {wk.catAvg[bestCat]}%</div>
        </Card>
        <Card className="!p-3">
          <div className="text-[11px] uppercase tracking-wider text-mute">Needs attention</div>
          <div className="mt-1 font-medium" style={{ color: CATS[worstCat].color }}>{CATS[worstCat].label} · {wk.catAvg[worstCat]}%</div>
        </Card>
      </div>

      <Card className="mb-4 space-y-3">
        {Object.entries(CATS).map(([k, c]) => (
          <div key={k}>
            <div className="mb-1 flex justify-between text-xs"><span>{c.label}</span><span className="num">{wk.catAvg[k]}%</span></div>
            <Bar pct={wk.catAvg[k]} color={c.color} />
          </div>
        ))}
      </Card>

      <div className="mb-4 grid grid-cols-3 gap-2 text-center">
        {[
          ['Tasks done', wk.done], ['Missed', wk.missed], ['Workouts', wk.workouts],
          ['Study hrs', (wk.studyMinutes / 60).toFixed(1)], ['Contacts', wk.contacts], ['Best day', wk.best?.s.total ?? 0],
        ].map(([l, v]) => (
          <Card key={l} className="!p-3">
            <div className="num text-lg font-semibold">{v}</div>
            <div className="text-[10px] text-mute">{l}</div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="mb-2 text-sm font-medium">Notes for next week</div>
        <textarea rows={3} placeholder="What will I do differently?" value={weeklyNotes[wkey] || ''}
          onChange={(e) => setWeeklyNote(wkey, e.target.value)} />
      </Card>
    </Page>
  )
}
