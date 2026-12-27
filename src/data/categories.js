export const CATEGORIES = [
  {
    id: 'Technology',
    name: 'Technology',
    description: 'Software, hardware, AI, cybersecurity, and the digital frontier.',
    accent: 'from-sky-400 to-blue-600',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
    iconBg: 'bg-sky-500/15 text-sky-300',
  },
  {
    id: 'Science',
    name: 'Science',
    description: 'Physics, biology, chemistry, astronomy, and earth sciences.',
    accent: 'from-cyan-400 to-teal-600',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    iconBg: 'bg-cyan-500/15 text-cyan-300',
  },
  {
    id: 'History',
    name: 'History',
    description: 'Ancient civilizations, world-changing events, and modern eras.',
    accent: 'from-indigo-400 to-blue-700',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
    iconBg: 'bg-indigo-500/15 text-indigo-300',
  },
  {
    id: 'Sports',
    name: 'Sports',
    description: 'Championships, legends, Olympic moments, and records.',
    accent: 'from-emerald-400 to-cyan-600',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    iconBg: 'bg-emerald-500/15 text-emerald-300',
  },
  {
    id: 'General Knowledge',
    name: 'General Knowledge',
    description: 'Geography, culture, literature, art, and everyday brilliance.',
    accent: 'from-violet-400 to-sky-500',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    iconBg: 'bg-violet-500/15 text-violet-300',
  },
];

export const DIFFICULTIES = [
  {
    id: 'easy',
    label: 'Easy',
    timePerQuestion: 20,
    pointsPerQuestion: 100,
    speedBonusMax: 50,
    description: 'Warm up with foundational concepts',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  },
  {
    id: 'medium',
    label: 'Medium',
    timePerQuestion: 15,
    pointsPerQuestion: 200,
    speedBonusMax: 75,
    description: 'Balanced challenge for sharp minds',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  },
  {
    id: 'hard',
    label: 'Hard',
    timePerQuestion: 12,
    pointsPerQuestion: 300,
    speedBonusMax: 100,
    description: 'High-stakes arena for trivia masters',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
  },
];

export function getDifficultyMeta(difficultyId) {
  return DIFFICULTIES.find((d) => d.id === difficultyId) || DIFFICULTIES[1];
}

export function getCategoryMeta(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
}
