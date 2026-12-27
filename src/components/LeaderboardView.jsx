import React, { useState } from 'react';
import { Trophy, Medal } from 'lucide-react';
import { CATEGORIES, DIFFICULTIES } from '../data/categories';

export function LeaderboardView({ entries, currentUsername }) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const filtered = entries
    .filter((entry) => categoryFilter === 'All' || entry.category === categoryFilter)
    .filter((entry) => difficultyFilter === 'all' || entry.difficulty === difficultyFilter)
    .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);

  const getRankBadge = (rank) => {
    if (rank === 1) return <Medal className="w-5 h-5 text-amber-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-slate-300" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="text-sm font-bold text-slate-400">#{rank}</span>;
  };

  return (
    <div className="space-y-6 pb-16">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-1">
          <Trophy className="w-3.5 h-3.5" />
          Global Rankings
        </div>
        <h1 className="font-display text-3xl font-bold text-white">Arena Leaderboard</h1>
        <p className="text-sm text-slate-400 mt-1">
          Top QUIZORA scores saved across all categories and difficulties.
        </p>
      </div>

      {/* Filters */}
      <div className="glass-card flex flex-wrap gap-3 rounded-2xl p-4">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-sky-400/25 bg-slate-950/70 px-3.5 py-2 text-sm text-white outline-none focus:border-sky-400 cursor-pointer"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="rounded-xl border border-sky-400/25 bg-slate-950/70 px-3.5 py-2 text-sm text-white outline-none focus:border-sky-400 cursor-pointer"
        >
          <option value="all">All Difficulties</option>
          {DIFFICULTIES.map((d) => (
            <option key={d.id} value={d.id}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-400">
            No leaderboard entries match this filter yet. Be the first to claim #1!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-sky-400/15 bg-slate-950/40 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Rank</th>
                  <th className="px-5 py-3.5">Player</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Difficulty</th>
                  <th className="px-5 py-3.5">Accuracy</th>
                  <th className="px-5 py-3.5 text-right">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filtered.map((entry, idx) => {
                  const isYou =
                    currentUsername &&
                    entry.username.toLowerCase() === currentUsername.toLowerCase();
                  return (
                    <tr
                      key={entry.id}
                      className={`transition ${
                        isYou ? 'bg-sky-500/10' : 'hover:bg-slate-900/50'
                      }`}
                    >
                      <td className="px-5 py-4">{getRankBadge(idx + 1)}</td>
                      <td className="px-5 py-4 font-semibold text-white">
                        {entry.username}
                        {isYou && (
                          <span className="ml-2 rounded-full bg-sky-500/20 border border-sky-400/30 px-2 py-0.5 text-[10px] font-bold uppercase text-sky-300">
                            You
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-slate-300">{entry.category}</td>
                      <td className="px-5 py-4 capitalize text-slate-300">{entry.difficulty}</td>
                      <td className="px-5 py-4 text-emerald-400 font-semibold">
                        {entry.accuracy}%
                      </td>
                      <td className="px-5 py-4 text-right font-display text-base font-bold text-sky-400">
                        {entry.score.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
