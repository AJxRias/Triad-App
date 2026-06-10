import { useEffect, useRef, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import { useStore } from '../store/useStore'
import { CATS } from '../store/seed'
import { today } from '../lib/core'
import { Page, Card } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.mental.color
const MOODS = ['😞', '😕', '😐', '🙂', '😄']

export default function MentalPeace() {
  const date = today()
  const day = useStore((s) => s.days[date])
  const setDay = useStore((s) => s.setDay)
  const p = day?.peace || { meditation: 0, mood: 0, journal: '', gratitude: ['', '', ''], reflection: { didWell: '', improve: '', grateful: '', focused: '' } }
  const patch = (fn) => setDay(date, (d) => { fn(d.peace); return d })

  // Meditation timer: counts seconds locally, banks whole minutes to the day record.
  const [running, setRunning] = useState(false)
  const [secs, setSecs] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    if (running) ref.current = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(ref.current)
  }, [running])
  const stop = () => {
    setRunning(false)
    const mins = Math.floor(secs / 60)
    if (mins > 0) patch((x) => { x.meditation += mins })
    setSecs(0)
  }
  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')

  const QUESTIONS = [
    ['didWell', 'What did I do well today?'],
    ['improve', 'What can I improve tomorrow?'],
    ['grateful', 'What am I grateful for?'],
    ['focused', 'Did I stay focused today?'],
  ]

  return (
    <Page title="Mental Peace" back="/mental" accent={color}>
      <PlanSlice category="mental" sub="peace" color={color} />

      <Card className="mb-4 text-center">
        <div className="text-sm font-medium">Meditation</div>
        <div className="num my-2 text-4xl font-semibold tracking-wider">{mm}:{ss}</div>
        <div className="flex justify-center gap-2">
          {!running
            ? <button className="btn bg-mental text-bg font-semibold" onClick={() => setRunning(true)}><Play size={16} /> Start</button>
            : <button className="btn-ghost" onClick={stop}><Pause size={16} /> Stop & save</button>}
        </div>
        <div className="mt-2 text-xs text-mute">Banked today: <span className="num text-ink">{p.meditation} min</span></div>
      </Card>

      <Card className="mb-4">
        <div className="mb-2 text-sm font-medium">Mood</div>
        <div className="flex justify-between">
          {MOODS.map((m, i) => (
            <button key={i} onClick={() => patch((x) => { x.mood = i + 1 })}
              className={`grid h-11 w-11 place-items-center rounded-xl border text-xl transition-colors ${p.mood === i + 1 ? 'border-mental bg-mental/15' : 'border-line bg-raised'}`}
              aria-label={`Mood ${i + 1} of 5`}>{m}</button>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <div className="mb-2 text-sm font-medium">Gratitude</div>
        <div className="space-y-2">
          {p.gratitude.map((g, i) => (
            <input key={i} placeholder={`Grateful for #${i + 1}…`} value={g}
              onChange={(e) => patch((x) => { x.gratitude[i] = e.target.value })} />
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <div className="mb-2 text-sm font-medium">Journal</div>
        <textarea rows={4} placeholder="Free space — thoughts, manifestation, anything." value={p.journal}
          onChange={(e) => patch((x) => { x.journal = e.target.value })} />
      </Card>

      <Card>
        <div className="mb-3 text-sm font-medium">Daily reflection</div>
        <div className="space-y-3">
          {QUESTIONS.map(([k, q]) => (
            <label key={k} className="block text-xs text-mute">{q}
              <textarea rows={2} className="mt-1" value={p.reflection[k]}
                onChange={(e) => patch((x) => { x.reflection[k] = e.target.value })} />
            </label>
          ))}
        </div>
      </Card>
    </Page>
  )
}
