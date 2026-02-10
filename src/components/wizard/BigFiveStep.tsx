'use client';

import { useState } from 'react';
import { useSessionStore } from '@/store/useSessionStore';
import { BIG_FIVE_QUESTIONS } from '@/lib/data/personality-questions';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Answer } from '@/lib/types';

export function BigFiveStep() {
    const { addBigFiveAnswer, bigFiveAnswers, setStep } = useSessionStore();
    const [localAnswers, setLocalAnswers] = useState<Record<string, number>>(() => {
        // Initialize with existing answers if any
        const initial: Record<string, number> = {};
        bigFiveAnswers.forEach(a => { initial[a.questionId] = a.value; });
        return initial;
    });

    // Calculate progress within this step
    const answeredCount = Object.keys(localAnswers).length;


    const handleSelect = (questionId: string, value: number) => {
        setLocalAnswers(prev => ({ ...prev, [questionId]: value }));
        const answer: Answer = { questionId, value };
        addBigFiveAnswer(answer);
    };

    const isComplete = answeredCount === BIG_FIVE_QUESTIONS.length;

    const handleNext = () => {
        if (isComplete) {
            setStep('riasec');
            window.scrollTo(0, 0);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 pb-20">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-bold text-slate-900">Hvem er du?</h2>
                <p className="text-slate-600">Svar så ærlig du kan på påstandene under.</p>
            </div>

            <div className="space-y-6">
                {BIG_FIVE_QUESTIONS.map((q, idx) => (
                    <motion.div
                        key={q.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm"
                    >
                        <p className="text-lg font-medium text-slate-800 mb-4">{q.text}</p>
                        <div className="flex flex-col sm:flex-row justify-between gap-3 text-sm text-slate-500">
                            <span className="hidden sm:inline-block w-20 text-right">Uenig</span>
                            <div className="flex justify-between flex-1 gap-2">
                                {[1, 2, 3, 4, 5].map((val) => {
                                    const isSelected = localAnswers[q.id] === val;
                                    return (
                                        <button
                                            key={val}
                                            onClick={() => handleSelect(q.id, val)}
                                            className={cn(
                                                "w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center transition-all",
                                                isSelected
                                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-bold scale-110"
                                                    : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-600"
                                            )}
                                            aria-label={`Score ${val}`}
                                        >
                                            {val}
                                        </button>
                                    );
                                })}
                            </div>
                            <span className="hidden sm:inline-block w-20">Enig</span>
                        </div>
                        <div className="flex justify-between sm:hidden mt-2 text-xs text-slate-400">
                            <span>Uenig</span>
                            <span>Enig</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-indigo-100 flex justify-center z-10">
                <button
                    onClick={handleNext}
                    disabled={!isComplete}
                    className={cn(
                        "flex items-center px-8 py-3 rounded-full font-semibold transition-all shadow-lg",
                        isComplete
                            ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105"
                            : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    )}
                >
                    Neste steg
                    <ArrowRight className="ml-2 w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
