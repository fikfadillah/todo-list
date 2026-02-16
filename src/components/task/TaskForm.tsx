import React, { useState } from 'react';
import { useTaskStore } from '../../store/taskStore';
import { cn, getPriorityColor } from '../../lib/utils';
import { Plus, Calendar, Tag, AlertCircle, X } from 'lucide-react';
import type { Priority } from '../../types/task';

export const TaskForm = () => {
    const addTask = useTaskStore((state) => state.addTask);
    const [isOpen, setIsOpen] = useState(false);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<Priority>('medium');
    const [category, setCategory] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        addTask(title, priority, category, description, dueDate);

        // Reset
        setTitle('');
        setDescription('');
        setPriority('medium');
        setCategory('');
        setDueDate('');
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full py-3 px-4 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-medium rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2 group"
            >
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                Add New Task
            </button>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-soft border border-indigo-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">New Task</h3>
                <button type="button" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="space-y-4">
                <div>
                    <input
                        type="text"
                        placeholder="What needs to be done?"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 text-lg font-medium border-b-2 border-slate-100 dark:border-slate-800 focus:border-indigo-500 bg-transparent outline-none placeholder:text-slate-300 dark:placeholder:text-slate-600 transition-colors"
                        autoFocus
                    />
                </div>

                <div>
                    <textarea
                        placeholder="Description (optional)"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 rounded-lg focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 outline-none resize-none"
                        rows={2}
                    />
                </div>

                <div className="flex flex-wrap gap-3">
                    {/* Priority */}
                    {/* Priority */}
                    <div className={cn("flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors duration-200", getPriorityColor(priority))}>
                        <AlertCircle className="w-4 h-4" />
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value as Priority)}
                            className="bg-transparent text-sm font-semibold outline-none cursor-pointer w-full"
                        >
                            <option value="low" className="text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800">Low Priority</option>
                            <option value="medium" className="text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800">Medium Priority</option>
                            <option value="high" className="text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800">High Priority</option>
                        </select>
                    </div>

                    {/* Due Date */}
                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-700 hover:border-indigo-200 transition-colors relative group">
                        <Calendar className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="bg-transparent text-sm text-slate-600 dark:text-slate-300 outline-none cursor-pointer w-full"
                        />
                    </div>

                    {/* Category */}
                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-700 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 dark:focus-within:ring-indigo-900/20">
                        <Tag className="w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="bg-transparent text-sm text-slate-600 dark:text-slate-300 outline-none w-24 placeholder:text-slate-400"
                            list="category-suggestions"
                        />
                        <datalist id="category-suggestions">
                            <option value="Work" />
                            <option value="Personal" />
                            <option value="Shopping" />
                        </datalist>
                    </div>
                </div>

                <div className="flex justify-end pt-2">
                    <button
                        type="submit"
                        disabled={!title.trim()}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-indigo-200 dark:shadow-none"
                    >
                        Create Task
                    </button>
                </div>
            </div>
        </form>
    );
};
