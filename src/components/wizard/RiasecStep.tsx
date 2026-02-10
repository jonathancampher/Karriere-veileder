'use client';

import { useState } from 'react';
import { useSessionStore } from '@/store/useSessionStore';
import { RIASEC_QUESTIONS } from '@/lib/data/riasec-questions';
import { motion } from 'framer-motion';
import { ArrowRight, ThumbsUp, ThumbsDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Answer } from '@/lib/types';

export function RiasecStep() {
    const { addRiasecAnswer, riasecAnswers, setStep } = useSessionStore();
    const [localAnswers, setLocalAnswers] = useState<Record<string, number>>(() => {
        const initial: Record<string, number> = {};
        riasecAnswers.forEach(a => { initial[a.questionId] = a.value; });
        return initial;
    });

    const answeredCount = Object.keys(localAnswers).length;
    const isComplete = answeredCount === RIASEC_QUESTIONS.length;

    const handleSelect = (questionId: string, value: number) => {
        setLocalAnswers(prev => ({ ...prev, [questionId]: value }));
        const answer: Answer = { questionId, value };
        addRiasecAnswer(answer);
    };

    const handleNext = () => {
        if (isComplete) {
            setStep('adaptive');
            window.scrollTo(0, 0);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 pb-20">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-bold text-slate-900">Hva liker du å gjøre?</h2>
                <p className="text-slate-600">Tenk på om du ville likt aktiviteten, ikke om du har erfaring med den.</p>
            </div>

            <div className="space-y-4">
                {RIASEC_QUESTIONS.map((q, idx) => {
                    const currentVal = localAnswers[q.id];
                    return (
                        <motion.div
                            key={q.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.03 }}
                            className="bg-white p-4 sm:p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
                        >
                            <p className="text-lg font-medium text-slate-800 flex-1 text-center sm:text-left">{q.text}</p>

                            <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-400 font-medium mr-1 hidden sm:inline">Liker ikke</span>
                                {[1, 2, 3, 4, 5].map((val) => (
                                    <button
                                        key={val}
                                        onClick={() => handleSelect(q.id, val)}
                                        className={cn(
                                            "w-10 h-10 rounded-full border flex items-center justify-center transition-all",
                                            currentVal === val
                                                ? "bg-purple-600 border-purple-600 text-white font-bold shadow-md scale-110"
                                                : "bg-white border-slate-200 text-slate-500 hover:border-purple-300 hover:bg-purple-50"
                                        )}
                                        aria-label={`Rate ${val}`}
                                    >
                                        {val === 1 ? <ThumbsDown className="w-4 h-4" /> : val === 5 ? <ThumbsUp className="w-4 h-4" /> : val}
                                    </button>
                                ))}
                                <span className="text-xs text-slate-400 font-medium ml-1 hidden sm:inline">Liker godt</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-indigo-100 flex justify-center z-10">
                <button
                    onClick={handleNext}
                    disabled={!isComplete}
                    className={cn(
                        "flex items-center px-8 py-3 rounded-full font-semibold transition-all shadow-lg",
                        isComplete
                            ? "bg-purple-600 text-white hover:bg-purple-700 hover:scale-105"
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
