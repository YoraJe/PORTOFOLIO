import { motion } from 'framer-motion';
import { useState } from 'react';

interface MoodEntry {
  date: string;
  mood: number; // 1-5
  note?: string;
}

interface MoodTrackerProps {
  onMoodSelect?: (mood: number, note: string) => void;
  recentMoods?: MoodEntry[];
}

const moods = [
  { value: 1, emoji: '😢', label: 'Struggling', color: '#ef4444' },
  { value: 2, emoji: '😕', label: 'Difficult', color: '#f97316' },
  { value: 3, emoji: '😐', label: 'Neutral', color: '#eab308' },
  { value: 4, emoji: '🙂', label: 'Good', color: '#84cc16' },
  { value: 5, emoji: '😄', label: 'Excellent', color: '#22c55e' },
];

export default function MoodTracker({ onMoodSelect, recentMoods = [] }: MoodTrackerProps) {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');

  const handleMoodSelect = (moodValue: number) => {
    setSelectedMood(moodValue);
  };

  const handleSubmit = () => {
    if (selectedMood !== null) {
      onMoodSelect?.(selectedMood, note);
      setSelectedMood(null);
      setNote('');
    }
  };

  return (
    <motion.div
      className="w-full bg-card rounded-lg p-6 border border-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h3 className="text-lg font-display font-bold text-foreground mb-6">
        How are you feeling today?
      </h3>

      {/* Mood Selection */}
      <div className="flex justify-between gap-3 mb-6">
        {moods.map((mood) => (
          <motion.button
            key={mood.value}
            onClick={() => handleMoodSelect(mood.value)}
            className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all ${
              selectedMood === mood.value
                ? 'bg-accent/20 border-2 border-accent'
                : 'bg-background border border-border hover:border-accent/50'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-3xl">{mood.emoji}</span>
            <span className="text-xs font-semibold text-foreground text-center">
              {mood.label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Note Input */}
      {selectedMood !== null && (
        <motion.div
          className="mb-6 space-y-3"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note (optional)..."
            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 resize-none"
            rows={2}
          />
          <motion.button
            onClick={handleSubmit}
            className="w-full py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Save Mood
          </motion.button>
        </motion.div>
      )}

      {/* Recent Moods */}
      {recentMoods.length > 0 && (
        <motion.div
          className="pt-6 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-foreground mb-4">Recent Moods</p>
          <div className="space-y-2">
            {recentMoods.slice(0, 5).map((entry, idx) => {
              const mood = moods.find((m) => m.value === entry.mood);
              return (
                <motion.div
                  key={idx}
                  className="flex items-center justify-between p-2 bg-background rounded-lg"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{mood?.emoji}</span>
                    <span className="text-sm text-foreground/70">
                      {new Date(entry.date).toLocaleDateString()}
                    </span>
                  </div>
                  {entry.note && (
                    <span className="text-xs text-foreground/60 truncate max-w-xs">
                      {entry.note}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
