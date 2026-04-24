import { motion } from 'framer-motion';
import { CheckCircle2, Smile, Clock } from 'lucide-react';
import { useState } from 'react';

interface BentoGridProps {
  internshipId: number;
}

export default function BentoGrid({ internshipId }: BentoGridProps) {
  const [pomodoroTime, setPomodoroTime] = useState(25);
  const [isRunning, setIsRunning] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-max">
      {/* Task Manager - Large card spanning 2 columns */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0 }}
        className="md:col-span-2 p-6 bg-background border border-border rounded-lg hover:border-accent smooth-transition"
      >
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 size={24} className="text-accent" />
          <h3 className="text-serif text-xl font-bold text-foreground">Tasks</h3>
        </div>

        <div className="space-y-3">
          {/* Sample tasks */}
          {[
            { title: 'Complete project proposal', completed: true },
            { title: 'Review code changes', completed: false },
            { title: 'Attend team meeting', completed: true },
          ].map((task, idx) => (
            <motion.div
              key={idx}
              className="flex items-center gap-3 p-3 bg-card rounded-lg"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <input
                type="checkbox"
                checked={task.completed}
                readOnly
                className="w-5 h-5 rounded border-border accent-accent cursor-pointer"
              />
              <span
                className={`flex-1 ${
                  task.completed
                    ? 'line-through text-foreground/50'
                    : 'text-foreground'
                }`}
              >
                {task.title}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.button
          className="mt-4 w-full py-2 px-4 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg font-medium smooth-transition"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add Task
        </motion.button>
      </motion.div>

      {/* Mood Tracker - Small card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-6 bg-background border border-border rounded-lg hover:border-accent smooth-transition"
      >
        <div className="flex items-center gap-2 mb-4">
          <Smile size={24} className="text-accent" />
          <h3 className="text-serif font-bold text-foreground">Mood</h3>
        </div>

        <div className="flex justify-around mb-4">
          {['😢', '😐', '🙂', '😊', '🤩'].map((emoji, idx) => (
            <motion.button
              key={idx}
              className="text-2xl hover:scale-125 smooth-transition"
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
            >
              {emoji}
            </motion.button>
          ))}
        </div>

        <p className="text-sm text-foreground/60 text-center">Today's mood</p>
      </motion.div>

      {/* Pomodoro Timer - Medium card spanning 2 rows */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="md:row-span-2 p-6 bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-lg"
      >
        <div className="flex items-center gap-2 mb-4">
          <Clock size={24} className="text-accent" />
          <h3 className="text-serif font-bold text-foreground">Pomodoro</h3>
        </div>

        <div className="flex flex-col items-center justify-center py-8">
          <motion.div
            className="text-6xl font-mono font-bold text-accent mb-6"
            animate={{
              scale: isRunning ? [1, 1.05, 1] : 1,
            }}
            transition={{
              duration: 1,
              repeat: isRunning ? Infinity : 0,
            }}
          >
            {String(Math.floor(pomodoroTime / 60)).padStart(2, '0')}:
            {String(pomodoroTime % 60).padStart(2, '0')}
          </motion.div>

          <div className="flex gap-3">
            <motion.button
              className="px-4 py-2 bg-accent text-accent-foreground rounded-lg font-medium smooth-transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRunning(!isRunning)}
            >
              {isRunning ? 'Pause' : 'Start'}
            </motion.button>
            <motion.button
              className="px-4 py-2 bg-foreground/10 text-foreground rounded-lg font-medium smooth-transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPomodoroTime(25 * 60)}
            >
              Reset
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Achievements - Large card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="md:col-span-2 p-6 bg-background border border-border rounded-lg hover:border-accent smooth-transition"
      >
        <h3 className="text-serif text-xl font-bold text-foreground mb-4">
          Key Achievements
        </h3>

        <div className="space-y-3">
          {[
            'Led successful project deployment',
            'Improved system performance by 40%',
            'Mentored 2 junior developers',
          ].map((achievement, idx) => (
            <motion.div
              key={idx}
              className="flex items-start gap-3 p-3 bg-card rounded-lg border-l-4 border-accent"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-accent font-bold mt-1">✓</span>
              <span className="text-foreground">{achievement}</span>
            </motion.div>
          ))}
        </div>

        <motion.button
          className="mt-4 w-full py-2 px-4 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg font-medium smooth-transition"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add Achievement
        </motion.button>
      </motion.div>
    </div>
  );
}
