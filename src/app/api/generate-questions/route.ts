
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.GOOGLE_API_KEY;

export async function POST(req: Request) {
    if (!apiKey) {
        console.warn("Google API Key not found. Using Mock Mode.");
        const body = await req.json().catch(() => ({}));
        const questions = generateMockQuestions(body);
        return NextResponse.json({ questions });
    }

    try {
        console.log("Generating questions with Gemini...");
        const { bigFive, riasec, age, gender } = await req.json();

        // Create prompt based on user's profile
        const prompt = `
        Du er en erfaren norsk karriereveileder for ungdom 13-19 år. Basert på denne profilen:
        - Alder: ${age || 'Ukjent'}
        - Kjønn: ${gender || 'Ukjent'}
        - Personlighet (1-5 skala): 
          ${JSON.stringify(bigFive, null, 2)}
        - RIASEC Scorer (Raw sums):
          ${JSON.stringify(riasec, null, 2)}

        Generer 12-15 dyptgående oppfølgingsspørsmål for å hjelpe denne personen med å finne riktig karrierevei.
        Spørsmålene skal være en blanding av:
        - 6-8 "likert" spørsmål (Påstander man svarer 1-5 på, hvor 1 er uenig og 5 er enig)
        - 4-6 "open" spørsmål (Åpne spørsmål som krever fritekst svar)
        - 2-3 "multiple" spørsmål (Valg av interesser eller preferanser)

        Tilpass spørsmålene til profilen. Hvis de scorer høyt på Artistic, spør om kreativitet. Hvis høyt på Neuroticism, spør om arbeidsmiljø og stress.

        Returner svaret KUN som en gyldig JSON array med denne strukturen:
        [
            { 
                "id": "q1", 
                "type": "likert", 
                "text": "Jeg trives best når jeg jobber i grupper.", 
                "category": "Arbeidsmiljø" 
            },
            { 
                "id": "q2", 
                "type": "open", 
                "text": "Beskriv en oppgave du glemte tid og sted mens du holdt på med.", 
                "category": "Interesser" 
            },
            {
                "id": "q3",
                "type": "multiple",
                "text": "Hvilke fag liker du best på skolen?",
                "options": ["Matte", "Språk", "Kunst", "Gym/Sport", "Samfunnsfag", "Naturfag"],
                "category": "Skole"
            }
        ]
        
        Viktig:
        - Svaret MÅ være gyldig JSON. Ingen markdown formatting (ingen \`\`\`json).
        - Språket skal være Norsk bokmål, tilpasset ungdom (vennlig, men profesjonelt).
        `;

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash", generationConfig: { responseMimeType: "application/json" } });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Basic cleanup to ensure valid JSON (though responseMimeType help)
        const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        let questions = JSON.parse(cleanedText);

        // Ensure structure
        if (!Array.isArray(questions)) {
            questions = questions.questions || []; // Handle if model wraps in object
        }

        return NextResponse.json({ questions });
    } catch (error) {
        console.error("Error generating questions:", error);
        // Fallback to mock if API fails
        const questions = generateMockQuestions({});
        return NextResponse.json({ questions });
    }
}

function generateMockQuestions(data: any) {
    return [
        { id: "m1", type: "likert", text: "Det er viktig for meg å ha en jobb der jeg hjelper andre.", category: "Verdier" },
        { id: "m2", type: "likert", text: "Jeg liker å løse problemer der det finnes et fasitsvar.", category: "Arbeidsform" },
        { id: "m3", type: "open", text: "Hva er det morsomste du har gjort det siste året?", category: "Interesser" },
        { id: "m4", type: "multiple", text: "Hvilket arbeidsmiljø foretrekker du?", options: ["Alene på kontor", "Åpent landskap", "Utendørs", "Varierende steder"], category: "Miljø" }
    ];
}
