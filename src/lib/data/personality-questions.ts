import { Question } from "../types";

export const BIG_FIVE_QUESTIONS: Question[] = [
    // Openness to Experience
    { id: 'O1', text: 'Jeg har en rik fantasi.', category: 'Openness', keyed: 'plus' },
    { id: 'O2', text: 'Jeg er interessert i mange forskjellige ting.', category: 'Openness', keyed: 'plus' },
    { id: 'O3', text: 'Jeg liker å tenke på abstrakte ideer.', category: 'Openness', keyed: 'plus' },
    { id: 'O4', text: 'Jeg har et rikt ordforråd.', category: 'Openness', keyed: 'plus' },
    { id: 'O5', text: 'Jeg er nysgjerrig på mange ting.', category: 'Openness', keyed: 'plus' },
    { id: 'O6', text: 'Jeg foretrekker rutine fremfor variasjon.', category: 'Openness', keyed: 'minus' },
    { id: 'O7', text: 'Jeg liker å løse komplekse problemer.', category: 'Openness', keyed: 'plus' },
    { id: 'O8', text: 'Jeg har ofte nye og originale ideer.', category: 'Openness', keyed: 'plus' },
    { id: 'O9', text: 'Jeg er interessert i kunst og kultur.', category: 'Openness', keyed: 'plus' },
    { id: 'O10', text: 'Jeg liker å prøve nye ting.', category: 'Openness', keyed: 'plus' },

    // Conscientiousness
    { id: 'C11', text: 'Jeg fullfører alltid oppgaver jeg starter.', category: 'Conscientiousness', keyed: 'plus' },
    { id: 'C12', text: 'Jeg er ryddig og organisert.', category: 'Conscientiousness', keyed: 'plus' },
    { id: 'C13', text: 'Jeg planlegger ting nøye før jeg gjør dem.', category: 'Conscientiousness', keyed: 'plus' },
    { id: 'C14', text: 'Jeg er punktlig og holder avtaler.', category: 'Conscientiousness', keyed: 'plus' },
    { id: 'C15', text: 'Jeg jobber systematisk.', category: 'Conscientiousness', keyed: 'plus' },
    { id: 'C16', text: 'Jeg utsetter ofte ting til siste liten.', category: 'Conscientiousness', keyed: 'minus' },
    { id: 'C17', text: 'Jeg glemmer å legge ting tilbake på plass.', category: 'Conscientiousness', keyed: 'minus' },
    { id: 'C18', text: 'Jeg tar det ofte med ro og slapper av.', category: 'Conscientiousness', keyed: 'minus' },
    { id: 'C19', text: 'Jeg gjør ting grundig.', category: 'Conscientiousness', keyed: 'plus' },
    { id: 'C20', text: 'Jeg holder orden på tingene mine.', category: 'Conscientiousness', keyed: 'plus' },

    // Extraversion
    { id: 'E21', text: 'Jeg er pratsom og sosial.', category: 'Extraversion', keyed: 'plus' },
    { id: 'E22', text: 'Jeg er full av energi.', category: 'Extraversion', keyed: 'plus' },
    { id: 'E23', text: 'Jeg starter gjerne samtaler med fremmede.', category: 'Extraversion', keyed: 'plus' },
    { id: 'E24', text: 'Jeg liker å være midtpunktet i en gruppe.', category: 'Extraversion', keyed: 'plus' },
    { id: 'E25', text: 'Jeg er utadvendt og selvsikker.', category: 'Extraversion', keyed: 'plus' },
    { id: 'E26', text: 'Jeg foretrekker å være alene fremfor i store grupper.', category: 'Extraversion', keyed: 'minus' },
    { id: 'E27', text: 'Jeg er stille i sosiale situasjoner.', category: 'Extraversion', keyed: 'minus' },
    { id: 'E28', text: 'Jeg er reservert og holder meg i bakgrunnen.', category: 'Extraversion', keyed: 'minus' },
    { id: 'E29', text: 'Jeg blir lett begeistret.', category: 'Extraversion', keyed: 'plus' },
    { id: 'E30', text: 'Jeg snakker mye.', category: 'Extraversion', keyed: 'plus' },

    // Agreeableness
    { id: 'A31', text: 'Jeg er interessert i andres følelser.', category: 'Agreeableness', keyed: 'plus' },
    { id: 'A32', text: 'Jeg bryr meg om andre mennesker.', category: 'Agreeableness', keyed: 'plus' },
    { id: 'A33', text: 'Jeg har et bløtt hjerte.', category: 'Agreeableness', keyed: 'plus' },
    { id: 'A34', text: 'Jeg tar hensyn til andres behov.', category: 'Agreeableness', keyed: 'plus' },
    { id: 'A35', text: 'Jeg er villig til å hjelpe andre.', category: 'Agreeableness', keyed: 'plus' },
    { id: 'A36', text: 'Jeg er ofte uenig med andre.', category: 'Agreeableness', keyed: 'minus' },
    { id: 'A37', text: 'Jeg er kritisk mot andre.', category: 'Agreeableness', keyed: 'minus' },
    { id: 'A38', text: 'Jeg kan være uhøflig mot folk.', category: 'Agreeableness', keyed: 'minus' },
    { id: 'A39', text: 'Jeg er medfølende.', category: 'Agreeableness', keyed: 'plus' },
    { id: 'A40', text: 'Jeg tilgir lett.', category: 'Agreeableness', keyed: 'plus' },

    // Neuroticism
    { id: 'N41', text: 'Jeg blir lett stresset.', category: 'Neuroticism', keyed: 'plus' },
    { id: 'N42', text: 'Jeg bekymrer meg mye.', category: 'Neuroticism', keyed: 'plus' },
    { id: 'N43', text: 'Jeg blir lett irritert.', category: 'Neuroticism', keyed: 'plus' },
    { id: 'N44', text: 'Jeg får ofte dårlig humør.', category: 'Neuroticism', keyed: 'plus' },
    { id: 'N45', text: 'Jeg føler meg ofte nedstemt.', category: 'Neuroticism', keyed: 'plus' },
    { id: 'N46', text: 'Jeg er sjelden trist eller deprimert.', category: 'Neuroticism', keyed: 'minus' },
    { id: 'N47', text: 'Jeg holder meg rolig under press.', category: 'Neuroticism', keyed: 'minus' },
    { id: 'N48', text: 'Jeg er emosjonelt stabil.', category: 'Neuroticism', keyed: 'minus' },
    { id: 'N49', text: 'Jeg får lett panikk.', category: 'Neuroticism', keyed: 'plus' },
    { id: 'N50', text: 'Jeg tar ting personlig.', category: 'Neuroticism', keyed: 'plus' },

    // Honesty-Humility (HEXACO)
    { id: 'H51', text: 'Jeg ville aldri jukse for å få en fordel.', category: 'Honesty-Humility', keyed: 'plus' },
    { id: 'H52', text: 'Jeg ønsker meg ikke luksus eller statussymboler.', category: 'Honesty-Humility', keyed: 'plus' },
    { id: 'H53', text: 'Jeg er ærlig selv når det koster meg noe.', category: 'Honesty-Humility', keyed: 'plus' },
    { id: 'H54', text: 'Jeg bryr meg ikke om å være bedre enn andre.', category: 'Honesty-Humility', keyed: 'plus' },
    { id: 'H55', text: 'Jeg ville ikke lyve for å få det jeg vil.', category: 'Honesty-Humility', keyed: 'plus' },
    { id: 'H56', text: 'Jeg liker å ha fine ting rundt meg.', category: 'Honesty-Humility', keyed: 'minus' },
    { id: 'H57', text: 'Jeg kan være manipulerende hvis det gagner meg.', category: 'Honesty-Humility', keyed: 'minus' },
    { id: 'H58', text: 'Jeg synes det er viktig å være rik og kjent.', category: 'Honesty-Humility', keyed: 'minus' },
    { id: 'H59', text: 'Jeg ville ikke utnytte andre for egen vinning.', category: 'Honesty-Humility', keyed: 'plus' },
    { id: 'H60', text: 'Jeg er ydmyk og krever ikke spesiell behandling.', category: 'Honesty-Humility', keyed: 'plus' },
];
