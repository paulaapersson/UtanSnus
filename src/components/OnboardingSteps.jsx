
export const onboardingSteps = [
   
    {
       type: 'welcome',
       question: 'Välkommen!',
       description: ['Du kommer att få svara på några korta frågor, sen skapar vi en plan i din takt.',  
        'Du kan ändra planen senare och är klar på ca 1-2 minuter.',],
       button: 'Kom i gång',
    },
    {
        type: 'counter',
        name: 'dosesPerWeek',
        question: 'Hur många dosor snusar du i veckan?',
        description: 'Ungefär räcker.',
        min: 0,
        max: 20,
        unit: 'dosor i veckan',
    },
    {
        type: 'counter',
        name: 'pricePerDose',
        question: 'Hur mycket kostar en snusdosa?',
        description: 'Används för att räkna ut hu mycket du sparar',
        min: 1,
        max: 100,
        start: 45,
        unit: 'kr/st',
    },
    {
        type: 'choice',
        name: 'method',
        question: 'Hur vill du sluta?',
        description: 'Båda fungerar, välj det som passar dig bäst.',
        options: [
            { value: 'scale', label: 'Trappa ner', disable: 'false' },
            { value: 'now', label: 'Sluta direkt', disable: 'true' },
        ],
    },
    {
        type: 'pace',
        name: 'pace',
        question: 'Hur vill du trappa ner?',
        description: 'Välj en takt. Du kan ändra datumet längst ner',
        options: [
            { value: 'slow', label: 'Sakta', weeks: 12 },
            { value: 'medium', label: 'Lagom', weeks: 8 },
            { value: 'fast', label: 'Fort', weeks: 4 },
        ],
    },
    {
        type: 'loading',
        question: 'Sammanställer...',
        description: 'Det kan ta några sekunder.',
    },
    {
        type: 'done',
        question: 'Sammanställningen är klar! Du kan nu fortsätta vidare.',
        button: 'Till startsidan',
    }
]
