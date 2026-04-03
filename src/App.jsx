import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalStorage } from './hooks/useLocalStorage';
import { TaskInput } from './components/TaskInput';
import { FilterBar } from './components/FilterBar';
import { TaskCard } from './components/TaskCard';
import { ThemeToggle } from './components/ThemeToggle';
import { CheckCircle2, LayoutGrid, Sparkles } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useLocalStorage('todo-tasks', []);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const filteredTasks = useMemo(() => {
    return tasks
      .filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
      })
      .filter(task => 
        task.text.toLowerCase().includes(search.toLowerCase())
      );
  }, [tasks, filter, search]);

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto space-y-8">
        {/* Header Section */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary-600 rounded-2xl shadow-lg shadow-primary-500/30">
              <CheckCircle2 className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Stay Productive</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Manage your daily tasks with ease</p>
            </div>
          </div>
          <ThemeToggle />
        </header>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total', value: stats.total, color: 'text-primary-600' },
            { label: 'Pending', value: stats.pending, color: 'text-amber-500' },
            { label: 'Done', value: stats.completed, color: 'text-emerald-500' },
          ].map((stat, idx) => (
            <div key={idx} className="glass-card p-4 flex flex-col items-center">
              <span className={`text-xl font-bold ${stat.color}`}>{stat.value}</span>
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500 mt-1">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Action Section */}
        <div className="space-y-6">
          <TaskInput onAddTask={addTask} />
          <FilterBar 
            filter={filter} 
            setFilter={setFilter} 
            search={search} 
            setSearch={setSearch} 
          />
        </div>

        {/* Tasks List */}
        <div className="space-y-3 min-h-[300px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleComplete={toggleComplete}
                  onDelete={deleteTask}
                  onEdit={editTask}
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 text-slate-400 dark:text-slate-500 space-y-4"
              >
                <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-full text-slate-300 dark:text-slate-800">
                  <Sparkles size={48} strokeWidth={1} />
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-slate-500 dark:text-slate-300">All clear!</p>
                  <p className="text-sm">No tasks found matching your criteria.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-slate-400 dark:text-slate-500 text-xs font-semibold uppercase tracking-[0.2em]">
            Built with React & Tailwind
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
