import React, { useState } from 'react';
import { QUESTIONS, getQuizQuestions } from './data/questions';
import {
  loadProfile,
  saveProfile,
  loadHistory,
  saveHistory,
  loadLeaderboard,
  addLeaderboardEntry,
  clearUserData,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { ProfileModal } from './components/ProfileModal';
import { LandingView } from './components/LandingView';
import { DashboardView } from './components/DashboardView';
import { QuizArenaView } from './components/QuizArenaView';
import { ResultsView } from './components/ResultsView';
import { StatsView } from './components/StatsView';
import { LeaderboardView } from './components/LeaderboardView';

export function App() {
  const [profile, setProfile] = useState(() => loadProfile());
  const [history, setHistory] = useState(() => loadHistory());
  const [leaderboard, setLeaderboard] = useState(() => loadLeaderboard());

  const [activeView, setActiveView] = useState('landing');
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('Technology');
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [lastResult, setLastResult] = useState(null);

  const handleSaveProfile = (newProfile) => {
    setProfile(newProfile);
    saveProfile(newProfile);
  };

  const ensureProfileThen = (callback) => {
    if (!profile) {
      setIsProfileOpen(true);
      return;
    }
    callback();
  };

  const handleStartQuiz = (categoryOverride, difficultyOverride) => {
    ensureProfileThen(() => {
      const cat = categoryOverride || selectedCategory;
      const diff = difficultyOverride || selectedDifficulty;
      const questions = getQuizQuestions(cat, diff, 5);
      setSelectedCategory(cat);
      setSelectedDifficulty(diff);
      setActiveQuestions(questions);
      setActiveView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const handleQuickCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishQuiz = (roundData) => {
    const entry = {
      id: `round-${Date.now()}`,
      username: profile?.username || 'Challenger',
      category: roundData.category,
      difficulty: roundData.difficulty,
      score: roundData.score,
      correct: roundData.correct,
      total: roundData.total,
      accuracy: roundData.accuracy,
      date: new Date().toISOString(),
    };

    const updatedHistory = [entry, ...history];
    setHistory(updatedHistory);
    saveHistory(updatedHistory);

    const updatedLeaderboard = addLeaderboardEntry(entry);
    setLeaderboard(updatedLeaderboard);

    setLastResult({ ...roundData, id: entry.id });
    setActiveView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetData = () => {
    clearUserData();
    setProfile(null);
    setHistory([]);
    setLeaderboard(loadLeaderboard());
    setLastResult(null);
    setActiveView('landing');
  };

  const handleNavigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        profile={profile}
        onOpenProfile={() => setIsProfileOpen(true)}
        disabled={activeView === 'quiz'}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 sm:px-6 sm:pt-10">
        {activeView === 'landing' && (
          <LandingView
            onStart={() => handleNavigate('dashboard')}
            onQuickCategory={handleQuickCategory}
            onViewLeaderboard={() => handleNavigate('leaderboard')}
            totalQuestions={QUESTIONS.length}
            historyCount={history.length}
          />
        )}

        {activeView === 'dashboard' && (
          <DashboardView
            profile={profile}
            history={history}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedDifficulty={selectedDifficulty}
            onSelectDifficulty={setSelectedDifficulty}
            onStartQuiz={() => handleStartQuiz()}
            onOpenProfile={() => setIsProfileOpen(true)}
            onViewStats={() => handleNavigate('stats')}
          />
        )}

        {activeView === 'quiz' && (
          <QuizArenaView
            questions={activeQuestions}
            category={selectedCategory}
            difficulty={selectedDifficulty}
            onFinish={handleFinishQuiz}
            onExit={() => handleNavigate('dashboard')}
          />
        )}

        {activeView === 'results' && (
          <ResultsView
            result={lastResult}
            onRetry={() => handleStartQuiz(lastResult?.category, lastResult?.difficulty)}
            onDashboard={() => handleNavigate('dashboard')}
            onLeaderboard={() => handleNavigate('leaderboard')}
          />
        )}

        {activeView === 'stats' && (
          <StatsView
            history={history}
            onResetData={handleResetData}
            onStartQuiz={() => handleNavigate('dashboard')}
          />
        )}

        {activeView === 'leaderboard' && (
          <LeaderboardView
            entries={leaderboard}
            currentUsername={profile?.username}
          />
        )}
      </main>

      <footer className="border-t border-sky-400/10 py-6 text-center text-xs text-slate-500">
        <span className="font-display font-semibold text-slate-400">QUIZORA</span> — Interactive Knowledge Arena
      </footer>

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        currentProfile={profile}
        onSave={handleSaveProfile}
      />
    </div>
  );
}

export default App;
