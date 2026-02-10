
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.GOOGLE_API_KEY;

export async function POST(req: Request) {
    if (!apiKey) {
        console.warn("Google API Key not found. Using Mock Mode.");
        const body = await req.json().catch(() => ({}));
        const results = generateMockResults(body);
        return NextResponse.json(results);
    }

    try {
        const { bigFive, riasec, adaptiveAnswers } = await req.json();

        const prompt = `
        Acting as an expert career counselor, analyze this user profile and provide top 3 career recommendations and top 3 education paths.

        Profile Data:
        - Big Five Scores: ${JSON.stringify(bigFive)}
        - RIASEC Scores: ${JSON.stringify(riasec)}
        - Deep Dive Answers: ${JSON.stringify(adaptiveAnswers)}

        Return ONLY a valid JSON object with this structure:
        {
            "analysis": "A short 2-sentence summary of their personality strengths.",
            "careers": [
                { "title": "Job Title", "description": "Why it fits...", "matchScore": 95 }
            ],
            "education": [
                { "title": "Degree/Program", "description": "Why it fits..." }
            ]
        }
        Do not include markdown or code blocks.
        `;

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text().replace(/```json/g, "").replace(/```/g, "").trim();

        const data = JSON.parse(text);

        return NextResponse.json(data);
    } catch (error) {
        console.error("Error generating results:", error);
        // Fallback
        const results = generateMockResults({});
        return NextResponse.json(results);
    }
}

function generateMockResults(data: any) {
    const { riasec = {} } = data;

    // Find top RIASEC score
    let topType = 'Realistic';
    let maxScore = 0;

    Object.entries(riasec).forEach(([type, score]) => {
        if ((score as number) > maxScore) {
            maxScore = score as number;
            topType = type;
        }
    });

    // Simple analysis text
    const analysis = `Basert på din profil ser vi at du har sterke trekk innenfor ${topType}-kategorien. Du trives sannsynligvis best når du får bruke dine styrker i et miljø som verdsetter dine evner.`;

    // Mock jobs mapping
    const jobsMap: Record<string, any[]> = {
        'Realistic': [{ title: 'Ingeniør', description: 'Praktisk problemløsning og teknisk arbeid.', matchScore: 95 }, { title: 'Tømrer', description: 'Fysisk arbeid med synlige resultater.', matchScore: 88 }],
        'Investigative': [{ title: 'Systemutvikler', description: 'Analytisk tenkning og problemløsning.', matchScore: 96 }, { title: 'Forsker', description: 'Utforskning av nye teorier og metoder.', matchScore: 92 }],
        'Artistic': [{ title: 'Grafisk Designer', description: 'Visuell kommunikasjon og kreativitet.', matchScore: 94 }, { title: 'Tekstforfatter', description: 'Kreativ skriving og formidling.', matchScore: 90 }],
        'Social': [{ title: 'Sykepleier', description: 'Omsorg for mennesker og helsearbeid.', matchScore: 95 }, { title: 'Lærer', description: 'Formidling av kunnskap og veilederrolle.', matchScore: 91 }],
        'Enterprising': [{ title: 'Prosjektleder', description: 'Ledelse og organisering av team.', matchScore: 93 }, { title: 'Salgskonsulent', description: 'Relasjonsbygging og resultatorientering.', matchScore: 89 }],
        'Conventional': [{ title: 'Regnskapsfører', description: 'Struktur, orden og tallforståelse.', matchScore: 97 }, { title: 'Arkivar', description: 'Organisering og systematisering av data.', matchScore: 92 }]
    };

    const careers = jobsMap[topType] || jobsMap['Realistic'];

    // Mock education mapping
    const eduMap: Record<string, any[]> = {
        'Realistic': [{ title: 'Bachelor i Ingeniørfag', description: '3-årig utdanning med fokus på teknologi.' }, { title: 'Fagbrev i Byggfag', description: 'Praktisk utdanning i bedrift.' }],
        'Investigative': [{ title: 'Master i Informatikk', description: 'Teoretisk og praktisk fordypning i IT.' }, { title: 'Bachelor i Biologi', description: 'Studie av levende organismer.' }],
        'Artistic': [{ title: 'Bachelor i Visuell Kommunikasjon', description: 'Kreativ utdanning ved kunsthøyskole.' }, { title: 'Årsstudium i Skrivekunst', description: 'Forfatterstudium.' }],
        'Social': [{ title: 'Bachelor i Sykepleie', description: 'Autorisasjon som sykepleier.' }, { title: 'Lærerutdanning (GLU)', description: '5-årig masterløp for lærere.' }],
        'Enterprising': [{ title: 'Bachelor i Markedsføring', description: 'Kommersiell forståelse og salg.' }, { title: 'MBA', description: 'Master i ledelse og økonomi.' }],
        'Conventional': [{ title: 'Bachelor i Økonomi og Administrasjon', description: 'Bred økonomisk utdanning.' }, { title: 'Årsstudium i Arkivfag', description: 'Spesialisering i dokumenthåndtering.' }]
    };

    const education = eduMap[topType] || eduMap['Realistic'];

    return {
        analysis,
        careers,
        education
    };
}
