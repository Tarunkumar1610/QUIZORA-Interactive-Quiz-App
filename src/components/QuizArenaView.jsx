import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle2, XCircle, ArrowRight, Flame, RotateCcw } from 'lucide-react';
import { getDifficultyMeta } from '../data/categories';
import { CategoryIcon } from './CategoryIcon';

export function QuizArenaView({ questions, category, difficulty, onFinish, onExit }) {
  const diffMeta = getDifficultyMeta(difficulty);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeLeft, setTimeLeft] = useState(diffMeta.timePerQuestion);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answers, setAnswers] = useState([]);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isLastQuestion = currentIndex === questions.length - 1;

  const lockAnswer = useCallback(
    (optionIndex, timedOut = false) => {
      if (isAnswered || !currentQuestion) return;

      const isCorrect = !timedOut && optionIndex === currentQuestion.correctIndex;
      const speedBonus = isCorrect
        ? Math.round((timeLeft / diffMeta.timePerQuestion) * diffMeta.speedBonusMax)
        : 0;
      const earned = isCorrect ? diffMeta.pointsPerQuestion + speedBonus : 0;

      setSelectedOption(timedOut ? -1 : optionIndex);
      setScore((prev) => prev + earned);
      setStreak((prev) => (isCorrect ? prev + 1 : 0));
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          question: currentQuestion.question,
          options: currentQuestion.options,
          correctIndex: currentQuestion.correctIndex,
          selectedIndex: timedOut ? -1 : optionIndex,
          isCorrect,
          timedOut,
          earned,
          explanation: currentQuestion.explanation,
        },
      ]);
    },
    [isAnswered, currentQuestion, timeLeft, diffMeta]
  );

  useEffect(() => {
    if (isAnswered) return;
    if (timeLeft <= 0) {
      lockAnswer(-1, true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isAnswered, lockAnswer]);

  const handleNext = () => {
    if (isLastQuestion) {
      const correctCount = answers.filter((a) => a.isCorrect).length;
      const accuracy = Math.round((correctCount / questions.length) * 100);
      onFinish({
        category,
        difficulty,
        score,
        correct: correctCount,
        total: questions.length,
        accuracy,
        answers,
      });
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setTimeLeft(diffMeta.timePerQuestion);
  };

  if (!currentQuestion) {
    return (
      <div className="glass-card mx-auto max-w-lg rounded-2xl p-8 text-center">
        <p className="text-slate-300">No questions available for this selection.</p>
        <button
          type="button"
          onClick={onExit}
          className="glow-btn mt-4 rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const timerPercent = (timeLeft / diffMeta.timePerQuestion) * 100;
  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100;
  const timerColor =
    timeLeft <= 4 ? 'bg-rose-500' : timeLeft <= 8 ? 'bg-amber-400' : 'bg-sky-400';

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-16">
      {/* Top Bar */}
      <div className="glass-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300 border border-sky-400/25">
              <CategoryIcon category={category} className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white">{category}</div>
              <div className="text-xs text-slate-400 capitalize">
                {diffMeta.label} • Question {currentIndex + 1} of {questions.length}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 rounded-full bg-slate-900/80 border border-sky-400/20 px-3 py-1 text-xs font-semibold text-amber-300">
              <Flame className="w-3.5 h-3.5" />
              {streak} streak
            </div>
            <div className="font-display text-lg font-bold text-sky-400">{score} pts</div>
            <button
              type="button"
              onClick={onExit}
              className="rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
              title="Exit to dashboard"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quiz Progress */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.25 }}
          className="glass-card rounded-3xl p-6 sm:p-8"
        >
          {/* Timer */}
          <div className="mb-6 flex items-center gap-3">
            <div
              className={`flex items-center gap-1.5 text-sm font-bold tabular-nums ${
                timeLeft <= 4 ? 'text-rose-400' : 'text-sky-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              {timeLeft}s
            </div>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-linear ${timerColor}`}
                style={{ width: `${timerPercent}%` }}
              />
            </div>
          </div>

          <h2 className="font-display text-xl font-bold text-white sm:text-2xl leading-snug">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="mt-6 grid gap-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;
              let stateStyle =
                'border-slate-700/80 bg-slate-900/60 text-slate-100 hover:border-sky-400/60 hover:bg-sky-500/10 cursor-pointer';

              if (isAnswered) {
                if (isCorrectOption) {
                  stateStyle = 'border-emerald-400 bg-emerald-500/15 text-emerald-100';
                } else if (isSelected && !isCorrectOption) {
                  stateStyle = 'border-rose-400 bg-rose-500/15 text-rose-100';
                } else {
                  stateStyle = 'border-slate-800 bg-slate-900/40 text-slate-500';
                }
              }

              const letter = String.fromCharCode(65 + idx);
              return (
                <button
                  key={option}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => lockAnswer(idx, false)}
                  className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left text-sm sm:text-base font-medium transition-all ${stateStyle}`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-950/60 text-xs font-bold text-sky-300 border border-white/10">
                      {letter}
                    </span>
                    <span>{option}</span>
                  </div>
                  {isAnswered && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                  )}
                  {isAnswered && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 shrink-0 text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation */}
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 rounded-2xl border p-4 sm:p-5 ${
                selectedOption === currentQuestion.correctIndex
                  ? 'border-emerald-400/35 bg-emerald-500/10'
                  : 'border-rose-400/35 bg-rose-500/10'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span
                  className={`text-sm font-bold ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'text-emerald-300'
                      : 'text-rose-300'
                  }`}
                >
                  {selectedOption === -1
                    ? 'Time’s up!'
                    : selectedOption === currentQuestion.correctIndex
                    ? 'Correct Answer!'
                    : 'Not quite right'}
                </span>
                <span className="text-xs font-semibold text-sky-300">
                  +{answers[answers.length - 1]?.earned || 0} pts
                </span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {currentQuestion.explanation}
              </p>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="glow-btn inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
                >
                  {isLastQuestion ? 'View Results' : 'Next Question'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
