import React from 'react';
import { BarChart3, Target, Flame, Award, Trash2, Calendar } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { CategoryIcon } from './CategoryIcon';

export function StatsView({ history, onResetData, onStartQuiz }) {
  const totalRounds = history.length;
  const totalScore = history.reduce((sum, h) => sum + h.score, 0);
  const totalCorrect = history.reduce((sum, h) => sum + h.correct, 0);
  const totalQuestions = history.reduce((sum, h) => sum + h.total, 0);
  const overallAccuracy = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const bestScore = totalRounds ? Math.max(...history.map((h) => h.score)) : 0;

  const categoryStats = CATEGORIES.map((cat) => {
    const items = history.filter((h) => h.category === cat.id);
    const rounds = items.length;
    const avgAcc = rounds
      ? Math.round(items.reduce((s, i) => s + i.accuracy, 0) / rounds)
      : 0;
    const pts = items.reduce((s, i) => s + i.score, 0);
    return { ...cat, rounds, avgAcc, pts };
  });

  const handleReset = () => {
    const ok = window.confirm('Reset all saved profile, quiz history, and leaderboard data?');
    if (ok) onResetData();
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-400 mb-1">
            <BarChart3 className="w-3.5 h-3.5" />
            Performance Analytics
          </div>
          <h1 className="font-display text-3xl font-bold text-white">Your Arena Stats</h1>
        </div>

        {totalRounds > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="self-start inline-flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset Data
          </button>
        )}
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="glass-card rounded-2xl p-5">
          <Flame className="w-5 h-5 text-sky-400 mb-2" />
          <div className="font-display text-2xl font-bold text-white">{totalScore.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-0.5">Lifetime Score</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <Target className="w-5 h-5 text-emerald-400 mb-2" />
          <div className="font-display text-2xl font-bold text-white">{overallAccuracy}%</div>
          <div className="text-xs text-slate-400 mt-0.5">Overall Accuracy</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <Award className="w-5 h-5 text-amber-400 mb-2" />
          <div className="font-display text-2xl font-bold text-white">{bestScore.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-0.5">Highest Round</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <Calendar className="w-5 h-5 text-cyan-400 mb-2" />
          <div className="font-display text-2xl font-bold text-white">{totalRounds}</div>
          <div className="text-xs text-slate-400 mt-0.5">Completed Rounds</div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-white mb-5">Category Mastery</h2>
        <div className="space-y-4">
          {categoryStats.map((cat) => (
            <div key={cat.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2.5 text-slate-200 font-medium">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${cat.iconBg}`}>
                    <CategoryIcon category={cat.id} className="w-4 h-4" />
                  </span>
                  {cat.name}
                </div>
                <div className="text-xs text-slate-400">
                  {cat.rounds} {cat.rounds === 1 ? 'round' : 'rounds'} •{' '}
                  <span className="text-sky-300 font-semibold">{cat.pts} pts</span> •{' '}
                  <span className="text-emerald-300 font-semibold">{cat.avgAcc}%</span>
                </div>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${cat.accent} transition-all duration-500`}
                  style={{ width: `${cat.avgAcc}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* History List */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-white mb-4">Match History</h2>
        {history.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-slate-400 mb-4">
              You haven’t played any rounds yet. Complete a quiz to unlock detailed analytics!
            </p>
            <button
              type="button"
              onClick={onStartQuiz}
              className="glow-btn rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Play First Round
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                  <th className="py-3 pr-4">Category</th>
                  <th className="py-3 pr-4">Difficulty</th>
                  <th className="py-3 pr-4">Score</th>
                  <th className="py-3 pr-4">Accuracy</th>
                  <th className="py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-900/50 transition">
                    <td className="py-3.5 pr-4 font-medium text-white">{item.category}</td>
                    <td className="py-3.5 pr-4 capitalize text-slate-300">{item.difficulty}</td>
                    <td className="py-3.5 pr-4 font-display font-bold text-sky-400">{item.score}</td>
                    <td className="py-3.5 pr-4 text-emerald-400 font-semibold">
                      {item.accuracy}% ({item.correct}/{item.total})
                    </td>
                    <td className="py-3.5 text-xs text-slate-400">
                      {new Date(item.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
