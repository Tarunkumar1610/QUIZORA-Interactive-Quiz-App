import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Timer, Trophy, Sparkles, BarChart3, ShieldCheck, Layers } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { CategoryIcon } from './CategoryIcon';

const FEATURES = [
  {
    icon: Timer,
    title: 'Timed Challenges',
    desc: 'Race against the clock with difficulty-scaled countdown timers and speed bonus points.',
  },
  {
    icon: Layers,
    title: '5 Rich Categories',
    desc: '75 curated questions across Technology, Science, History, Sports, and General Knowledge.',
  },
  {
    icon: BarChart3,
    title: 'Live Performance Stats',
    desc: 'Track accuracy, streaks, category mastery, and personal bests saved in your browser.',
  },
  {
    icon: Trophy,
    title: 'Arena Leaderboard',
    desc: 'Compete for the top spot, filter rankings by category or difficulty, and climb the board.',
  },
];

export function LandingView({ onStart, onQuickCategory, onViewLeaderboard, totalQuestions, historyCount }) {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-sky-400/20 bg-gradient-to-br from-[#0b1938]/90 via-[#071128]/90 to-[#040917]/95 px-6 py-14 sm:px-12 sm:py-20 grid-bg">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky-300"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Knowledge Arena
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.08]"
          >
            Master Trivia.
            <br />
            <span className="text-gradient">Own the Arena.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg leading-relaxed"
          >
            QUIZORA is a modern, high-speed quiz platform built to sharpen your mind. Pick your category,
            choose a difficulty tier, beat the countdown timer, and review detailed explanations after every round.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={onStart}
              className="glow-btn inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white cursor-pointer"
            >
              Launch Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onViewLeaderboard}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:border-sky-400/60 hover:bg-slate-800/80 transition cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-sky-400" />
              View Leaderboard
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.32 }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-sky-400/15 pt-8 sm:max-w-lg sm:mx-auto"
          >
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">{totalQuestions}</div>
              <div className="text-xs text-slate-400 mt-1">Curated Questions</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-sky-400 sm:text-3xl">5</div>
              <div className="text-xs text-slate-400 mt-1">Knowledge Arenas</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">{historyCount}</div>
              <div className="text-xs text-slate-400 mt-1">Rounds Played</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Choose Your Arena</h2>
            <p className="text-sm text-slate-400 mt-1">Jump straight into any topic and start scoring points.</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-sky-300">
            <ShieldCheck className="w-4 h-4" />
            All progress saved locally
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onQuickCategory(cat.id)}
              className="glass-card glass-card-hover group flex flex-col items-start rounded-2xl p-6 text-left cursor-pointer"
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${cat.iconBg} border border-white/10`}>
                <CategoryIcon category={cat.id} className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                {cat.name}
              </h3>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed flex-1">
                {cat.description}
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                Enter Category
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="glass-card rounded-2xl p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300 border border-sky-400/25">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-display text-base font-semibold text-white">{title}</h3>
            <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
