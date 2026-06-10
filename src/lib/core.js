// ---------- dates ----------
export const key = (d = new Date()) => {
  const z = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`
}
export const today = () => key(new Date())
export const addDays = (k, n) => {
  const d = new Date(k + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return key(d)
}
export const lastNDays = (n, end = today()) =>
  Array.from({ length: n }, (_, i) => addDays(end, -(n - 1 - i)))
export const fmtLong = (k = today()) =>
  new Date(k + 'T12:00:00').toLocaleDateString(undefined, {
    weekday: 'long', day: 'numeric', month: 'long',
  })
export const fmtShort = (k) =>
  new Date(k + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short' })
export const weekKey = (k = today()) => addDays(k, -((new Date(k + 'T12:00:00').getDay() + 6) % 7)) // Monday of that week

// ---------- scoring ----------
// Each category scores 0–100 from its planned tasks. Total is 0–300.
// Soft Height & Posture rule: fewer than 3 selected activities caps Physical at 70.
export function dayScore(day) {
  const out = {}
  for (const c of ['physical', 'mental', 'lifestyle']) {
    const tasks = (day?.plan || []).filter((t) => t.category === c)
    let pct = tasks.length
      ? Math.round((tasks.filter((t) => t.done).length / tasks.length) * 100)
      : 0
    if (c === 'physical' && (day?.hp?.selected?.length || 0) < 3) pct = Math.min(pct, 70)
    out[c] = pct
  }
  out.total = out.physical + out.mental + out.lifestyle
  return out
}

export const dayQualifies = (day, thresholdPct) =>
  dayScore(day).total >= (thresholdPct / 100) * 300

// Streak of consecutive qualifying days ending today (today itself may still be in progress).
export function streak(days, thresholdPct) {
  let n = 0
  let k = today()
  if (dayQualifies(days[k], thresholdPct)) { n++ }
  k = addDays(k, -1)
  while (days[k] && dayQualifies(days[k], thresholdPct)) { n++; k = addDays(k, -1) }
  return n
}

export function categoryStreak(days, category, thresholdPct = 50) {
  const ok = (d) => d && dayScore(d)[category] >= thresholdPct
  let n = 0
  let k = today()
  if (ok(days[k])) n++
  k = addDays(k, -1)
  while (ok(days[k])) { n++; k = addDays(k, -1) }
  return n
}

export function weekStats(days) {
  const range = lastNDays(7)
  const scored = range.map((k) => ({ k, s: dayScore(days[k]) }))
  const withData = scored.filter(({ k }) => days[k])
  const avg = withData.length
    ? Math.round(withData.reduce((a, { s }) => a + s.total, 0) / withData.length)
    : 0
  const best = scored.reduce((a, b) => (b.s.total > (a?.s.total ?? -1) ? b : a), null)
  const catAvg = {}
  for (const c of ['physical', 'mental', 'lifestyle']) {
    catAvg[c] = withData.length
      ? Math.round(withData.reduce((a, { s }) => a + s[c], 0) / withData.length)
      : 0
  }
  const allTasks = range.flatMap((k) => days[k]?.plan || [])
  return {
    range, avg, best, catAvg,
    done: allTasks.filter((t) => t.done).length,
    missed: allTasks.filter((t) => !t.done).length,
    workouts: range.filter((k) => (days[k]?.workout?.entries || []).some((e) => e.done)).length,
    studyMinutes: range.reduce(
      (a, k) => a + (days[k]?.study?.sessions || []).reduce((x, s) => x + (Number(s.minutes) || 0), 0), 0),
    contacts: range.reduce((a, k) => a + (days[k]?.social?.length || 0), 0),
  }
}
