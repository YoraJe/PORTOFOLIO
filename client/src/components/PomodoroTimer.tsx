import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface PomodoroTimerProps {
  workDuration?: number; // in minutes
  breakDuration?: number; // in minutes
}

export default function PomodoroTimer({
  workDuration = 25,
  breakDuration = 5,
}: PomodoroTimerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkSession, setIsWorkSession] = useState(true);
  const [timeLeft, setTimeLeft] = useState(workDuration * 60);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Switch sessions
      if (isWorkSession) {
        setSessionsCompleted((prev) => prev + 1);
        setIsWorkSession(false);
        setTimeLeft(breakDuration * 60);
      } else {
        setIsWorkSession(true);
        setTimeLeft(workDuration * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, isWorkSession, workDuration, breakDuration]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = isWorkSession
    ? 1 - timeLeft / (workDuration * 60)
    : 1 - timeLeft / (breakDuration * 60);

  const handleReset = () => {
    setIsRunning(false);
    setIsWorkSession(true);
    setTimeLeft(workDuration * 60);
    setSessionsCompleted(0);
  };

  return (
    <motion.div
      className="w-full bg-card rounded-lg p-8 border border-border text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h3 className="text-lg font-display font-bold text-foreground mb-6">
        Pomodoro Timer
      </h3>

      {/* Session Type */}
      <motion.div
        className={`inline-block px-4 py-2 rounded-full font-semibold mb-6 ${
          isWorkSession
            ? 'bg-accent/20 text-accent'
            : 'bg-green-500/20 text-green-600 dark:text-green-400'
        }`}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {isWorkSession ? '🎯 Work Session' : '☕ Break Time'}
      </motion.div>

      {/* Timer Display */}
      <motion.div
        className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Circular Progress */}
        <svg className="absolute w-full h-full" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-background"
          />

          {/* Progress circle */}
          <motion.circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 90}`}
            strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress)}`}
            className={isWorkSession ? 'text-accent' : 'text-green-500'}
            strokeLinecap="round"
            initial={{ strokeDashoffset: `${2 * Math.PI * 90}` }}
            animate={{ strokeDashoffset: `${2 * Math.PI * 90 * (1 - progress)}` }}
            transition={{ duration: 0.5 }}
          />
        </svg>

        {/* Time Display */}
        <div className="text-center">
          <motion.div
            className="text-5xl font-display font-bold text-foreground"
            key={`${minutes}-${seconds}`}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </motion.div>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mb-6">
        <motion.button
          onClick={() => setIsRunning(!isRunning)}
          className={`p-3 rounded-lg transition-all ${
            isRunning
              ? 'bg-accent text-accent-foreground'
              : 'bg-accent/20 text-accent hover:bg-accent/30'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isRunning ? <Pause size={24} /> : <Play size={24} />}
        </motion.button>

        <motion.button
          onClick={handleReset}
          className="p-3 rounded-lg bg-background border border-border text-foreground hover:border-accent/50 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <RotateCcw size={24} />
        </motion.button>
      </div>

      {/* Sessions Completed */}
      <motion.div
        className="p-4 bg-background rounded-lg border border-border"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <p className="text-sm text-foreground/70 mb-2">Sessions Completed</p>
        <div className="flex justify-center gap-2">
          {Array.from({ length: Math.max(sessionsCompleted, 4) }).map((_, idx) => (
            <motion.div
              key={idx}
              className={`w-3 h-3 rounded-full ${
                idx < sessionsCompleted ? 'bg-accent' : 'bg-foreground/20'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            />
          ))}
        </div>
        <p className="text-lg font-bold text-accent mt-2">{sessionsCompleted}</p>
      </motion.div>
    </motion.div>
  );
}
