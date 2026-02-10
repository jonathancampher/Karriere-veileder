'use client';
import { useState } from 'react';
import { useSessionStore } from "@/store/useSessionStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
    const router = useRouter();
    const resetSession = useSessionStore((state) => state.resetSession);
    const setStep = useSessionStore((state) => state.setStep);
    const setUserInfo = useSessionStore((state) => state.setUserInfo);

    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');

    const startTest = () => {
        if (!age || !gender) return;
        resetSession();
        setUserInfo(age, gender);
        setStep('big-five');
        router.push('/wizard');
    };

    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 text-slate-900">
            <div className="max-w-2xl w-full text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center justify-center p-3 mb-6 bg-indigo-100 rounded-full text-indigo-700">
                        <Sparkles className="w-6 h-6 mr-2" />
                        <span className="font-semibold">Din fremtid starter her</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-6">
                        Finn din vei
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-600 leading-relaxed mb-8">
                        Er du usikker på hva du skal velge? Ta vår karriereveileder som kombinerer personlighet, interesser og AI for å finne jobber og utdanninger som passer akkurat <i>deg</i>.
                    </p>

                    <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-indigo-100 shadow-sm mb-10 text-left space-y-6">
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-slate-800">Fortell litt om deg selv før vi starter</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="age" className="text-sm font-medium text-slate-700">Alder</label>
                                    <input
                                        type="number"
                                        id="age"
                                        value={age}
                                        onChange={(e) => setAge(e.target.value)}
                                        placeholder="Din alder (f.eks 16)"
                                        className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                                        min="13" max="99"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="gender" className="text-sm font-medium text-slate-700">Kjønn</label>
                                    <select
                                        id="gender"
                                        value={gender}
                                        onChange={(e) => setGender(e.target.value)}
                                        className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                                    >
                                        <option value="" disabled>Velg kjønn</option>
                                        <option value="Gutt">Gutt</option>
                                        <option value="Jente">Jente</option>
                                        <option value="Annet">Annet</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <hr className="border-indigo-100" />

                        <div className="space-y-4">
                            <div className="flex items-start">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-4">1</span>
                                <p className="text-slate-700 pt-1">Svar på spørsmål om hvem du er og hva du liker.</p>
                            </div>
                            <div className="flex items-start">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold mr-4">2</span>
                                <p className="text-slate-700 pt-1">Få dypere spørsmål tilpasset dine svar.</p>
                            </div>
                            <div className="flex items-start">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-bold mr-4">3</span>
                                <p className="text-slate-700 pt-1">Se dine styrker og få konkrete forslag til utdanning og jobb!</p>
                            </div>
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={startTest}
                        disabled={!age || !gender}
                        className={`group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 rounded-full shadow-lg ${age && gender
                            ? "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
                            : "bg-slate-300 cursor-not-allowed"
                            }`}
                    >
                        Start Veilederen
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </motion.button>

                    <p className="mt-6 text-sm text-slate-400">
                        Tar ca. 5-10 minutter • Ingen registrering nødvendig
                    </p>
                </motion.div>
            </div>
        </main>
    );
}
