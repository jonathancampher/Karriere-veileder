import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Answer, BigFiveDimension, RiasecType, Step, AdaptiveQuestion } from '@/lib/types';
import { BIG_FIVE_QUESTIONS } from '@/lib/data/personality-questions';
import { RIASEC_QUESTIONS } from '@/lib/data/riasec-questions';

interface SessionState {
    // User Info
    age: string;
    gender: string;

    currentStep: Step;
    bigFiveAnswers: Answer[];
    riasecAnswers: Answer[];
    adaptiveAnswers: Record<string, string>;
    adaptiveQuestions: AdaptiveQuestion[];

    // Computed scores
    bigFiveScores: Record<BigFiveDimension, number> | null;
    riasecScores: Record<RiasecType, number> | null;
    riasecTop3: RiasecType[];

    // Actions
    setUserInfo: (age: string, gender: string) => void;
    setStep: (step: Step) => void;
    addBigFiveAnswer: (answer: Answer) => void;
    addRiasecAnswer: (answer: Answer) => void;
    setAdaptiveQuestions: (questions: AdaptiveQuestion[]) => void;
    setAdaptiveAnswer: (questionId: string, answer: string) => void;
    calculateScores: () => void;
    resetSession: () => void;
}

export const useSessionStore = create<SessionState>()(
    persist(
        (set, get) => ({
            age: '',
            gender: '',
            currentStep: 'welcome',
            bigFiveAnswers: [],
            riasecAnswers: [],
            adaptiveQuestions: [],
            adaptiveAnswers: {},
            bigFiveScores: null,
            riasecScores: null,
            riasecTop3: [],

            setUserInfo: (age, gender) => set({ age, gender }),

            setStep: (step) => set({ currentStep: step }),

            addBigFiveAnswer: (answer) => set((state) => {
                // Remove existing answer for this question if any
                const filtered = state.bigFiveAnswers.filter((a: Answer) => a.questionId !== answer.questionId);
                return { bigFiveAnswers: [...filtered, answer] };
            }),

            addRiasecAnswer: (answer) => set((state) => {
                const filtered = state.riasecAnswers.filter(a => a.questionId !== answer.questionId);
                return { riasecAnswers: [...filtered, answer] };
            }),

            setAdaptiveQuestions: (questions) => set({ adaptiveQuestions: questions }),

            setAdaptiveAnswer: (question, answer) => set((state) => ({
                adaptiveAnswers: { ...state.adaptiveAnswers, [question]: answer }
            })),

            calculateScores: () => {
                const state = get();
                const { bigFiveAnswers, riasecAnswers } = state;

                // Big Five Scoring
                const bigFiveScores: Record<BigFiveDimension, number> = {
                    'Openness': 0, 'Conscientiousness': 0, 'Extraversion': 0, 'Agreeableness': 0, 'Neuroticism': 0, 'Honesty-Humility': 0
                };
                const bigFiveCounts: Record<BigFiveDimension, number> = {
                    'Openness': 0, 'Conscientiousness': 0, 'Extraversion': 0, 'Agreeableness': 0, 'Neuroticism': 0, 'Honesty-Humility': 0
                };

                bigFiveAnswers.forEach((ans: Answer) => {
                    const question = BIG_FIVE_QUESTIONS.find(q => q.id === ans.questionId);
                    if (question) {
                        let val = ans.value;
                        if (question.keyed === 'minus') {
                            val = 6 - val; // Reverse score 1->5, 5->1
                        }
                        bigFiveScores[question.category as BigFiveDimension] += val;
                        bigFiveCounts[question.category as BigFiveDimension]++;
                    }
                });

                // Normalize to 1-5 scale
                (Object.keys(bigFiveScores) as BigFiveDimension[]).forEach(dim => {
                    if (bigFiveCounts[dim] > 0) {
                        bigFiveScores[dim] = Number((bigFiveScores[dim] / bigFiveCounts[dim]).toFixed(2));
                    }
                });

                // RIASEC Scoring (Sum)
                const riasecScores: Record<RiasecType, number> = {
                    'Realistic': 0, 'Investigative': 0, 'Artistic': 0, 'Social': 0, 'Enterprising': 0, 'Conventional': 0
                };

                riasecAnswers.forEach((ans: Answer) => {
                    const question = RIASEC_QUESTIONS.find(q => q.id === ans.questionId);
                    if (question) {
                        riasecScores[question.category as RiasecType] += ans.value;
                    }
                });

                // Calculate Top 3 RIASEC
                const sortedRiasec = (Object.entries(riasecScores) as [RiasecType, number][])
                    .sort(([, a], [, b]) => b - a)
                    .map(([type]) => type)
                    .slice(0, 3);

                set({ bigFiveScores, riasecScores, riasecTop3: sortedRiasec });
            },

            resetSession: () => set({
                age: '',
                gender: '',
                currentStep: 'welcome',
                bigFiveAnswers: [],
                riasecAnswers: [],
                adaptiveQuestions: [],
                adaptiveAnswers: {},
                bigFiveScores: null,
                riasecScores: null,
                riasecTop3: [],
            }),
        }),
        {
            name: 'karriere-veileder-session',
        }
    )
);
