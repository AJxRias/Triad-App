import { useState } from 'react'
import { Plus, Download, RotateCcw, Archive } from 'lucide-react'
import { useStore, uid } from '../store/useStore'
import { CATS } from '../store/seed'
import { Page, Card } from '../components/ui'

export default function Settings() {
  const state = useStore()
  const { settings, setSettings, taskLibrary, setLib, resetAll } = state
  const [nt, setNt] = useState({ title: '', category: 'physical', sub: 'nutrition' })

  const exportJSON = () => {
    const { day, setDay, setLib: a, setSettings: b, setPR, setWeeklyNote, resetAll: c, importAll, ...data } = state
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const el = document.createElement('a')
    el.href = url
    el.download = `triad-backup-${new Date().toISOString().slice(0, 10)}.json`
    el.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Page title="Settings">
      <Card className="mb-4 space-y-3">
        <label className="block text-xs text-mute">Your name
          <input className="mt-1" placeholder="Optional" value={settings.name}
            onChange={(e) => setSettings((s) => { s.name = e.target.value; return s })} />
        </label>
        <label className="block text-xs text-mute">Streak threshold — % of the 300 daily score needed to keep a streak
          <div className="mt-1 flex items-center gap-3">
            <input type="range" min="10" max="100" step="5" className="!p-0" value={settings.streakThreshold}
              onChange={(e) => setSettings((s) => { s.streakThreshold = Number(e.target.value); return s })} />
            <span className="num w-12 text-right">{settings.streakThreshold}%</span>
          </div>
        </label>
        <label className="block text-xs text-mute">Daily water target (L)
          <input type="number" step="0.5" className="mt-1 !w-28" value={settings.nutrition.waterLiters}
            onChange={(e) => setSettings((s) => { s.nutrition.waterLiters = Number(e.target.value); return s })} />
        </label>
      </Card>

      <Card className="mb-4">
        <div className="mb-2 text-sm font-medium">Goal library</div>
        <p className="mb-3 text-xs text-mute">These appear in the Daily Planner. Archive what you don't use; add your own.</p>
        <div className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
          {taskLibrary.map((t) => (
            <div key={t.id} className={`flex items-center gap-2 rounded-lg border border-line bg-raised px-3 py-1.5 text-sm ${t.archived ? 'opacity-40' : ''}`}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: CATS[t.category].color }} />
              <span className="flex-1">{t.title}</span>
              <span className="text-[10px] text-mute">{CATS[t.category].subs[t.sub]}</span>
              <button className="text-mute hover:text-ink" title={t.archived ? 'Restore' : 'Archive'}
                onClick={() => setLib('taskLibrary', (l) => l.map((x) => x.id === t.id ? { ...x, archived: !x.archived } : x))}>
                {t.archived ? <RotateCcw size={14} /> : <Archive size={14} />}
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-[2fr_1fr_1fr_auto] gap-2">
          <input placeholder="New goal" value={nt.title} onChange={(e) => setNt({ ...nt, title: e.target.value })} />
          <select value={nt.category} onChange={(e) => {
            const category = e.target.value
            setNt({ ...nt, category, sub: Object.keys(CATS[category].subs)[0] })
          }}>
            {Object.entries(CATS).map(([k, c]) => <option key={k} value={k}>{c.label}</option>)}
          </select>
          <select value={nt.sub} onChange={(e) => setNt({ ...nt, sub: e.target.value })}>
            {Object.entries(CATS[nt.category].subs).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="btn-ghost !px-3" aria-label="Add goal" onClick={() => {
            if (!nt.title.trim()) return
            setLib('taskLibrary', (l) => [...l, { id: uid(), archived: false, ...nt }])
            setNt({ ...nt, title: '' })
          }}><Plus size={16} /></button>
        </div>
      </Card>

      <Card className="space-y-2">
        <div className="text-sm font-medium">Data</div>
        <p className="text-xs text-mute">Everything lives in this browser's local storage. Export regularly if the data matters to you.</p>
        <div className="flex gap-2">
          <button className="btn-ghost flex-1" onClick={exportJSON}><Download size={15} /> Export JSON</button>
          <button className="btn-ghost flex-1 !text-red-400 hover:!border-red-400"
            onClick={() => { if (confirm('Erase all Triad data? This cannot be undone.')) resetAll() }}>
            Reset all data
          </button>
        </div>
      </Card>

      <p className="mt-6 text-center text-[11px] text-mute">Triad v0.1 — MVP · local-only</p>
    </Page>
  )
}
