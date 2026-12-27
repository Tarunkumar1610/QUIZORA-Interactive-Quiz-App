import React from 'react';
import { Play, Flame, Target, Award, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { CATEGORIES, DIFFICULTIES, getDifficultyMeta } from '../data/categories';
import { CategoryIcon } from './CategoryIcon';

export function DashboardView({
  profile,
  history,
  selectedCategory,
  onSelectCategory,
  selectedDifficulty,
  onSelectDifficulty,
  onStartQuiz,
  onOpenProfile,
  onViewStats,
}) {
  const totalQuizzes = history.length;
  const totalScore = history.reduce((sum, item) => sum + item.score, 0);
  const avgAccuracy = totalQuizzes
    ? Math.round(history.reduce((sum, item) => sum + item.accuracy, 0) / totalQuizzes)
    : 0;
  const bestScore = totalQuizzes ? Math.max(...history.map((item) => item.score)) : 0;

  const diffMeta = getDifficultyMeta(selectedDifficulty);

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="glass-card flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Command Center
          </div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Welcome back, <span className="text-sky-400">{profile?.username || 'Challenger'}</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure your next match and push your personal best even higher.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenProfile}
          className="self-start sm:self-center rounded-xl border border-sky-400/30 bg-slate-900/70 px-4 py-2 text-sm font-medium text-sky-300 hover:bg-slate-800 transition cursor-pointer"
        >
          Change Username
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
            <span>Total Score</span>
            <Flame className="w-4 h-4 text-sky-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white sm:text-3xl">
            {totalScore.toLocaleString()}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
            <span>Rounds Played</span>
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white sm:text-3xl">{totalQuizzes}</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
            <span>Avg Accuracy</span>
            <Target className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white sm:text-3xl">{avgAccuracy}%</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
            <span>Best Round</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="font-display text-2xl font-bold text-white sm:text-3xl">
            {bestScore.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Match Configurator */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Category Selection */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-white mb-4">1. Select Category</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-sky-400 bg-sky-500/15 shadow-lg shadow-sky-500/10'
                        : 'border-slate-700/70 bg-slate-900/50 hover:border-sky-400/40 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${cat.iconBg}`}>
                      <CategoryIcon category={cat.id} className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{cat.name}</div>
                      <div className="text-xs text-slate-400 mt-0.5 line-clamp-2">{cat.description}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Selection */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-white mb-4">2. Choose Difficulty</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {DIFFICULTIES.map((diff) => {
                const active = selectedDifficulty === diff.id;
                return (
                  <button
                    key={diff.id}
                    type="button"
                    onClick={() => onSelectDifficulty(diff.id)}
                    className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-sky-400 bg-sky-500/15 shadow-lg shadow-sky-500/10'
                        : 'border-slate-700/70 bg-slate-900/50 hover:border-sky-400/40 hover:bg-slate-800/60'
                    }`}
                  >
                    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${diff.badgeClass}`}>
                      {diff.label}
                    </span>
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-sky-400" />
                      {diff.timePerQuestion}s / question
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      {diff.pointsPerQuestion} pts + speed bonus
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ready Card + Recent Activity */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border-sky-400/30">
            <h2 className="font-display text-lg font-bold text-white">Ready to Play</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">Category</span>
                <span className="font-semibold text-white">{selectedCategory}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">Difficulty</span>
                <span className="font-semibold text-sky-300">{diffMeta.label}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">Questions</span>
                <span className="font-semibold text-white">5</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">Timer</span>
                <span className="font-semibold text-white">{diffMeta.timePerQuestion}s each</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onStartQuiz}
              className="glow-btn mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              Start Quiz Arena
            </button>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-base font-bold text-white">Recent Activity</h3>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={onViewStats}
                  className="text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
                >
                  View all
                </button>
              )}
            </div>
            {history.length === 0 ? (
              <p className="text-xs text-slate-400 leading-relaxed">
                No rounds completed yet. Start your first quiz to see your history and stats here!
              </p>
            ) : (
              <div className="space-y-3">
                {history.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{item.category}</div>
                      <div className="text-[11px] text-slate-400 capitalize">
                        {item.difficulty} • {item.correct}/{item.total} correct
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-sm font-bold text-sky-400">
                        {item.score} pts
                      </div>
                      <div className="text-[11px] text-emerald-400">{item.accuracy}%</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
