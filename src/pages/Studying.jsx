import { useState } from 'react'
import { Plus, Trash2, RotateCcw } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { today, lastNDays } from '../lib/core'
import { Page, Card, Empty } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.mental.color

export default function Studying() {
  const date = today()
  const { days, studyTopics, studyAreas, setDay, setLib } = useStore()
  const sessions = days[date]?.study?.sessions || []
  const [form, setForm] = useState({ topicId: studyTopics[0]?.id || '', minutes: '', notes: '' })
  const [nt, setNt] = useState({ name: '', area: 'DSA', difficulty: 'Medium' })
  const [addingTopic, setAddingTopic] = useState(false)

  const todayMin = sessions.reduce((a, s) => a + (Number(s.minutes) || 0), 0)
  const weekMin = lastNDays(7).reduce(
    (a, k) => a + (days[k]?.study?.sessions || []).reduce((x, s) => x + (Number(s.minutes) || 0), 0), 0)

  const logSession = () => {
    if (!form.topicId || !form.minutes) return
    setDay(date, (d) => { d.study.sessions.push({ id: uid(), ...form }); return d })
    setForm({ ...form, minutes: '', notes: '' })
  }

  return (
    <Page title="Studying" back="/mental" accent={color} subtitle="Long-term goal: strong software engineer.">
      <PlanSlice category="mental" sub="study" color={color} />

      <div className="mb-4 grid grid-cols-2 gap-2 text-center">
        <Card className="!p-3"><div className="num text-xl font-semibold">{todayMin}<span className="text-sm text-mute"> min</span></div><div className="text-[11px] text-mute">Today</div></Card>
        <Card className="!p-3"><div className="num text-xl font-semibold">{(weekMin / 60).toFixed(1)}<span className="text-sm text-mute"> h</span></div><div className="text-[11px] text-mute">This week</div></Card>
      </div>

      <Card className="mb-4">
        <div className="mb-2 text-sm font-medium">Log a session</div>
        <div className="grid grid-cols-[2fr_1fr_auto] gap-2">
          <select value={form.topicId} onChange={(e) => setForm({ ...form, topicId: e.target.value })}>
            {studyTopics.map((t) => <option key={t.id} value={t.id}>{t.area} — {t.name}</option>)}
          </select>
          <input type="number" inputMode="numeric" placeholder="min" value={form.minutes}
            onChange={(e) => setForm({ ...form, minutes: e.target.value })} />
          <button className="btn-ghost !px-3" onClick={logSession} aria-label="Log session"><Plus size={16} /></button>
        </div>
        <input className="mt-2" placeholder="Notes (e.g. solved 3 problems, two-pointer pattern)" value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        {sessions.length > 0 && (
          <div className="mt-3 space-y-1 text-sm text-mute">
            {sessions.map((s) => {
              const t = studyTopics.find((x) => x.id === s.topicId)
              return <div key={s.id} className="rounded-lg bg-raised px-3 py-1.5">{t?.name || '?'} · {s.minutes} min{s.notes ? ` — ${s.notes}` : ''}</div>
            })}
          </div>
        )}
      </Card>

      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-xs font-medium uppercase tracking-wider text-mute">Topics</h2>
        <button className="text-xs text-mute underline" onClick={() => setAddingTopic(!addingTopic)}>{addingTopic ? 'Close' : '+ Topic'}</button>
      </div>

      {addingTopic && (
        <Card className="mb-3 grid grid-cols-[2fr_1fr_1fr_auto] gap-2">
          <input placeholder="Topic name" value={nt.name} onChange={(e) => setNt({ ...nt, name: e.target.value })} />
          <select value={nt.area} onChange={(e) => setNt({ ...nt, area: e.target.value })}>
            {studyAreas.map((a) => <option key={a}>{a}</option>)}
          </select>
          <select value={nt.difficulty} onChange={(e) => setNt({ ...nt, difficulty: e.target.value })}>
            {['Easy', 'Medium', 'Hard'].map((d) => <option key={d}>{d}</option>)}
          </select>
          <button className="btn-ghost !px-3" aria-label="Add topic" onClick={() => {
            if (!nt.name.trim()) return
            setLib('studyTopics', (l) => [...l, { id: uid(), progress: 0, revision: false, resources: '', notes: '', ...nt }])
            setNt({ ...nt, name: '' }); setAddingTopic(false)
          }}><Plus size={16} /></button>
        </Card>
      )}

      <div className="space-y-2">
        {studyTopics.map((t) => (
          <Card key={t.id} className="!p-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium">{t.name}</span>
                <span className="ml-2 text-xs text-mute">{t.area} · {t.difficulty}</span>
                {t.revision && <span className="chip ml-2 bg-mental/15 text-mental">revise</span>}
              </div>
              <div className="flex items-center gap-2">
                <button title="Toggle revision flag" onClick={() => setLib('studyTopics', (l) => l.map((x) => x.id === t.id ? { ...x, revision: !x.revision } : x))}
                  className={`${t.revision ? 'text-mental' : 'text-mute'} hover:text-mental`}><RotateCcw size={15} /></button>
                <button onClick={() => setLib('studyTopics', (l) => l.filter((x) => x.id !== t.id))} className="text-mute hover:text-red-400" aria-label="Delete topic"><Trash2 size={15} /></button>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <input type="range" min="0" max="100" value={t.progress} className="!p-0 accent-[#A78BFA]"
                onChange={(e) => setLib('studyTopics', (l) => l.map((x) => x.id === t.id ? { ...x, progress: Number(e.target.value) } : x))} />
              <span className="num w-10 text-right text-sm">{t.progress}%</span>
            </div>
            <input className="mt-2 !py-1.5 text-xs" placeholder="Resources / links" value={t.resources}
              onChange={(e) => setLib('studyTopics', (l) => l.map((x) => x.id === t.id ? { ...x, resources: e.target.value } : x))} />
          </Card>
        ))}
        {!studyTopics.length && <Empty>Add your first study topic to start tracking progress.</Empty>}
      </div>
    </Page>
  )
}
