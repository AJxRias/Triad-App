// Single data-access layer. Every read/write goes through here so the
// storage backend (localStorage today, Supabase later) can be swapped in one place.
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { seed } from './seed'

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)

export const emptyDay = () => ({
  plan: [], // { id, taskId?, title, category, sub, done }
  nutrition: { water: 0, weight: '', meals: [], supplementsTaken: [], checks: {} },
  workout: { entries: [], cardio: null }, // entries: { id, name, group, sets:[{w,r}], done, notes }
  hp: { selected: [], sleepHours: '', morningHeight: '', eveningHeight: '', notes: '' },
  study: { sessions: [] }, // { id, topicId, minutes, notes }
  peace: { meditation: 0, mood: 0, journal: '', gratitude: ['', '', ''], reflection: { didWell: '', improve: '', grateful: '', focused: '' } },
  hobbies: [], // { id, hobbyId, minutes, notes }
  social: [], // { id, personId, name, action, notes }
  maintenance: { morning: [], night: [] }, // arrays of checked item ids
})

const clone = (v) => JSON.parse(JSON.stringify(v))

export const useStore = create(
  persist(
    (set, get) => ({
      ...seed(),

      // ---- day records ----
      day: (date) => get().days[date] || emptyDay(),
      setDay: (date, fn) =>
        set((s) => {
          const next = fn(clone(s.days[date] || emptyDay()))
          return { days: { ...s.days, [date]: next } }
        }),

      // ---- generic library mutation: setLib('supplements', list => ...) ----
      setLib: (key, fn) => set((s) => ({ [key]: fn(clone(s[key])) })),
      setSettings: (fn) => set((s) => ({ settings: fn(clone(s.settings)) })),
      setPR: (name, pr) => set((s) => ({ prs: { ...s.prs, [name]: pr } })),
      setWeeklyNote: (weekKey, text) =>
        set((s) => ({ weeklyNotes: { ...s.weeklyNotes, [weekKey]: text } })),

      // ---- danger zone ----
      resetAll: () => set(() => clone(seed())),
      importAll: (data) => set(() => data),
    }),
    { name: 'triad.v1', version: 1 }
  )
)

// Convenience selectors used across pages
export const usePlanFor = (date, category) =>
  useStore((s) => (s.days[date]?.plan || []).filter((t) => t.category === category))
