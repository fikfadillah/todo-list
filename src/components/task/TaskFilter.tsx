import React from 'react';
import { useTaskStore } from '../../store/taskStore';
import { cn } from '../../lib/utils';
import { Search, ListFilter, ArrowUpDown } from 'lucide-react';
import type { FilterType, SortType } from '../../types/task';

export const TaskFilter = () => {
    const { filter, sort, searchQuery, setFilter, setSort, setSearchQuery } = useTaskStore();

    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-soft border border-slate-200 dark:border-slate-800">

            {/* Search */}
            <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-400 dark:text-slate-200"
                />
            </div>

            <div className="flex flex-wrap items-center gap-3">
                {/* Filter Tabs */}
                <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={cn(
                                "px-4 py-1.5 text-sm font-medium rounded-lg capitalize transition-all",
                                filter === f
                                    ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Sort Dropdown */}
                <div className="relative group">
                    <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        <ArrowUpDown className="h-4 w-4" />
                        <span className="hidden sm:inline">Sort: {sort}</span>
                    </button>
                    <div className="absolute right-0 top-full mt-2 w-40 p-1 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                        {(['createdAt', 'dueDate', 'priority'] as SortType[]).map((s) => (
                            <button
                                key={s}
                                onClick={() => setSort(s)}
                                className={cn(
                                    "w-full text-left px-3 py-2 text-sm rounded-lg capitalize",
                                    sort === s
                                        ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                                )}
                            >
                                {s.replace(/([A-Z])/g, ' $1').trim()}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
