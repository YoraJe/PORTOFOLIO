import { motion } from 'framer-motion';
import { useState } from 'react';
import { Plus, X, Check, Trash2 } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
}

interface TaskManagerProps {
  tasks?: Task[];
  onTasksChange?: (tasks: Task[]) => void;
  isEditable?: boolean;
}

export default function TaskManager({
  tasks: initialTasks = [],
  onTasksChange,
  isEditable = false,
}: TaskManagerProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [showForm, setShowForm] = useState(false);

  const handleAddTask = () => {
    if (newTask.trim()) {
      const task: Task = {
        id: Date.now().toString(),
        title: newTask,
        completed: false,
        priority: newPriority,
        dueDate: new Date().toISOString().split('T')[0],
      };
      const updatedTasks = [...tasks, task];
      setTasks(updatedTasks);
      onTasksChange?.(updatedTasks);
      setNewTask('');
      setNewPriority('medium');
      setShowForm(false);
    }
  };

  const handleToggleTask = (id: string) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    onTasksChange?.(updatedTasks);
  };

  const handleDeleteTask = (id: string) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    onTasksChange?.(updatedTasks);
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const completionRate = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const priorityColors = {
    low: 'bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-500/30',
    medium: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30',
    high: 'bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/30',
  };

  return (
    <motion.div
      className="w-full bg-card rounded-lg p-6 border border-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-display font-bold text-foreground">
          Daily Tasks
        </h3>
        {tasks.length > 0 && (
          <div className="flex items-center gap-2">
            <div className="text-sm font-semibold text-accent">
              {completedCount}/{tasks.length}
            </div>
            <div className="w-24 h-2 bg-background rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: `${completionRate}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Task List */}
      <div className="space-y-3 mb-6">
        {tasks.length === 0 ? (
          <motion.div
            className="text-center py-8 text-foreground/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-sm">No tasks yet. {isEditable && 'Add one to get started!'}</p>
          </motion.div>
        ) : (
          tasks.map((task, idx) => (
            <motion.div
              key={task.id}
              className="flex items-start gap-3 p-3 bg-background rounded-lg border border-border hover:border-accent/50 transition-colors group"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              {isEditable && (
                <motion.button
                  onClick={() => handleToggleTask(task.id)}
                  className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-accent border-accent'
                      : 'border-foreground/30 hover:border-accent'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {task.completed && <Check size={14} className="text-accent-foreground" />}
                </motion.button>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p
                    className={`text-sm font-semibold ${
                      task.completed
                        ? 'line-through text-foreground/50'
                        : 'text-foreground'
                    }`}
                  >
                    {task.title}
                  </p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full border ${priorityColors[task.priority]}`}
                  >
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                </div>
                {task.dueDate && (
                  <p className="text-xs text-foreground/60">
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </p>
                )}
              </div>

              {isEditable && (
                <motion.button
                  onClick={() => handleDeleteTask(task.id)}
                  className="flex-shrink-0 p-1 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Trash2 size={14} className="text-red-500" />
                </motion.button>
              )}
            </motion.div>
          ))
        )}
      </div>

      {/* Add Task Form */}
      {isEditable && (
        <>
          {!showForm ? (
            <motion.button
              onClick={() => setShowForm(true)}
              className="w-full py-2 px-4 border-2 border-dashed border-accent/50 rounded-lg text-accent hover:border-accent hover:bg-accent/5 transition-all flex items-center justify-center gap-2 font-semibold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Plus size={18} />
              Add Task
            </motion.button>
          ) : (
            <motion.div
              className="space-y-3 p-4 bg-background rounded-lg border border-border"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
            >
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Task title..."
                className="w-full px-3 py-2 bg-card border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
                autoFocus
              />

              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full px-3 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>

              <div className="flex gap-2">
                <motion.button
                  onClick={handleAddTask}
                  className="flex-1 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg transition-shadow"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Add
                </motion.button>
                <motion.button
                  onClick={() => {
                    setShowForm(false);
                    setNewTask('');
                  }}
                  className="flex-1 py-2 bg-background border border-border rounded-lg font-semibold hover:border-accent/50 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          )}
        </>
      )}
    </motion.div>
  );
}
