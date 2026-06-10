import { useState } from 'react'
import { Plus, Trash2, PhoneCall } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { today } from '../lib/core'
import { Page, Card, Empty } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.lifestyle.color
const REL = ['Friend', 'Family', 'Mentor', 'Colleague', 'Other']
const ACTIONS = ['Message', 'Call', 'Meet-up', 'Helped']

const daysSince = (d) => (d ? Math.floor((Date.now() - new Date(d + 'T12:00:00')) / 86400000) : null)

export default function Social() {
  const date = today()
  const { days, people, setDay, setLib } = useStore()
  const todayLog = days[date]?.social || []
  const [form, setForm] = useState({ name: '', relationship: 'Friend' })
  const [open, setOpen] = useState(false)

  // Suggestion: the person you've gone longest without contacting (never-contacted first).
  const suggestion = [...people].sort((a, b) => {
    if (!a.lastContacted) return -1
    if (!b.lastContacted) return 1
    return a.lastContacted.localeCompare(b.lastContacted)
  })[0]

  const logContact = (p, action) => {
    const notes = prompt(`Note about your ${action.toLowerCase()} with ${p.name} (optional):`) || ''
    setDay(date, (d) => { d.social.push({ id: uid(), personId: p.id, name: p.name, action, notes }); return d })
    setLib('people', (l) => l.map((x) => (x.id === p.id ? { ...x, lastContacted: date, notes } : x)))
  }

  return (
    <Page title="Social Life" back="/lifestyle" accent={color} subtitle="Keep people, don’t lose them to time."
      action={<button className="btn-ghost !px-3" onClick={() => setOpen(!open)} aria-label="Add person"><Plus size={16} /></button>}>
      <PlanSlice category="lifestyle" sub="social" color={color} />

      {suggestion && (
        <Card className="mb-4 border-lifestyle/40">
          <div className="text-xs font-medium uppercase tracking-wider text-lifestyle">Reach out today</div>
          <div className="mt-1 flex items-center justify-between">
            <div>
              <div className="font-medium">{suggestion.name}</div>
              <div className="text-xs text-mute">
                {suggestion.relationship} · {suggestion.lastContacted ? `last contact ${daysSince(suggestion.lastContacted)}d ago` : 'never contacted'}
              </div>
            </div>
            <button className="btn bg-lifestyle font-semibold text-bg" onClick={() => logContact(suggestion, 'Message')}>
              <PhoneCall size={15} /> Done
            </button>
          </div>
        </Card>
      )}

      {open && (
        <Card className="mb-4 flex gap-2">
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select className="!w-36" value={form.relationship} onChange={(e) => setForm({ ...form, relationship: e.target.value })}>
            {REL.map((r) => <option key={r}>{r}</option>)}
          </select>
          <button className="btn-ghost !px-3" aria-label="Save person" onClick={() => {
            if (!form.name.trim()) return
            setLib('people', (l) => [...l, { id: uid(), lastContacted: null, notes: '', ...form }])
            setForm({ name: '', relationship: 'Friend' }); setOpen(false)
          }}><Plus size={16} /></button>
        </Card>
      )}

      <div className="space-y-2">
        {people.map((p) => (
          <Card key={p.id} className="!p-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium">{p.name}</span>
                <span className="ml-2 text-xs text-mute">{p.relationship}</span>
              </div>
              <button onClick={() => setLib('people', (l) => l.filter((x) => x.id !== p.id))} className="text-mute hover:text-red-400" aria-label={`Remove ${p.name}`}><Trash2 size={15} /></button>
            </div>
            <div className="mt-1 text-xs text-mute">
              {p.lastContacted ? `Last contact ${daysSince(p.lastContacted)}d ago` : 'Never contacted'}
              {p.notes && ` — “${p.notes}”`}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {ACTIONS.map((a) => (
                <button key={a} className="chip border border-line text-mute hover:border-lifestyle hover:text-lifestyle"
                  onClick={() => logContact(p, a)}>{a}</button>
              ))}
            </div>
          </Card>
        ))}
        {!people.length && <Empty>Add friends, family and mentors to start tracking contact.</Empty>}
      </div>

      {todayLog.length > 0 && (
        <Card className="mt-4">
          <div className="mb-1 text-sm font-medium">Today's contacts</div>
          {todayLog.map((c) => (
            <div key={c.id} className="text-sm text-mute">✓ {c.action} — {c.name}{c.notes ? ` (${c.notes})` : ''}</div>
          ))}
        </Card>
      )}
    </Page>
  )
}
