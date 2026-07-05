// ========================================
// Vocabulary - Les Professions (French)
// ========================================

const vocabulary = [
    {
        id: 1,
        french: "Médecin",
        english: "Doctor",
        emoji: "👨‍⚕️",
        example: "Le médecin soigne les patients.",
        exampleEn: "The doctor treats the patients.",
        workplace: "Hôpital",
        workplaceEn: "Hospital"
    },
    {
        id: 2,
        french: "Pompier",
        english: "Firefighter",
        emoji: "🧑‍🚒",
        example: "Le pompier éteint l'incendie.",
        exampleEn: "The firefighter puts out the fire.",
        workplace: "Caserne",
        workplaceEn: "Fire Station"
    },
    {
        id: 3,
        french: "Professeur",
        english: "Teacher",
        emoji: "👨‍🏫",
        example: "Le professeur enseigne le français.",
        exampleEn: "The teacher teaches French.",
        workplace: "École",
        workplaceEn: "School"
    },
    {
        id: 4,
        french: "Infirmière",
        english: "Nurse",
        emoji: "👩‍⚕️",
        example: "L'infirmière aide les malades.",
        exampleEn: "The nurse helps the sick people.",
        workplace: "Hôpital",
        workplaceEn: "Hospital"
    },
    {
        id: 5,
        french: "Policier",
        english: "Police Officer",
        emoji: "👮",
        example: "Le policier protège la ville.",
        exampleEn: "The police officer protects the city.",
        workplace: "Commissariat",
        workplaceEn: "Police Station"
    },
    {
        id: 6,
        french: "Cuisinier",
        english: "Chef",
        emoji: "👨‍🍳",
        example: "Le cuisinier prépare le repas.",
        exampleEn: "The chef prepares the meal.",
        workplace: "Restaurant",
        workplaceEn: "Restaurant"
    },
    {
        id: 7,
        french: "Pilote",
        english: "Pilot",
        emoji: "👨‍✈️",
        example: "Le pilote vole l'avion.",
        exampleEn: "The pilot flies the plane.",
        workplace: "Aéroport",
        workplaceEn: "Airport"
    },
    {
        id: 8,
        french: "Avocat",
        english: "Lawyer",
        emoji: "⚖️",
        example: "L'avocat défend le client.",
        exampleEn: "The lawyer defends the client.",
        workplace: "Tribunal",
        workplaceEn: "Court"
    },
    {
        id: 9,
        french: "Ingénieur",
        english: "Engineer",
        emoji: "👨‍💻",
        example: "L'ingénieur conçoit des ponts.",
        exampleEn: "The engineer designs bridges.",
        workplace: "Bureau",
        workplaceEn: "Office"
    },
    {
        id: 10,
        french: "Artiste",
        english: "Artist",
        emoji: "🎨",
        example: "L'artiste peint des tableaux.",
        exampleEn: "The artist paints pictures.",
        workplace: "Atelier",
        workplaceEn: "Studio"
    },
    {
        id: 11,
        french: "Musicien",
        english: "Musician",
        emoji: "🎵",
        example: "Le musicien joue de la guitare.",
        exampleEn: "The musician plays the guitar.",
        workplace: "Salle de concert",
        workplaceEn: "Concert Hall"
    },
    {
        id: 12,
        french: "Vétérinaire",
        english: "Veterinarian",
        emoji: "🐾",
        example: "Le vétérinaire soigne les animaux.",
        exampleEn: "The veterinarian takes care of the animals.",
        workplace: "Cabinet vétérinaire",
        workplaceEn: "Vet Clinic"
    }
];

// Quiz questions - NO DUPLICATES
const quizQuestions = [
    // French → English (5 questions)
    {
        type: "translation",
        question: 'What is "Médecin" in English?',
        correctAnswer: "Doctor",
        options: ["Teacher", "Doctor", "Firefighter", "Chef"]
    },
    {
        type: "translation",
        question: 'What is "Pompier" in English?',
        correctAnswer: "Firefighter",
        options: ["Police Officer", "Firefighter", "Pilot", "Lawyer"]
    },
    {
        type: "translation",
        question: 'What is "Infirmière" in English?',
        correctAnswer: "Nurse",
        options: ["Doctor", "Teacher", "Nurse", "Artist"]
    },
    {
        type: "translation",
        question: 'What is "Cuisinier" in English?',
        correctAnswer: "Chef",
        options: ["Pilot", "Chef", "Engineer", "Musician"]
    },
    {
        type: "translation",
        question: 'What is "Ingénieur" in English?',
        correctAnswer: "Engineer",
        options: ["Lawyer", "Engineer", "Artist", "Doctor"]
    },
    // English → French (5 questions)
    {
        type: "reverse",
        question: 'How do you say "Teacher" in French?',
        correctAnswer: "Professeur",
        options: ["Policier", "Professeur", "Médecin", "Artiste"]
    },
    {
        type: "reverse",
        question: 'How do you say "Pilot" in French?',
        correctAnswer: "Pilote",
        options: ["Pilote", "Avocat", "Pompier", "Cuisinier"]
    },
    {
        type: "reverse",
        question: 'How do you say "Lawyer" in French?',
        correctAnswer: "Avocat",
        options: ["Ingénieur", "Musicien", "Avocat", "Infirmière"]
    },
    {
        type: "reverse",
        question: 'How do you say "Musician" in French?',
        correctAnswer: "Musicien",
        options: ["Artiste", "Musicien", "Policier", "Pilote"]
    },
    {
        type: "reverse",
        question: 'How do you say "Artist" in French?',
        correctAnswer: "Artiste",
        options: ["Artiste", "Cuisinier", "Professeur", "Pompier"]
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { vocabulary, quizQuestions };
}
