// Default content for a fresh install. Everything here is editable in-app.
const id = (p, i) => `${p}${i}`

export const CATS = {
  physical: {
    label: 'Physical', color: '#22D3EE',
    subs: { nutrition: 'Nutrition', muscle: 'Muscle Building', hp: 'Height & Posture' },
  },
  mental: {
    label: 'Mental', color: '#A78BFA',
    subs: { study: 'Studying', peace: 'Mental Peace', hobbies: 'Hobbies' },
  },
  lifestyle: {
    label: 'Lifestyle', color: '#F59E0B',
    subs: { social: 'Social Life', maintenance: 'Self Maintenance', paths: 'New Paths' },
  },
}

const task = (i, category, sub, title) => ({ id: id('t', i), category, sub, title, archived: false })

export function seed() {
  return {
    settings: {
      name: '',
      streakThreshold: 50, // % of total daily score required to keep the streak
      nutrition: { goalType: 'maintenance', calories: 2500, protein: 150, waterLiters: 3 },
    },
    taskLibrary: [
      task(1, 'physical', 'nutrition', 'Follow calorie target'),
      task(2, 'physical', 'nutrition', 'Hit protein target'),
      task(3, 'physical', 'nutrition', 'Drink 3L water'),
      task(4, 'physical', 'nutrition', 'Take supplements'),
      task(5, 'physical', 'nutrition', 'Avoid junk food'),
      task(6, 'physical', 'nutrition', 'Log body weight'),
      task(7, 'physical', 'muscle', 'Complete today’s workout'),
      task(8, 'physical', 'muscle', 'Do a cardio session'),
      task(9, 'physical', 'hp', 'Complete 3 posture & mobility activities'),
      task(10, 'physical', 'hp', 'Sleep 8+ hours'),
      task(11, 'mental', 'study', 'Solve 3 DSA problems'),
      task(12, 'mental', 'study', 'Deep study session (1h)'),
      task(13, 'mental', 'study', 'Revise system design notes'),
      task(14, 'mental', 'study', 'Work on a project feature'),
      task(15, 'mental', 'peace', 'Meditate 10 minutes'),
      task(16, 'mental', 'peace', 'Write journal entry'),
      task(17, 'mental', 'peace', 'Gratitude notes'),
      task(18, 'mental', 'peace', 'Evening reflection'),
      task(19, 'mental', 'hobbies', 'Hobby time (30 min)'),
      task(20, 'lifestyle', 'social', 'Talk to one friend'),
      task(21, 'lifestyle', 'social', 'Talk to one family member'),
      task(22, 'lifestyle', 'social', 'Reach out to suggested person'),
      task(23, 'lifestyle', 'maintenance', 'Morning routine'),
      task(24, 'lifestyle', 'maintenance', 'Night routine'),
      task(25, 'lifestyle', 'maintenance', 'Room / digital cleanup'),
      task(26, 'lifestyle', 'paths', 'Take first step on a New Path'),
    ],
    supplements: [
      { id: 's1', name: 'Whey protein', dosage: '1 scoop', timing: 'Post-workout', notes: '' },
      { id: 's2', name: 'Creatine', dosage: '5 g', timing: 'Any time', notes: '' },
      { id: 's3', name: 'Vitamin D3', dosage: '1 capsule', timing: 'Morning', notes: '' },
    ],
    exercises: [
      { id: 'e1', name: 'Bench Press', group: 'Chest' },
      { id: 'e2', name: 'Incline Dumbbell Press', group: 'Chest' },
      { id: 'e3', name: 'Cable Fly', group: 'Chest' },
      { id: 'e4', name: 'Overhead Press', group: 'Shoulders' },
      { id: 'e5', name: 'Lateral Raise', group: 'Shoulders' },
      { id: 'e6', name: 'Pull-up', group: 'Back' },
      { id: 'e7', name: 'Barbell Row', group: 'Back' },
      { id: 'e8', name: 'Lat Pulldown', group: 'Back' },
      { id: 'e9', name: 'Barbell Curl', group: 'Biceps' },
      { id: 'e10', name: 'Triceps Pushdown', group: 'Triceps' },
      { id: 'e11', name: 'Squat', group: 'Legs' },
      { id: 'e12', name: 'Romanian Deadlift', group: 'Legs' },
      { id: 'e13', name: 'Leg Press', group: 'Legs' },
      { id: 'e14', name: 'Calf Raise', group: 'Legs' },
      { id: 'e15', name: 'Plank', group: 'Core' },
    ],
    templates: [
      { id: 'w1', name: 'Push Day', items: [{ ex: 'e1', sets: 4 }, { ex: 'e2', sets: 4 }, { ex: 'e3', sets: 3 }, { ex: 'e4', sets: 3 }, { ex: 'e10', sets: 3 }] },
      { id: 'w2', name: 'Pull Day', items: [{ ex: 'e6', sets: 4 }, { ex: 'e7', sets: 4 }, { ex: 'e8', sets: 3 }, { ex: 'e9', sets: 3 }] },
      { id: 'w3', name: 'Leg Day', items: [{ ex: 'e11', sets: 4 }, { ex: 'e12', sets: 4 }, { ex: 'e13', sets: 3 }, { ex: 'e14', sets: 4 }] },
      { id: 'w4', name: 'Full Body', items: [{ ex: 'e11', sets: 3 }, { ex: 'e1', sets: 3 }, { ex: 'e7', sets: 3 }, { ex: 'e15', sets: 3 }] },
    ],
    cardioTypes: ['Incline walking', 'Sprinting', 'Cycling', 'Swimming', 'Running', 'Jump rope'],
    hpActivities: [
      { id: 'h1', name: 'Sprinting', metric: 'sets' },
      { id: 'h2', name: 'Swimming', metric: 'min' },
      { id: 'h3', name: 'Stretching', metric: 'min' },
      { id: 'h4', name: 'Hanging', metric: 'min' },
      { id: 'h5', name: 'Cycling', metric: 'min' },
      { id: 'h6', name: 'Jumping', metric: 'sets' },
      { id: 'h7', name: 'Mobility drills', metric: 'min' },
      { id: 'h8', name: 'Posture correction', metric: 'check' },
    ],
    studyAreas: ['DSA', 'System Design', 'Programming', 'Projects', 'Cloud / DevOps', 'Aptitude', 'Communication', 'Resume / LinkedIn', 'Interview Prep', 'Custom'],
    studyTopics: [
      { id: 'st1', name: 'Arrays & Strings', area: 'DSA', difficulty: 'Medium', progress: 0, revision: false, resources: '', notes: '' },
      { id: 'st2', name: 'System Design Basics', area: 'System Design', difficulty: 'Medium', progress: 0, revision: false, resources: '', notes: '' },
    ],
    hobbies: [
      { id: 'hb1', name: 'Reading', goal: '20 min daily', cadence: 'daily', level: 'Beginner', notes: '' },
    ],
    people: [],
    routines: {
      morning: [
        { id: 'm1', label: 'Skincare — cleanse + moisturize + SPF', section: 'Skincare' },
        { id: 'm2', label: 'Brush + tongue clean', section: 'Oral care' },
        { id: 'm3', label: 'Shower', section: 'Hygiene' },
        { id: 'm4', label: 'Hair styled', section: 'Haircare' },
        { id: 'm5', label: 'Outfit planned', section: 'Grooming' },
        { id: 'm6', label: 'Bed made', section: 'Room' },
      ],
      night: [
        { id: 'n1', label: 'Skincare — cleanse + moisturize', section: 'Skincare' },
        { id: 'n2', label: 'Brush + floss', section: 'Oral care' },
        { id: 'n3', label: 'Room reset (5 min)', section: 'Room' },
        { id: 'n4', label: 'Phone away 30 min before sleep', section: 'Digital' },
      ],
    },
    newPaths: [],
    prs: {},
    weeklyNotes: {},
    days: {},
  }
}
