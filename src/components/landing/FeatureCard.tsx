import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
    title: string;
    desc: string;
    icon: LucideIcon;
}

export const FeatureCard = ({ title, desc, icon: Icon }: FeatureCardProps) => {
    return (
        <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700 group h-full">
            <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                {desc}
            </p>
        </div>
    );
};
