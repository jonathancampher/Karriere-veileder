export type BigFiveDimension = 'Openness' | 'Conscientiousness' | 'Extraversion' | 'Agreeableness' | 'Neuroticism' | 'Honesty-Humility';

export type RiasecType = 'Realistic' | 'Investigative' | 'Artistic' | 'Social' | 'Enterprising' | 'Conventional';

export interface Question {
    id: string;
    text: string;
    category: BigFiveDimension | RiasecType;
    // For Big 5: key indicates direction (plus or minus)
    keyed?: 'plus' | 'minus';
}

export interface Answer {
    questionId: string;
    value: number; // 1-5
}

export interface UserProfile {
    bigFiveScores: Record<BigFiveDimension, number>;
    riasecScores: Record<RiasecType, number>;
    topRiasec: RiasecType[];
    adaptiveAnswers: Record<string, string>; // question text -> answer text
}

export interface AdaptiveQuestion {
    id: string;
    type: 'likert' | 'open' | 'multiple';
    text: string;
    options?: string[]; // For multiple choice
    category?: string;
}

export type Step = 'welcome' | 'big-five' | 'riasec' | 'adaptive' | 'results';

