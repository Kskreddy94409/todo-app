import React from 'react';
import { Search, ListChecks, CheckCircle, Clock } from 'lucide-react';
import { clsx } from 'clsx';

export const FilterBar = ({ filter, setFilter, search, setSearch }) => {
  const filters = [
    { id: 'all', label: 'All', icon: <ListChecks size={18} /> },
    { id: 'pending', label: 'Pending', icon: <Clock size={18} /> },
    { id: 'completed', label: 'Completed', icon: <CheckCircle size={18} /> },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="input-field pl-10 h-11"
        />
      </div>

      <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl gap-1">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={clsx(
              "flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl transition-all duration-200 font-medium text-sm",
              filter === f.id
                ? "bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 shadow-sm ring-1 ring-slate-200 dark:ring-slate-600"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            )}
          >
            {f.icon}
            <span>{f.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
