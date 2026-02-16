import React, { memo, useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Task } from '../../types/task';
import { useTaskStore } from '../../store/taskStore';
import { cn, formatDate, getPriorityColor } from '../../lib/utils';
import { Trash2, GripVertical, Calendar, Pencil, Check, X, Tag } from 'lucide-react';

interface TaskItemProps {
    task: Task;
    draggable?: boolean;
}

export const TaskItem = memo(({ task, draggable = true }: TaskItemProps) => {
    const { toggleComplete, deleteTask, updateTask } = useTaskStore();
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(task.title);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const handleSave = () => {
        if (editedTitle.trim() && editedTitle !== task.title) {
            updateTask(task.id, { title: editedTitle });
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSave();
        if (e.key === 'Escape') {
            setEditedTitle(task.title);
            setIsEditing(false);
        }
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={cn(
                "group relative flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all",
                task.completed && "bg-slate-50 dark:bg-slate-900/50 opacity-75 grayscale-[0.5]"
            )}
        >
            {/* Drag Handle */}
            {draggable && (
                <button
                    className="touch-none cursor-grab active:cursor-grabbing text-slate-300 hover:text-indigo-400 p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    {...attributes}
                    {...listeners}
                >
                    <GripVertical className="w-5 h-5" />
                </button>
            )}

            {/* Checkbox */}
            <button
                onClick={() => toggleComplete(task.id)}
                className={cn(
                    "flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center",
                    task.completed
                        ? "bg-indigo-500 border-indigo-500 text-white"
                        : "border-slate-300 text-transparent hover:border-indigo-400"
                )}
            >
                <Check className="w-3.5 h-3.5" strokeWidth={3} />
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
                {isEditing ? (
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={editedTitle}
                            onChange={(e) => setEditedTitle(e.target.value)}
                            onBlur={handleSave}
                            onKeyDown={handleKeyDown}
                            autoFocus
                            className="w-full bg-transparent text-lg font-medium outline-none border-b-2 border-indigo-500 pb-1"
                        />
                    </div>
                ) : (
                    <div className="flex flex-col gap-1">
                        <h4
                            className={cn(
                                "text-lg font-medium text-slate-800 dark:text-slate-100 truncate cursor-pointer",
                                task.completed && "line-through text-slate-400"
                            )}
                            onDoubleClick={() => setIsEditing(true)}
                        >
                            {task.title}
                        </h4>
                        {task.description && (
                            <p className="text-sm text-slate-500 truncate">{task.description}</p>
                        )}

                        <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-slate-500 pb-1">
                            {/* Priority Badge */}
                            <span className={cn("px-2 py-0.5 rounded-md font-semibold capitalize", getPriorityColor(task.priority))}>
                                {task.priority}
                            </span>

                            {/* Due Date */}
                            {task.dueDate && (
                                <span className={cn("flex items-center gap-1",
                                    new Date(task.dueDate) < new Date() && !task.completed ? "text-red-500 font-medium" : ""
                                )}>
                                    <Calendar className="w-3 h-3" />
                                    {formatDate(task.dueDate)}
                                </span>
                            )}

                            {/* Category */}
                            {task.category && (
                                <span className="flex items-center gap-1 text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                                    <Tag className="w-3 h-3" />
                                    {task.category}
                                </span>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="p-2 text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    title="Edit"
                >
                    <Pencil className="w-4 h-4" />
                </button>
                <button
                    onClick={() => deleteTask(task.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    title="Delete"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
});
