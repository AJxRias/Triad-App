import { Routes, Route, NavLink } from 'react-router-dom'
import { Home, CalendarCheck, BarChart3, Settings as SettingsIcon } from 'lucide-react'
import Dashboard from './pages/Dashboard.jsx'
import Planner from './pages/Planner.jsx'
import Hub from './pages/Hub.jsx'
import Nutrition from './pages/Nutrition.jsx'
import Muscle from './pages/Muscle.jsx'
import HeightPosture from './pages/HeightPosture.jsx'
import Studying from './pages/Studying.jsx'
import MentalPeace from './pages/MentalPeace.jsx'
import Hobbies from './pages/Hobbies.jsx'
import Social from './pages/Social.jsx'
import Maintenance from './pages/Maintenance.jsx'
import NewPaths from './pages/NewPaths.jsx'
import WeeklyReview from './pages/WeeklyReview.jsx'
import Settings from './pages/Settings.jsx'

const tabs = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/plan', icon: CalendarCheck, label: 'Plan' },
  { to: '/review', icon: BarChart3, label: 'Review' },
  { to: '/settings', icon: SettingsIcon, label: 'Settings' },
]

export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/plan" element={<Planner />} />
        <Route path="/physical" element={<Hub cat="physical" />} />
        <Route path="/mental" element={<Hub cat="mental" />} />
        <Route path="/lifestyle" element={<Hub cat="lifestyle" />} />
        <Route path="/physical/nutrition" element={<Nutrition />} />
        <Route path="/physical/muscle" element={<Muscle />} />
        <Route path="/physical/hp" element={<HeightPosture />} />
        <Route path="/mental/study" element={<Studying />} />
        <Route path="/mental/peace" element={<MentalPeace />} />
        <Route path="/mental/hobbies" element={<Hobbies />} />
        <Route path="/lifestyle/social" element={<Social />} />
        <Route path="/lifestyle/maintenance" element={<Maintenance />} />
        <Route path="/lifestyle/paths" element={<NewPaths />} />
        <Route path="/review" element={<WeeklyReview />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-stretch justify-around pb-[env(safe-area-inset-bottom)]">
          {tabs.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] ${isActive ? 'text-ink' : 'text-mute'}`}>
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
