import React, { useState } from 'react';
import { Zap, LayoutDashboard, BarChart3, Trophy, Home, User, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'landing', label: 'Home', icon: Home },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'stats', label: 'Stats', icon: BarChart3 },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
];

export function Navbar({ activeView, onNavigate, profile, onOpenProfile, disabled }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    if (disabled && id !== activeView) {
      const confirmed = window.confirm('Leave the current quiz? Your progress in this round will be lost.');
      if (!confirmed) return;
    }
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sky-400/15 bg-[#050b1a]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-lg shadow-sky-500/25 transition-transform group-hover:scale-105">
            <Zap className="w-5 h-5 text-white fill-white/20" />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-lg font-bold tracking-wide text-white">
              QUIZ<span className="text-sky-400">ORA</span>
            </span>
            <span className="hidden sm:block text-[10px] font-medium uppercase tracking-widest text-slate-400">
              Interactive Knowledge Arena
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-sky-400/15 bg-slate-900/60 p-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeView === id || (id === 'dashboard' && (activeView === 'quiz' || activeView === 'results'));
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenProfile}
            className="flex items-center gap-2 rounded-xl border border-sky-400/25 bg-slate-900/70 px-3 py-1.5 text-sm font-medium text-slate-100 hover:border-sky-400/50 hover:bg-slate-800/80 transition cursor-pointer"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300">
              <User className="w-3.5 h-3.5" />
            </div>
            <span className="max-w-[110px] truncate">
              {profile?.username || 'Set Name'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-sky-400/20 bg-slate-900/70 text-slate-200 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-sky-400/15 bg-[#050b1a]/95 px-4 py-3 space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
