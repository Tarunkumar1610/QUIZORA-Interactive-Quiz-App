import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, X, Sparkles } from 'lucide-react';

export function ProfileModal({ isOpen, onClose, currentProfile, onSave }) {
  const [username, setUsername] = useState(currentProfile?.username || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setUsername(currentProfile?.username || '');
      setError('');
    }
  }, [isOpen, currentProfile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (trimmed.length < 2) {
      setError('Username must be at least 2 characters long.');
      return;
    }
    if (trimmed.length > 20) {
      setError('Username must be 20 characters or fewer.');
      return;
    }
    onSave({
      username: trimmed,
      createdAt: currentProfile?.createdAt || new Date().toISOString(),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.2 }}
            className="glass-card relative w-full max-w-md rounded-2xl p-6 sm:p-7"
          >
            {currentProfile && (
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 border border-sky-400/30">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {currentProfile ? 'Update Player Profile' : 'Enter the Arena'}
                </h2>
                <p className="text-sm text-slate-400">
                  Choose a username to track your stats & rank
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="quizora-username"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  Player Username
                </label>
                <input
                  id="quizora-username"
                  type="text"
                  autoFocus
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="e.g. CyberWizard"
                  className="w-full rounded-xl border border-sky-400/25 bg-slate-950/70 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition"
                />
                {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
              </div>

              <button
                type="submit"
                className="glow-btn flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                {currentProfile ? 'Save Username' : 'Start Playing'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
