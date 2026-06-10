# Triad — Personal Life OS (MVP)

A daily self-improvement scheduler built around the Rule of 3:
**Physical · Mental · Lifestyle**, each with 3 subcategories.

## Run it

```bash
npm install
npm run dev      # opens at http://localhost:5173
```

Production build: `npm run build` → static files in `dist/` (deployable anywhere — Vercel, Netlify, GitHub Pages).

## How it works

- **Dashboard** — triple progress ring (one ring per category), daily score out of 300, streaks, weekly stats.
- **Daily Planner** — pick goals per category (Rule of 3 nudges, custom goals allowed).
- **Physical** — Nutrition (targets, water, weight, editable supplements, meals), Muscle Building (templates, sets/reps/weight, previous best, auto PR detection, optional cardio), Height & Posture (minimum 3 activities/day — below 3 the Physical score caps at 70%).
- **Mental** — Studying (topics, sessions, time, progress, revision flags), Mental Peace (meditation timer, mood, gratitude, journal, 4 reflection questions), Hobbies.
- **Lifestyle** — Social Life (people list, "reach out today" suggestion based on last contact), Self Maintenance (editable morning/night routines + streak), New Paths (ideas → first step → convert to habit or archive).
- **Weekly Review** — score chart, best/weakest category, summaries, notes for next week.
- **Settings** — streak threshold, goal library management, JSON export, full reset.

## Data

All data is stored in `localStorage` under the key `triad.v1`. Every read/write
goes through `src/store/useStore.js`, the single data-access layer — swap in
Supabase later by changing only that file.

## Stack

React 18 · Vite · Tailwind CSS · Zustand (persist) · React Router · Lucide icons

## Phase 2 candidates

Analytics graphs · calendar view · PR charts · study roadmap · PWA notifications · Supabase sync + auth · achievements · native app.
