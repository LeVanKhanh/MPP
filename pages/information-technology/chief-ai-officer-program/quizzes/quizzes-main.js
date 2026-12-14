window.quizzesConfig = [
    {
        duration: 15,
        questions: 11,
        passingScore: 70,
        quizName: "Stage 1 · The Role (Module 1)",
        questionsBank: [
            {
                script: "stage1-role.js",
                globalVar: "caioStage1Data"
            }
        ],
        categoryPercentage: []
    },
    {
        duration: 20,
        questions: 16,
        passingScore: 70,
        quizName: "Stage 2 · The Technology (Modules 2-5)",
        questionsBank: [
            {
                script: "stage2-technology.js",
                globalVar: "caioStage2Data"
            }
        ],
        categoryPercentage: []
    },
    {
        duration: 15,
        questions: 11,
        passingScore: 70,
        quizName: "Stage 3 · Scale & Adopt (Module 6)",
        questionsBank: [
            {
                script: "stage3-scale-adopt.js",
                globalVar: "caioStage3Data"
            }
        ],
        categoryPercentage: []
    },
    {
        duration: 20,
        questions: 15,
        passingScore: 70,
        quizName: "Stage 4 · Risk & Govern (Modules 7-8)",
        questionsBank: [
            {
                script: "stage4-risk-govern.js",
                globalVar: "caioStage4Data"
            }
        ],
        categoryPercentage: []
    }
];

// Exam mode: one mixed set drawn from all four stages.
window.quizzesExamConfig = [
    {
        duration: 35,
        questions: 25,
        passingScore: 70,
        quizName: "Mixed Exam · All Four Stages",
        questionsBank: [
            { script: "stage1-role.js", globalVar: "caioStage1Data" },
            { script: "stage2-technology.js", globalVar: "caioStage2Data" },
            { script: "stage3-scale-adopt.js", globalVar: "caioStage3Data" },
            { script: "stage4-risk-govern.js", globalVar: "caioStage4Data" }
        ],
        categoryPercentage: [
            { tag: "Stage 1 · The Role", percentage: 20 },
            { tag: "Stage 2 · The Technology", percentage: 32 },
            { tag: "Stage 3 · Scale & Adopt", percentage: 20 },
            { tag: "Stage 4 · Risk & Govern", percentage: 28 }
        ]
    }
];
