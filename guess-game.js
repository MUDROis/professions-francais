// ========================================
// Guess Game - Qui suis-je? (French)
// ========================================

const guessClues = [
    {
        id: 1,
        emoji: "🏥",
        clueFr: "Je travaille à l'hôpital. J'aide les malades et je les soigne.",
        clueEn: "I work at a hospital. I help and take care of sick people.",
        answer: "Infirmière",
        answerEn: "Nurse",
        options: ["Médecin", "Infirmière", "Policier", "Cuisinier"]
    },
    {
        id: 2,
        emoji: "🔥",
        clueFr: "J'ai un camion rouge. J'éteins les incendies et je sauve les chats.",
        clueEn: "I have a red truck. I put out fires and rescue cats.",
        answer: "Pompier",
        answerEn: "Firefighter",
        options: ["Pompier", "Policier", "Pilote", "Ingénieur"]
    },
    {
        id: 3,
        emoji: "🏫",
        clueFr: "Je travaille dans une école. J'enseigne le français et les maths.",
        clueEn: "I work at a school. I teach French and math.",
        answer: "Professeur",
        answerEn: "Teacher",
        options: ["Professeur", "Artiste", "Musicien", "Avocat"]
    },
    {
        id: 4,
        emoji: "✈️",
        clueFr: "Je vole les grands avions. Je voyage dans le monde entier.",
        clueEn: "I fly big planes. I travel around the world.",
        answer: "Pilote",
        answerEn: "Pilot",
        options: ["Pompier", "Pilote", "Ingénieur", "Cuisinier"]
    },
    {
        id: 5,
        emoji: "🍳",
        clueFr: "Je travaille dans un restaurant. Je prépare une délicieuse nourriture.",
        clueEn: "I work in a restaurant. I prepare delicious food.",
        answer: "Cuisinier",
        answerEn: "Chef",
        options: ["Cuisinier", "Médecin", "Policier", "Artiste"]
    },
    {
        id: 6,
        emoji: "⚖️",
        clueFr: "Je défends les gens au tribunal. Je connais les lois.",
        clueEn: "I defend people in court. I know the laws.",
        answer: "Avocat",
        answerEn: "Lawyer",
        options: ["Professeur", "Ingénieur", "Avocat", "Musicien"]
    },
    {
        id: 7,
        emoji: "🎨",
        clueFr: "Je peins de beaux tableaux. Je travaille dans un atelier.",
        clueEn: "I paint beautiful pictures. I work in a studio.",
        answer: "Artiste",
        answerEn: "Artist",
        options: ["Musicien", "Artiste", "Infirmière", "Pompier"]
    },
    {
        id: 8,
        emoji: "🎵",
        clueFr: "Je joue de la guitare et je chante des chansons. Je performe en concert.",
        clueEn: "I play guitar and sing songs. I perform at concerts.",
        answer: "Musicien",
        answerEn: "Musician",
        options: ["Artiste", "Cuisinier", "Musicien", "Pilote"]
    },
    {
        id: 9,
        emoji: "👮",
        clueFr: "Je protège la ville. J'arrête les mauvaises voitures.",
        clueEn: "I protect the city. I stop bad cars.",
        answer: "Policier",
        answerEn: "Police Officer",
        options: ["Pompier", "Policier", "Avocat", "Infirmière"]
    },
    {
        id: 10,
        emoji: "🐾",
        clueFr: "Je soigne les chiens et les chats. Je travaille dans une clinique pour animaux.",
        clueEn: "I take care of dogs and cats. I work in a clinic for animals.",
        answer: "Vétérinaire",
        answerEn: "Veterinarian",
        options: ["Médecin", "Vétérinaire", "Policier", "Artiste"]
    }
];

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { guessClues, shuffleArray };
}
