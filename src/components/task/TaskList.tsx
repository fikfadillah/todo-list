import React from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useTaskStore } from '../../store/taskStore';
import { TaskItem } from './TaskItem';
import { cn } from '../../lib/utils';
import { Inbox } from 'lucide-react';

export const TaskList = () => {
    const { tasks, getFilteredTasks, reorderTasks, filter, sort } = useTaskStore();

    const filteredTasks = getFilteredTasks();
    const isDragEnabled = filter === 'all' && sort === 'createdAt' && !useTaskStore.getState().searchQuery;

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (active.id !== over?.id) {
            reorderTasks(active.id as string, over?.id as string);
        }
    };

    if (filteredTasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800">
                <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-full mb-4">
                    <Inbox className="w-8 h-8 text-indigo-500" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">No tasks found</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-sm">
                    {filter === 'all'
                        ? "You haven't created any tasks yet. Add one above to get started!"
                        : `No ${filter} tasks found. Try changing your filters.`}
                </p>
            </div>
        );
    }

    if (!isDragEnabled) {
        return (
            <div className="flex flex-col gap-3">
                {filteredTasks.map((task) => (
                    <TaskItem key={task.id} task={task} draggable={false} />
                ))}
            </div>
        );
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={filteredTasks.map(t => t.id)}
                strategy={verticalListSortingStrategy}
            >
                <div className="flex flex-col gap-3">
                    {filteredTasks.map((task) => (
                        <TaskItem key={task.id} task={task} />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    );
};
