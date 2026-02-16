import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Task, Priority, FilterType, SortType } from '../types/task';
import { arrayMove } from '@dnd-kit/sortable';

interface TaskState {
    tasks: Task[];
    filter: FilterType;
    sort: SortType;
    searchQuery: string;
    isDarkMode: boolean; // Add global dark mode state? Or manage separately. Let's keep simpler stores separate or combined?
    // Let's keep theme separate or rely on document class mainly.

    // Actions
    addTask: (title: string, priority: Priority, category?: string, description?: string, dueDate?: string) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    toggleComplete: (id: string) => void;
    setFilter: (filter: FilterType) => void;
    setSort: (sort: SortType) => void;
    setSearchQuery: (query: string) => void;
    reorderTasks: (activeId: string, overId: string) => void;
    getFilteredTasks: () => Task[];
}

export const useTaskStore = create<TaskState>()(
    persist(
        (set, get) => ({
            tasks: [],
            filter: 'all',
            sort: 'createdAt',
            searchQuery: '',
            isDarkMode: false,

            addTask: (title, priority, category, description, dueDate) => {
                const newTask: Task = {
                    id: uuidv4(),
                    title,
                    priority,
                    category,
                    description,
                    dueDate,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    completed: false,
                    // order: get().tasks.length, // simple ordering logic, but dnd might need more
                };
                set((state) => ({ tasks: [newTask, ...state.tasks] }));
            },

            updateTask: (id, updates) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, ...updates, updatedAt: new Date().toISOString() } : task
                    ),
                }));
            },

            deleteTask: (id) => {
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),
                }));
            },

            toggleComplete: (id) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() } : task
                    ),
                }));
            },

            setFilter: (filter) => set({ filter }),
            setSort: (sort) => set({ sort }),
            setSearchQuery: (query) => set({ searchQuery: query }),

            reorderTasks: (activeId, overId) => {
                set((state) => {
                    const oldIndex = state.tasks.findIndex((task) => task.id === activeId);
                    const newIndex = state.tasks.findIndex((task) => task.id === overId);
                    if (oldIndex !== -1 && newIndex !== -1) {
                        return { tasks: arrayMove(state.tasks, oldIndex, newIndex) };
                    }
                    return state;
                });
            },

            getFilteredTasks: () => {
                const { tasks, filter, sort, searchQuery } = get();

                let result = tasks;

                // Filter
                if (filter === 'active') {
                    result = result.filter(t => !t.completed);
                } else if (filter === 'completed') {
                    result = result.filter(t => t.completed);
                }

                // Search
                if (searchQuery.trim()) {
                    const lowerQuery = searchQuery.toLowerCase();
                    result = result.filter(t =>
                        t.title.toLowerCase().includes(lowerQuery) ||
                        (t.description && t.description.toLowerCase().includes(lowerQuery)) ||
                        (t.category && t.category.toLowerCase().includes(lowerQuery))
                    );
                }

                // Sort
                result = [...result].sort((a, b) => { // Create a copy first
                    if (sort === 'dueDate') {
                        if (!a.dueDate) return 1;
                        if (!b.dueDate) return -1;
                        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
                    } else if (sort === 'priority') {
                        const priorityMap = { high: 3, medium: 2, low: 1 };
                        return priorityMap[b.priority] - priorityMap[a.priority];
                    } else { // createdAt
                        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                    }
                });

                return result;
            }

        }),
        {
            name: 'task-storage',
            storage: createJSONStorage(() => (typeof window !== 'undefined' ? localStorage : {
                getItem: () => null,
                setItem: () => { },
                removeItem: () => { },
            })),
            skipHydration: true, // Important for SSR to avoid hydration mismatch
        }
    )
);
