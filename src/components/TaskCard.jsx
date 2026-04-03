import React, { useState, useRef, useEffect } from 'react';
import { Trash2, Edit3, Check, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export const TaskCard = ({ task, onToggleComplete, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleEdit = () => {
    if (editText.trim() && editText.trim() !== task.text) {
      onEdit(task.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleEdit();
    if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.01 }}
      className={clsx(
        "glass-card p-4 flex items-center gap-4 group transition-all duration-300",
        task.completed && "opacity-60 bg-slate-50 dark:bg-slate-900/50"
      )}
    >
      {/* Complete Button */}
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={() => onToggleComplete(task.id)}
        className={clsx(
          "h-6 w-6 rounded-lg flex items-center justify-center transition-all duration-300 border-2",
          task.completed
            ? "bg-emerald-500 border-emerald-500 text-white"
            : "border-slate-300 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-500"
        )}
      >
        {task.completed && <Check size={14} strokeWidth={3} />}
      </motion.button>

      {/* Task Content */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleEdit}
              className="w-full bg-transparent border-b-2 border-primary-500 outline-none py-1 -mb-0.5 font-medium dark:text-white"
            />
          </div>
        ) : (
          <div className="flex flex-col">
            <p
              className={clsx(
                "font-medium truncate transition-all duration-300",
                task.completed ? "line-through text-slate-400 dark:text-slate-500" : "text-slate-700 dark:text-slate-200"
              )}
            >
              {task.text}
            </p>
            <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500 mt-1">
              <Calendar size={10} />
              {new Date(task.createdAt).toLocaleDateString()} at {new Date(task.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => setIsEditing(true)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
        >
          <Edit3 size={16} />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </motion.div>
  );
};
