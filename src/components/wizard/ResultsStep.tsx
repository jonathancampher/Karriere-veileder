'use client';

import { useEffect, useState } from 'react';
import { useSessionStore } from '@/store/useSessionStore';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, RefreshCw, Star, Sparkles } from 'lucide-react';


interface ResultData {
    analysis: string;
    careers: { title: string; description: string; matchScore: number }[];
    education: { title: string; description: string }[];
}

export function ResultsStep() {
    const {
        bigFiveAnswers,
        riasecAnswers,
        adaptiveAnswers,
        resetSession
    } = useSessionStore();

    const [data, setData] = useState<ResultData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const bigFiveData = bigFiveAnswers.reduce((acc, a) => ({ ...acc, [a.questionId]: a.value }), {});
                const riasecData = riasecAnswers.reduce((acc, a) => ({ ...acc, [a.questionId]: a.value }), {});

                const res = await fetch('/api/generate-results', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        bigFive: bigFiveData,
                        riasec: riasecData,
                        adaptiveAnswers
                    }),
                });

                if (!res.ok) throw new Error('Failed to generate results');
                const resultData = await res.json();
                setData(resultData);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [bigFiveAnswers, riasecAnswers, adaptiveAnswers]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
                <div className="relative w-20 h-20">
                    <div className="absolute inset-0 rounded-full border-4 border-indigo-100"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-t-indigo-600 animate-spin"></div>
                    <Sparkles className="absolute inset-0 m-auto text-indigo-400 w-8 h-8 animate-pulse" />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Genererer din karriereprofil</h3>
                    <p className="text-slate-500">Analyserer personlighet, interesser og dine svar...</p>
                </div>
            </div>
        );
    }

    if (!data) return <div className="text-center p-10 text-red-500">Noe gikk galt. Prøv igjen.</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-10 pb-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl"
            >
                <h2 className="text-3xl font-bold mb-4 flex items-center">
                    <Sparkles className="mr-3 w-8 h-8 text-yellow-300" />
                    Din Analyse
                </h2>
                <p className="text-lg leading-relaxed text-indigo-50">{data.analysis}</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-4"
                >
                    <h3 className="text-xl font-bold text-slate-800 flex items-center">
                        <Briefcase className="mr-2 text-indigo-600" />
                        Anbefalte Jobber
                    </h3>
                    {data.careers.map((job, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-lg text-slate-900">{job.title}</h4>
                                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold flex items-center">
                                    <Star className="w-3 h-3 mr-1 fill-current" />
                                    {job.matchScore}% match
                                </span>
                            </div>
                            <p className="text-slate-600 text-sm">{job.description}</p>
                        </div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-4"
                >
                    <h3 className="text-xl font-bold text-slate-800 flex items-center">
                        <GraduationCap className="mr-2 text-purple-600" />
                        Studievalg
                    </h3>
                    {data.education.map((edu, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <h4 className="font-bold text-lg text-slate-900 mb-2">{edu.title}</h4>
                            <p className="text-slate-600 text-sm">{edu.description}</p>
                        </div>
                    ))}
                </motion.div>
            </div>

            <div className="flex justify-center pt-8">
                <button
                    onClick={() => { resetSession(); window.location.href = '/'; }}
                    className="flex items-center px-6 py-3 bg-slate-100 text-slate-600 rounded-full font-semibold hover:bg-slate-200 transition-colors"
                >
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Ta testen på nytt
                </button>
            </div>
        </div>
    );
}
