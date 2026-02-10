'use client';

import { useSessionStore } from "@/store/useSessionStore";
import { BigFiveStep } from "@/components/wizard/BigFiveStep";
import { RiasecStep } from "@/components/wizard/RiasecStep";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { AdaptiveStep } from "@/components/wizard/AdaptiveStep";

import { ResultsStep } from "@/components/wizard/ResultsStep";

// Types for components (we'll implement AdaptiveStep etc later)

export default function WizardPage() {
    const currentStep = useSessionStore((state) => state.currentStep);
    const router = useRouter();

    // Redirect to home if currentStep is welcome (safety)
    useEffect(() => {
        if (currentStep === 'welcome') {
            router.push('/');
        }
    }, [currentStep, router]);

    const getStepProgress = () => {
        switch (currentStep) {
            case 'big-five': return 25;
            case 'riasec': return 50;
            case 'adaptive': return 75;
            case 'results': return 100;
            default: return 0;
        }
    };

    const getStepLabel = () => {
        switch (currentStep) {
            case 'big-five': return 'Steg 1: Personlighet';
            case 'riasec': return 'Steg 2: Interesser';
            case 'adaptive': return 'Steg 3: Dypdykk';
            case 'results': return 'Resultater';
            default: return '';
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 pb-20">
            <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-indigo-100 z-10 px-6 py-4">
                <div className="max-w-4xl mx-auto flex items-center gap-4">
                    <div className="w-8 h-8 rounded bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                        KV
                    </div>
                    <div className="flex-1">
                        <ProgressBar progress={getStepProgress()} label={getStepLabel()} />
                    </div>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-6 py-8">
                {currentStep === 'big-five' && <BigFiveStep />}
                {currentStep === 'riasec' && <RiasecStep />}
                {currentStep === 'adaptive' && <AdaptiveStep />}
                {currentStep === 'results' && <ResultsStep />}
            </div>
        </main>
    );
}
