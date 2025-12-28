/* ==================================================
   CHSB Question Bank
   50 questions: Algebra (1-12), Geometry (13-20), 
   Physics (21-36), English (37-50)
   ================================================== */

const questions = [
    // ==================== ALGEBRA (1-12) ====================
    {
        id: 1,
        subject: "Algebra",
        question: "Solve the equation: 2x + 5 = 15",
        options: ["x = 5", "x = 10", "x = 7", "x = 3"],
        correct: 0
    },
    {
        id: 2,
        subject: "Algebra",
        question: "Find the value: 3² + 4²",
        options: ["25", "12", "49", "7"],
        correct: 0
    },
    {
        id: 3,
        subject: "Algebra",
        question: "Simplify: (a + b)² when a = 2, b = 3",
        options: ["25", "13", "10", "36"],
        correct: 0
    },
    {
        id: 4,
        subject: "Algebra",
        question: "Solve the inequality: 3x - 6 > 0",
        options: ["x > 2", "x < 2", "x > 6", "x < -2"],
        correct: 0
    },
    {
        id: 5,
        subject: "Algebra",
        question: "Find the roots: x² - 9 = 0",
        options: ["x = ±3", "x = 3", "x = 9", "x = ±9"],
        correct: 0
    },
    {
        id: 6,
        subject: "Algebra",
        question: "Calculate: √144",
        options: ["12", "14", "11", "13"],
        correct: 0
    },
    {
        id: 7,
        subject: "Algebra",
        question: "Find f(x) = 2x + 1 when x = 4",
        options: ["9", "8", "10", "7"],
        correct: 0
    },
    {
        id: 8,
        subject: "Algebra",
        question: "Solve the system: x + y = 5, x - y = 1",
        options: ["x = 3, y = 2", "x = 4, y = 1", "x = 2, y = 3", "x = 5, y = 0"],
        correct: 0
    },
    {
        id: 9,
        subject: "Algebra",
        question: "Find GCD(24, 36)",
        options: ["12", "6", "24", "4"],
        correct: 0
    },
    {
        id: 10,
        subject: "Algebra",
        question: "Calculate: 5! (factorial)",
        options: ["120", "25", "60", "720"],
        correct: 0
    },
    {
        id: 11,
        subject: "Algebra",
        question: "Find the sum of arithmetic progression: 1, 3, 5, 7, 9",
        options: ["25", "20", "30", "15"],
        correct: 0
    },
    {
        id: 12,
        subject: "Algebra",
        question: "Solve: |x - 3| = 5",
        options: ["x = 8 or x = -2", "x = 8", "x = -2", "x = 2 or x = -8"],
        correct: 0
    },

    // ==================== GEOMETRY (13-20) ====================
    {
        id: 13,
        subject: "Geometry",
        question: "Find the area of a square with side 7 cm",
        options: ["49 cm²", "28 cm²", "14 cm²", "56 cm²"],
        correct: 0
    },
    {
        id: 14,
        subject: "Geometry",
        question: "What is the sum of angles in a triangle?",
        options: ["180°", "360°", "90°", "270°"],
        correct: 0
    },
    {
        id: 15,
        subject: "Geometry",
        question: "Find the circumference with radius 5 cm (π ≈ 3.14)",
        options: ["31.4 cm", "15.7 cm", "78.5 cm", "25 cm"],
        correct: 0
    },
    {
        id: 16,
        subject: "Geometry",
        question: "Find the hypotenuse of a right triangle with legs 3 and 4",
        options: ["5", "7", "6", "12"],
        correct: 0
    },
    {
        id: 17,
        subject: "Geometry",
        question: "Area of a circle with radius 3 cm (π ≈ 3.14):",
        options: ["28.26 cm²", "18.84 cm²", "9.42 cm²", "6 cm²"],
        correct: 0
    },
    {
        id: 18,
        subject: "Geometry",
        question: "How many diagonals does a hexagon have?",
        options: ["9", "6", "12", "3"],
        correct: 0
    },
    {
        id: 19,
        subject: "Geometry",
        question: "Volume of a cube with edge 4 cm:",
        options: ["64 cm³", "16 cm³", "48 cm³", "24 cm³"],
        correct: 0
    },
    {
        id: 20,
        subject: "Geometry",
        question: "Find the perimeter of a rectangle with sides 5 and 8 cm",
        options: ["26 cm", "40 cm", "13 cm", "80 cm"],
        correct: 0
    },

    // ==================== PHYSICS (21-36) ====================
    {
        id: 21,
        subject: "Physics",
        question: "What is the SI unit of force?",
        options: ["Newton", "Joule", "Watt", "Pascal"],
        correct: 0
    },
    {
        id: 22,
        subject: "Physics",
        question: "Formula for uniform motion velocity:",
        options: ["v = s/t", "v = s·t", "v = t/s", "v = s + t"],
        correct: 0
    },
    {
        id: 23,
        subject: "Physics",
        question: "What is the acceleration due to gravity on Earth?",
        options: ["9.8 m/s²", "10.8 m/s²", "8.9 m/s²", "11 m/s²"],
        correct: 0
    },
    {
        id: 24,
        subject: "Physics",
        question: "Ohm's law for a circuit section:",
        options: ["I = U/R", "U = I·R²", "R = I/U", "I = U·R"],
        correct: 0
    },
    {
        id: 25,
        subject: "Physics",
        question: "Unit of work:",
        options: ["Joule", "Watt", "Newton", "Ampere"],
        correct: 0
    },
    {
        id: 26,
        subject: "Physics",
        question: "Kinetic energy formula:",
        options: ["Ek = mv²/2", "Ek = mgh", "Ek = mv", "Ek = m/v²"],
        correct: 0
    },
    {
        id: 27,
        subject: "Physics",
        question: "Speed of light in vacuum is approximately:",
        options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"],
        correct: 0
    },
    {
        id: 28,
        subject: "Physics",
        question: "Newton's second law:",
        options: ["F = ma", "F = mv", "F = m/a", "F = a/m"],
        correct: 0
    },
    {
        id: 29,
        subject: "Physics",
        question: "Unit of pressure:",
        options: ["Pascal", "Newton", "Joule", "Hertz"],
        correct: 0
    },
    {
        id: 30,
        subject: "Physics",
        question: "Potential energy formula:",
        options: ["Ep = mgh", "Ep = mv²/2", "Ep = Fs", "Ep = mg"],
        correct: 0
    },
    {
        id: 31,
        subject: "Physics",
        question: "How many joules is 1 kilowatt-hour?",
        options: ["3,600,000 J", "1,000 J", "3,600 J", "360,000 J"],
        correct: 0
    },
    {
        id: 32,
        subject: "Physics",
        question: "Density formula:",
        options: ["ρ = m/V", "ρ = V/m", "ρ = m·V", "ρ = m + V"],
        correct: 0
    },
    {
        id: 33,
        subject: "Physics",
        question: "Unit of frequency:",
        options: ["Hertz", "Second", "Meter", "Watt"],
        correct: 0
    },
    {
        id: 34,
        subject: "Physics",
        question: "Who discovered the law of universal gravitation?",
        options: ["Newton", "Einstein", "Galileo", "Kepler"],
        correct: 0
    },
    {
        id: 35,
        subject: "Physics",
        question: "Power formula:",
        options: ["P = A/t", "P = A·t", "P = t/A", "P = F·t"],
        correct: 0
    },
    {
        id: 36,
        subject: "Physics",
        question: "Absolute zero temperature equals:",
        options: ["-273°C", "-100°C", "0°C", "-373°C"],
        correct: 0
    },

    // ==================== ENGLISH (37-50) ====================
    {
        id: 37,
        subject: "English",
        question: "Choose the correct form: She ___ to school every day.",
        options: ["goes", "go", "going", "gone"],
        correct: 0
    },
    {
        id: 38,
        subject: "English",
        question: "What is the past tense of 'write'?",
        options: ["wrote", "writed", "written", "writing"],
        correct: 0
    },
    {
        id: 39,
        subject: "English",
        question: "Choose the correct article: ___ apple a day keeps the doctor away.",
        options: ["An", "A", "The", "No article"],
        correct: 0
    },
    {
        id: 40,
        subject: "English",
        question: "Which sentence is correct?",
        options: ["I have been waiting for an hour.", "I have been wait for an hour.", "I been waiting for an hour.", "I have waiting for an hour."],
        correct: 0
    },
    {
        id: 41,
        subject: "English",
        question: "Choose the synonym of 'beautiful':",
        options: ["gorgeous", "ugly", "terrible", "awful"],
        correct: 0
    },
    {
        id: 42,
        subject: "English",
        question: "Fill in the blank: If I ___ rich, I would travel the world.",
        options: ["were", "am", "was being", "will be"],
        correct: 0
    },
    {
        id: 43,
        subject: "English",
        question: "What is the plural of 'child'?",
        options: ["children", "childs", "childes", "childrens"],
        correct: 0
    },
    {
        id: 44,
        subject: "English",
        question: "Choose the correct preposition: I'm interested ___ learning English.",
        options: ["in", "on", "at", "for"],
        correct: 0
    },
    {
        id: 45,
        subject: "English",
        question: "Which word is an adverb?",
        options: ["quickly", "quick", "quickness", "quicken"],
        correct: 0
    },
    {
        id: 46,
        subject: "English",
        question: "Choose the correct form: By next year, I ___ graduated.",
        options: ["will have", "will", "have", "had"],
        correct: 0
    },
    {
        id: 47,
        subject: "English",
        question: "What does 'postpone' mean?",
        options: ["delay", "cancel", "start", "finish"],
        correct: 0
    },
    {
        id: 48,
        subject: "English",
        question: "Choose the correct sentence:",
        options: ["Neither of them is coming.", "Neither of them are coming.", "Neither of them be coming.", "Neither of them coming."],
        correct: 0
    },
    {
        id: 49,
        subject: "English",
        question: "What is the opposite of 'ancient'?",
        options: ["modern", "old", "antique", "historic"],
        correct: 0
    },
    {
        id: 50,
        subject: "English",
        question: "Choose the correct modal verb: You ___ see a doctor if you feel sick.",
        options: ["should", "would", "could", "might"],
        correct: 0
    }
];

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questions;
}


/* ==================================================
   TABIIY FANLAR Question Bank
   50 questions: Biology (1-20), Chemistry (21-36), 
   English (37-50)
   ================================================== */

const questionsTapiiy = [
    // ==================== BIOLOGY (1-20) ====================
    {
        id: 1,
        subject: "Biology",
        question: "What is the powerhouse of the cell?",
        options: ["Mitochondria", "Nucleus", "Ribosome", "Golgi apparatus"],
        correct: 0
    },
    {
        id: 2,
        subject: "Biology",
        question: "What is the basic unit of life?",
        options: ["Cell", "Atom", "Molecule", "Organ"],
        correct: 0
    },
    {
        id: 3,
        subject: "Biology",
        question: "Which organelle contains genetic material?",
        options: ["Nucleus", "Cytoplasm", "Cell membrane", "Vacuole"],
        correct: 0
    },
    {
        id: 4,
        subject: "Biology",
        question: "What is the process by which plants make food?",
        options: ["Photosynthesis", "Respiration", "Digestion", "Fermentation"],
        correct: 0
    },
    {
        id: 5,
        subject: "Biology",
        question: "DNA stands for:",
        options: ["Deoxyribonucleic acid", "Dinitrogen acid", "Deoxyribose acid", "Dynamic nucleic acid"],
        correct: 0
    },
    {
        id: 6,
        subject: "Biology",
        question: "How many chromosomes do humans have?",
        options: ["46", "23", "48", "44"],
        correct: 0
    },
    {
        id: 7,
        subject: "Biology",
        question: "Which blood type is the universal donor?",
        options: ["O negative", "AB positive", "A positive", "B negative"],
        correct: 0
    },
    {
        id: 8,
        subject: "Biology",
        question: "What is the largest organ in the human body?",
        options: ["Skin", "Liver", "Heart", "Brain"],
        correct: 0
    },
    {
        id: 9,
        subject: "Biology",
        question: "Which vitamin is produced when skin is exposed to sunlight?",
        options: ["Vitamin D", "Vitamin C", "Vitamin A", "Vitamin B12"],
        correct: 0
    },
    {
        id: 10,
        subject: "Biology",
        question: "What is the function of red blood cells?",
        options: ["Carry oxygen", "Fight infection", "Clot blood", "Produce hormones"],
        correct: 0
    },
    {
        id: 11,
        subject: "Biology",
        question: "Which part of the brain controls balance?",
        options: ["Cerebellum", "Cerebrum", "Medulla", "Hypothalamus"],
        correct: 0
    },
    {
        id: 12,
        subject: "Biology",
        question: "What is the process of cell division called?",
        options: ["Mitosis", "Meiosis", "Binary fission", "All of the above"],
        correct: 3
    },
    {
        id: 13,
        subject: "Biology",
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
        correct: 0
    },
    {
        id: 14,
        subject: "Biology",
        question: "What is the study of heredity called?",
        options: ["Genetics", "Ecology", "Anatomy", "Physiology"],
        correct: 0
    },
    {
        id: 15,
        subject: "Biology",
        question: "Which enzyme breaks down starch?",
        options: ["Amylase", "Lipase", "Protease", "Lactase"],
        correct: 0
    },
    {
        id: 16,
        subject: "Biology",
        question: "What is the main function of the kidney?",
        options: ["Filter blood", "Pump blood", "Digest food", "Produce hormones"],
        correct: 0
    },
    {
        id: 17,
        subject: "Biology",
        question: "Which type of muscle is found in the heart?",
        options: ["Cardiac muscle", "Skeletal muscle", "Smooth muscle", "Voluntary muscle"],
        correct: 0
    },
    {
        id: 18,
        subject: "Biology",
        question: "What is the pH of human blood?",
        options: ["7.4", "7.0", "6.8", "8.0"],
        correct: 0
    },
    {
        id: 19,
        subject: "Biology",
        question: "Which hormone regulates blood sugar?",
        options: ["Insulin", "Adrenaline", "Thyroxine", "Estrogen"],
        correct: 0
    },
    {
        id: 20,
        subject: "Biology",
        question: "What is the smallest bone in the human body?",
        options: ["Stapes", "Femur", "Tibia", "Radius"],
        correct: 0
    },

    // ==================== CHEMISTRY (21-36) ====================
    {
        id: 21,
        subject: "Chemistry",
        question: "What is the chemical symbol for gold?",
        options: ["Au", "Ag", "Fe", "Cu"],
        correct: 0
    },
    {
        id: 22,
        subject: "Chemistry",
        question: "What is the atomic number of carbon?",
        options: ["6", "12", "8", "14"],
        correct: 0
    },
    {
        id: 23,
        subject: "Chemistry",
        question: "What is the chemical formula for water?",
        options: ["H₂O", "CO₂", "NaCl", "H₂SO₄"],
        correct: 0
    },
    {
        id: 24,
        subject: "Chemistry",
        question: "Which element has the symbol 'Na'?",
        options: ["Sodium", "Nitrogen", "Nickel", "Neon"],
        correct: 0
    },
    {
        id: 25,
        subject: "Chemistry",
        question: "What is the pH of a neutral solution?",
        options: ["7", "0", "14", "1"],
        correct: 0
    },
    {
        id: 26,
        subject: "Chemistry",
        question: "Which gas is most abundant in Earth's atmosphere?",
        options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
        correct: 0
    },
    {
        id: 27,
        subject: "Chemistry",
        question: "What type of bond is formed when electrons are shared?",
        options: ["Covalent bond", "Ionic bond", "Metallic bond", "Hydrogen bond"],
        correct: 0
    },
    {
        id: 28,
        subject: "Chemistry",
        question: "What is the chemical formula for table salt?",
        options: ["NaCl", "KCl", "CaCl₂", "MgCl₂"],
        correct: 0
    },
    {
        id: 29,
        subject: "Chemistry",
        question: "Which element is a noble gas?",
        options: ["Helium", "Hydrogen", "Oxygen", "Chlorine"],
        correct: 0
    },
    {
        id: 30,
        subject: "Chemistry",
        question: "What is Avogadro's number?",
        options: ["6.022 × 10²³", "3.14 × 10²³", "9.8 × 10²³", "1.6 × 10²³"],
        correct: 0
    },
    {
        id: 31,
        subject: "Chemistry",
        question: "Which acid is found in the stomach?",
        options: ["Hydrochloric acid", "Sulfuric acid", "Nitric acid", "Acetic acid"],
        correct: 0
    },
    {
        id: 32,
        subject: "Chemistry",
        question: "What is the process of a solid turning into gas called?",
        options: ["Sublimation", "Evaporation", "Condensation", "Melting"],
        correct: 0
    },
    {
        id: 33,
        subject: "Chemistry",
        question: "Which metal is liquid at room temperature?",
        options: ["Mercury", "Iron", "Copper", "Aluminum"],
        correct: 0
    },
    {
        id: 34,
        subject: "Chemistry",
        question: "What is the molar mass of oxygen gas (O₂)?",
        options: ["32 g/mol", "16 g/mol", "64 g/mol", "8 g/mol"],
        correct: 0
    },
    {
        id: 35,
        subject: "Chemistry",
        question: "Which element is essential for combustion?",
        options: ["Oxygen", "Nitrogen", "Carbon", "Hydrogen"],
        correct: 0
    },
    {
        id: 36,
        subject: "Chemistry",
        question: "What is the chemical formula for glucose?",
        options: ["C₆H₁₂O₆", "C₂H₅OH", "CH₄", "C₁₂H₂₂O₁₁"],
        correct: 0
    },

    // ==================== ENGLISH (37-50) - Same as ANIQ ====================
    {
        id: 37,
        subject: "English",
        question: "Choose the correct form: She ___ to school every day.",
        options: ["goes", "go", "going", "gone"],
        correct: 0
    },
    {
        id: 38,
        subject: "English",
        question: "What is the past tense of 'write'?",
        options: ["wrote", "writed", "written", "writing"],
        correct: 0
    },
    {
        id: 39,
        subject: "English",
        question: "Choose the correct article: ___ apple a day keeps the doctor away.",
        options: ["An", "A", "The", "No article"],
        correct: 0
    },
    {
        id: 40,
        subject: "English",
        question: "Which sentence is correct?",
        options: ["I have been waiting for an hour.", "I have been wait for an hour.", "I been waiting for an hour.", "I have waiting for an hour."],
        correct: 0
    },
    {
        id: 41,
        subject: "English",
        question: "Choose the synonym of 'beautiful':",
        options: ["gorgeous", "ugly", "terrible", "awful"],
        correct: 0
    },
    {
        id: 42,
        subject: "English",
        question: "Fill in the blank: If I ___ rich, I would travel the world.",
        options: ["were", "am", "was being", "will be"],
        correct: 0
    },
    {
        id: 43,
        subject: "English",
        question: "What is the plural of 'child'?",
        options: ["children", "childs", "childes", "childrens"],
        correct: 0
    },
    {
        id: 44,
        subject: "English",
        question: "Choose the correct preposition: I'm interested ___ learning English.",
        options: ["in", "on", "at", "for"],
        correct: 0
    },
    {
        id: 45,
        subject: "English",
        question: "Which word is an adverb?",
        options: ["quickly", "quick", "quickness", "quicken"],
        correct: 0
    },
    {
        id: 46,
        subject: "English",
        question: "Choose the correct form: By next year, I ___ graduated.",
        options: ["will have", "will", "have", "had"],
        correct: 0
    },
    {
        id: 47,
        subject: "English",
        question: "What does 'postpone' mean?",
        options: ["delay", "cancel", "start", "finish"],
        correct: 0
    },
    {
        id: 48,
        subject: "English",
        question: "Choose the correct sentence:",
        options: ["Neither of them is coming.", "Neither of them are coming.", "Neither of them be coming.", "Neither of them coming."],
        correct: 0
    },
    {
        id: 49,
        subject: "English",
        question: "What is the opposite of 'ancient'?",
        options: ["modern", "old", "antique", "historic"],
        correct: 0
    },
    {
        id: 50,
        subject: "English",
        question: "Choose the correct modal verb: You ___ see a doctor if you feel sick.",
        options: ["should", "would", "could", "might"],
        correct: 0
    }
];
