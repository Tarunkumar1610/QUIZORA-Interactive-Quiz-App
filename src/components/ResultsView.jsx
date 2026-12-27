import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, RotateCcw, LayoutDashboard, CheckCircle2, XCircle, Clock, Sparkles } from 'lucide-react';
import { getDifficultyMeta } from '../data/categories';

export function ResultsView({ result, onRetry, onDashboard, onLeaderboard }) {
  if (!result) return null;
  const diffMeta = getDifficultyMeta(result.difficulty);

  const badge =
    result.accuracy === 100
      ? { label: 'Perfect Arena!', color: 'text-amber-300 border-amber-400/40 bg-amber-500/15' }
      : result.accuracy >= 80
      ? { label: 'Quiz Master', color: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/15' }
      : result.accuracy >= 60
      ? { label: 'Strong Run', color: 'text-sky-300 border-sky-400/40 bg-sky-500/15' }
      : { label: 'Keep Climbing', color: 'text-slate-300 border-slate-500/40 bg-slate-700/30' };

  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-16">
      {/* Summary Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-3xl p-6 sm:p-10 text-center"
      >
        <div className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-xs font-semibold ${badge.color}`}>
          <Sparkles className="w-3.5 h-3.5" />
          {badge.label}
        </div>

        <h1 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl">
          Round Complete!
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          {result.category} • <span className="capitalize text-sky-300">{diffMeta.label}</span>
        </p>

        <div className="mt-8 grid grid-cols-3 gap-4 max-w-xl mx-auto">
          <div className="rounded-2xl border border-sky-400/20 bg-slate-900/60 p-4">
            <div className="font-display text-2xl sm:text-3xl font-bold text-sky-400">
              {result.score}
            </div>
            <div className="text-xs text-slate-400 mt-1">Total Points</div>
          </div>
          <div className="rounded-2xl border border-emerald-400/20 bg-slate-900/60 p-4">
            <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-400">
              {result.accuracy}%
            </div>
            <div className="text-xs text-slate-400 mt-1">Accuracy</div>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
            <div className="font-display text-2xl sm:text-3xl font-bold text-white">
              {result.correct}/{result.total}
            </div>
            <div className="text-xs text-slate-400 mt-1">Correct</div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="glow-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
          <button
            type="button"
            onClick={onDashboard}
            className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition cursor-pointer"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button
            type="button"
            onClick={onLeaderboard}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-300 hover:bg-amber-500/20 transition cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            Leaderboard
          </button>
        </div>
      </motion.div>

      {/* Detailed Answer Review */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white">Detailed Answer Review</h2>
        {result.answers.map((item, idx) => (
          <div key={item.questionId} className="glass-card rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {item.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : item.timedOut ? (
                    <Clock className="w-5 h-5 text-amber-400" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Question {idx + 1}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                    {item.question}
                  </h3>
                </div>
              </div>
              <span className="rounded-full bg-slate-900/80 border border-sky-400/20 px-3 py-1 text-xs font-semibold text-sky-300">
                +{item.earned} pts
              </span>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 text-sm">
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2.5 text-emerald-200">
                <span className="block text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                  Correct Answer
                </span>
                {item.options[item.correctIndex]}
              </div>
              {!item.isCorrect && (
                <div className="rounded-xl border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-rose-200">
                  <span className="block text-[11px] uppercase tracking-wider text-rose-400 font-semibold">
                    Your Answer
                  </span>
                  {item.timedOut ? 'Timed out (no answer)' : item.options[item.selectedIndex]}
                </div>
              )}
            </div>

            <p className="mt-3 text-sm text-slate-300 leading-relaxed border-t border-slate-800 pt-3">
              <span className="font-semibold text-sky-300">Explanation: </span>
              {item.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
