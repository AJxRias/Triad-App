import { useState } from 'react'
import { Plus, Archive, ArrowUpRight } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { Page, Card, Empty } from '../components/ui'
import PlanSlice from '../components/PlanSlice'

const color = CATS.lifestyle.color
const CAT_OPTS = [['physical', 'Physical'], ['mental', 'Mental'], ['lifestyle', 'Lifestyle'], ['', 'Uncategorized']]

export default function NewPaths() {
  const { newPaths, setLib } = useStore()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', category: '', reason: '', firstStep: '', deadline: '' })
  const [showArchived, setShowArchived] = useState(false)

  const active = newPaths.filter((p) => p.status === 'active')
  const archived = newPaths.filter((p) => p.status !== 'active')

  const convert = (p) => {
    // Becomes a recurring task in the planner library under its category.
    const cat = p.category || 'lifestyle'
    const sub = Object.keys(CATS[cat].subs).slice(-1)[0] // last sub = the flexible one per category
    setLib('taskLibrary', (l) => [...l, { id: uid(), category: cat, sub, title: p.title, archived: false }])
    setLib('newPaths', (l) => l.map((x) => (x.id === p.id ? { ...x, status: 'converted' } : x)))
  }

  return (
    <Page title="New Paths" back="/lifestyle" accent={color} subtitle="Capture ideas before they evaporate."
      action={<button className="btn-ghost !px-3" onClick={() => setOpen(!open)} aria-label="Add path"><Plus size={16} /></button>}>
      <PlanSlice category="lifestyle" sub="paths" color={color} />

      {open && (
        <Card className="mb-4 space-y-2">
          <input placeholder="Idea (e.g. Start a tech YouTube channel)" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CAT_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
            <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          </div>
          <input placeholder="Why do I want this?" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
          <input placeholder="First action step" value={form.firstStep} onChange={(e) => setForm({ ...form, firstStep: e.target.value })} />
          <button className="btn w-full bg-lifestyle font-semibold text-bg" onClick={() => {
            if (!form.title.trim()) return
            setLib('newPaths', (l) => [...l, { id: uid(), status: 'active', ...form }])
            setForm({ title: '', category: '', reason: '', firstStep: '', deadline: '' }); setOpen(false)
          }}>Save path</button>
        </Card>
      )}

      <div className="space-y-2">
        {active.map((p) => (
          <Card key={p.id} className="!p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-sm font-medium">{p.title}</div>
                <div className="mt-0.5 text-xs text-mute">
                  {(CAT_OPTS.find(([v]) => v === p.category)?.[1]) || 'Uncategorized'}
                  {p.deadline && ` · due ${p.deadline}`}
                </div>
                {p.reason && <div className="mt-1 text-xs text-mute">Why: {p.reason}</div>}
                {p.firstStep && <div className="mt-0.5 text-xs" style={{ color }}>→ {p.firstStep}</div>}
              </div>
            </div>
            <div className="mt-2 flex gap-2">
              <button className="chip border border-line text-mute hover:border-lifestyle hover:text-lifestyle" onClick={() => convert(p)}>
                <ArrowUpRight size={12} /> Convert to habit
              </button>
              <button className="chip border border-line text-mute hover:text-ink"
                onClick={() => setLib('newPaths', (l) => l.map((x) => x.id === p.id ? { ...x, status: 'archived' } : x))}>
                <Archive size={12} /> Archive
              </button>
            </div>
          </Card>
        ))}
        {!active.length && <Empty>No active paths. Capture a new idea — business, skill, book, sport, anything.</Empty>}
      </div>

      {archived.length > 0 && (
        <div className="mt-4">
          <button className="text-xs text-mute underline" onClick={() => setShowArchived(!showArchived)}>
            {showArchived ? 'Hide' : 'Show'} archived & converted ({archived.length})
          </button>
          {showArchived && (
            <div className="mt-2 space-y-1 text-sm text-mute">
              {archived.map((p) => <div key={p.id} className="rounded-lg bg-raised px-3 py-1.5">{p.title} — {p.status}</div>)}
            </div>
          )}
        </div>
      )}
    </Page>
  )
}
