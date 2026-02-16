import React, { useMemo } from "react";
import { useTaskStore } from "../../store/taskStore";
import { cn } from "../../lib/utils";
import { CheckCircle2, Circle, ListChecks } from "lucide-react";

export const TaskStats = () => {
    const tasks = useTaskStore((state) => state.tasks);

    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter((t) => t.completed).length;
        const active = total - completed;
        const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
        return { total, completed, active, progress };
    }, [tasks]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <StatCard
                label="Total Tasks"
                value={stats.total}
                icon={<ListChecks className="w-5 h-5 text-indigo-500" />}
                color="bg-indigo-50 dark:bg-indigo-900/20"
            />
            <StatCard
                label="Active"
                value={stats.active}
                icon={<Circle className="w-5 h-5 text-amber-500" />}
                color="bg-amber-50 dark:bg-amber-900/20"
            />
            <StatCard
                label="Completed"
                value={stats.completed}
                icon={<CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                color="bg-emerald-50 dark:bg-emerald-900/20"
            />

            <div className="col-span-1 md:col-span-3 mt-2">
                <div className="flex justify-between text-sm text-slate-500 mb-1">
                    <span>Progress</span>
                    <span>{stats.progress}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-500 ease-out"
                        style={{ width: `${stats.progress}%` }}
                    />
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ label, value, icon, color }: any) => (
    <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
        <div className={cn("p-3 rounded-xl", color)}>
            {icon}
        </div>
    </div>
);
