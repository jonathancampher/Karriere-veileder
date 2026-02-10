'use client';

import { motion } from "framer-motion";

interface ProgressBarProps {
    progress: number; // 0 to 100
    label?: string;
}

export function ProgressBar({ progress, label }: ProgressBarProps) {
    return (
        <div className="w-full space-y-2">
            {label && (
                <div className="flex justify-between text-sm font-medium text-slate-500">
                    <span>{label}</span>
                    <span>{Math.round(progress)}%</span>
                </div>
            )}
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-indigo-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                />
            </div>
        </div>
    );
}
