const STORAGE_KEYS = {
  profile: 'quizora_profile_v1',
  history: 'quizora_history_v1',
  leaderboard: 'quizora_leaderboard_v1',
};

const DEFAULT_LEADERBOARD = [
  {
    id: 'seed-1',
    username: 'NovaSpark',
    score: 1420,
    accuracy: 100,
    category: 'Technology',
    difficulty: 'hard',
    correct: 5,
    total: 5,
    date: '2026-12-20T14:20:00.000Z',
  },
  {
    id: 'seed-2',
    username: 'AetherMind',
    score: 1280,
    accuracy: 90,
    category: 'Science',
    difficulty: 'hard',
    correct: 4,
    total: 5,
    date: '2026-12-22T09:15:00.000Z',
  },
  {
    id: 'seed-3',
    username: 'ChronoKnight',
    score: 1120,
    accuracy: 80,
    category: 'History',
    difficulty: 'medium',
    correct: 4,
    total: 5,
    date: '2026-12-24T18:45:00.000Z',
  },
  {
    id: 'seed-4',
    username: 'ApexRunner',
    score: 980,
    accuracy: 80,
    category: 'Sports',
    difficulty: 'medium',
    correct: 4,
    total: 5,
    date: '2026-12-25T11:30:00.000Z',
  },
  {
    id: 'seed-5',
    username: 'LuminaQuest',
    score: 860,
    accuracy: 100,
    category: 'General Knowledge',
    difficulty: 'easy',
    correct: 5,
    total: 5,
    date: '2026-12-26T16:10:00.000Z',
  },
];

function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function loadProfile() {
  try {
    return safeParse(localStorage.getItem(STORAGE_KEYS.profile), null);
  } catch {
    return null;
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadHistory() {
  try {
    const parsed = safeParse(localStorage.getItem(STORAGE_KEYS.history), []);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLeaderboard() {
  try {
    const parsed = safeParse(localStorage.getItem(STORAGE_KEYS.leaderboard), null);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEYS.leaderboard, JSON.stringify(DEFAULT_LEADERBOARD));
      return DEFAULT_LEADERBOARD;
    }
    return parsed;
  } catch {
    return DEFAULT_LEADERBOARD;
  }
}

export function addLeaderboardEntry(entry) {
  const current = loadLeaderboard();
  const updated = [entry, ...current]
    .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
    .slice(0, 50);
  try {
    localStorage.setItem(STORAGE_KEYS.leaderboard, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearUserData() {
  try {
    localStorage.removeItem(STORAGE_KEYS.history);
    localStorage.removeItem(STORAGE_KEYS.leaderboard);
    localStorage.removeItem(STORAGE_KEYS.profile);
  } catch {
    // Ignore storage errors
  }
}
