'use client';

import { useEffect, useState } from 'react';
import { useSessionStore } from '@/store/useSessionStore';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, MessageSquare, List, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdaptiveQuestion } from '@/lib/types';


export function AdaptiveStep() {
    const {
        bigFiveAnswers,
        riasecAnswers,
        adaptiveQuestions,
        setAdaptiveQuestions,
        setAdaptiveAnswer,
        adaptiveAnswers,
        setStep,
        calculateScores,
        bigFiveScores,
        riasecScores
    } = useSessionStore();

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchQuestions = async () => {
            if (adaptiveQuestions.length > 0) return; // Already loaded

            setIsLoading(true);
            try {
                // Determine scores first (synchronous now)
                calculateScores();

                // We need to wait a tick for state to update if we dependent on it immediately, 
                // but since we are inside the component, we can use the latest state if we grab it from store,
                // or we can pass the calculated data directly. 
                // However, calculateScores updates the store. 
                // Let's grab the raw answers to send to API, plus score context if we want.
                // The API route currently expects bigFive and riasec objects (scores or answers).
                // Let's pass the computed scores if available, otherwise raw answers.
                // Actually, the API route expects: bigFive (scores), riasec (scores), age, gender

                // Let's retrieve fresh state after calculation
                const store = useSessionStore.getState();
                const bigFiveData = store.bigFiveScores || {};
                const riasecData = store.riasecScores || {};

                const res = await fetch('/api/generate-questions', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        bigFive: bigFiveData,
                        riasec: riasecData,
                        age: "Ukjent", // TODO: Get from store if available
                        gender: "Ukjent"
                    }),
                });

                if (!res.ok) throw new Error('Failed to generate questions');

                const data = await res.json();
                setAdaptiveQuestions(data.questions);
            } catch (err) {
                console.error(err);
                setError('Kunne ikke generere spørsmål. Prøv igjen senere.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchQuestions();
    }, [adaptiveQuestions.length, calculateScores, setAdaptiveQuestions]);

    const handleAnswerChange = (questionId: string, value: string) => {
        setAdaptiveAnswer(questionId, value);
    };

    const isComplete = adaptiveQuestions.length > 0 &&
        adaptiveQuestions.every(q => adaptiveAnswers[q.id] && adaptiveAnswers[q.id].toString().trim().length > 0);

    const handleNext = () => {
        if (isComplete) {
            setStep('results');
            window.scrollTo(0, 0);
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                <h3 className="text-xl font-semibold text-slate-800">Analyserer profilen din...</h3>
                <p className="text-slate-500 max-w-md">
                    Vi bruker kunstig intelligens for å finne de beste oppfølgingsspørsmålene basert på dine svar.
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-4 space-y-6 text-center">
                <div className="bg-red-50 p-6 rounded-xl border border-red-100 max-w-md w-full">
                    <h3 className="text-lg font-bold text-red-700 mb-2">Noe gikk galt</h3>
                    <p className="text-red-600 mb-4">{error}</p>
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => window.location.reload()}
                            className="w-full px-4 py-2 bg-white border border-red-200 text-red-700 rounded-lg hover:bg-red-50 font-medium transition-colors"
                        >
                            Prøv på nytt
                        </button>
                        <button
                            onClick={() => setStep('results')}
                            className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition-colors"
                        >
                            Hopp over dette steget
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Helper to render question input based on type
    const renderQuestionInput = (q: AdaptiveQuestion) => {
        const currentAnswer = adaptiveAnswers[q.id] || '';

        switch (q.type) {
            case 'likert':
                return (
                    <div className="flex justify-between items-center bg-slate-50 p-4 rounded-lg">
                        <span className="text-sm text-slate-500 font-medium">Uenig</span>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((val) => (
                                <button
                                    key={val}
                                    onClick={() => handleAnswerChange(q.id, val.toString())}
                                    className={cn(
                                        "w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all",
                                        currentAnswer === val.toString()
                                            ? "border-indigo-600 bg-indigo-600 text-white font-bold scale-110"
                                            : "border-slate-200 bg-white hover:border-indigo-300 text-slate-600"
                                    )}
                                >
                                    {val}
                                </button>
                            ))}
                        </div>
                        <span className="text-sm text-slate-500 font-medium">Enig</span>
                    </div>
                );
            case 'multiple':
                return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {q.options?.map((opt) => (
                            <button
                                key={opt}
                                onClick={() => handleAnswerChange(q.id, opt)}
                                className={cn(
                                    "p-3 rounded-lg border text-left transition-all",
                                    currentAnswer === opt
                                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium ring-1 ring-indigo-600"
                                        : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700"
                                )}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                );
            case 'open':
            default:
                return (
                    <textarea
                        value={currentAnswer}
                        onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        placeholder="Skriv svaret ditt her..."
                        className="w-full min-h-[100px] p-4 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none text-slate-700"
                    />
                );
        }
    };

    const renderIcon = (type: string) => {
        switch (type) {
            case 'likert': return <Star className="w-5 h-5 text-indigo-500" />;
            case 'multiple': return <List className="w-5 h-5 text-indigo-500" />;
            case 'open': return <MessageSquare className="w-5 h-5 text-indigo-500" />;
            default: return <MessageSquare className="w-5 h-5 text-indigo-500" />;
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 pb-20">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-bold text-slate-900">Vi vil gjerne vite litt mer</h2>
                <p className="text-slate-600">Her er noen spørsmål spesielt valgt ut for deg.</p>
            </div>

            <div className="space-y-6">
                {adaptiveQuestions.map((q, idx) => (
                    <motion.div
                        key={q.id || idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-4"
                    >
                        <div className="flex items-start gap-3">
                            <div className="mt-1 flex-shrink-0">{renderIcon(q.type)}</div>
                            <div className="space-y-1">
                                {q.category && (
                                    <span className="text-xs font-semibold tracking-wider text-indigo-500 uppercase bg-indigo-50 px-2 py-1 rounded-sm">
                                        {q.category}
                                    </span>
                                )}
                                <label className="text-lg font-medium text-slate-800 block">
                                    {q.text}
                                </label>
                            </div>
                        </div>

                        {renderQuestionInput(q)}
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
                            ? "bg-pink-600 text-white hover:bg-pink-700 hover:scale-105"
                            : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    )}
                >
                    Se resultater
                    <ArrowRight className="ml-2 w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
