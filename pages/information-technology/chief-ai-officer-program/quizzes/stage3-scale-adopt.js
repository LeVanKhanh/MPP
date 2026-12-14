(() => {
    const tags = [
        "Chief AI Officer Program",
        "Stage 3 · Scale & Adopt",
        "Module 6 · Scaling and Adoption"
    ];

    const data = {
        "questions": [
            {
                "tags": tags,
                "question": "A copilot has been switched on for all 3,000 staff, and the dashboard shows 3,000 accounts enabled. Has the company adopted it?",
                "options": [
                    { "id": 1, "text": "Yes: every employee has access" },
                    { "id": 2, "text": "Not yet: deployment is not adoption, so track active use, task success and realised value" },
                    { "id": 3, "text": "Yes, once the licence costs are paid" },
                    { "id": 4, "text": "It depends only on how many training sessions were held" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": tags,
                "question": "A pilot went well with enthusiastic volunteers. The tool now goes to the main sales team, who are practical and busy. What do they need most to adopt it?",
                "options": [
                    { "id": 1, "text": "Freedom to experiment and a tolerance for uncertainty" },
                    { "id": 2, "text": "Nothing: if the volunteers liked it, everyone will" },
                    { "id": 3, "text": "Evidence that it works and a reliable process" },
                    { "id": 4, "text": "A rule that makes use mandatory from day one" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": tags,
                "question": "A CAIO plans the rollout of an AI copilot. Where should the rollout start?",
                "options": [
                    { "id": 1, "text": "With an early-adopter group in a safe setting, measuring quality and time saved" },
                    { "id": 2, "text": "With the whole company at once, so nobody feels left out" },
                    { "id": 3, "text": "With the most sceptical team, to prove the tool works for everyone" },
                    { "id": 4, "text": "With the teams that have the lowest workload" }
                ],
                "score": 10,
                "answer": [1]
            },
            {
                "tags": tags,
                "question": "Staff are hesitant about a new AI tool. The CAIO lets each team try it on one small task for two weeks before deciding. Which adoption attribute does this improve?",
                "options": [
                    { "id": 1, "text": "Relative advantage" },
                    { "id": 2, "text": "Compatibility" },
                    { "id": 3, "text": "Observability" },
                    { "id": 4, "text": "Trialability" }
                ],
                "score": 10,
                "answer": [4]
            },
            {
                "tags": tags,
                "question": "An AI tool needs a long manual and many steps before it gives a useful answer, and adoption is slow. Which adoption attribute should the team work on first?",
                "options": [
                    { "id": 1, "text": "Complexity: make it easier to understand and use" },
                    { "id": 2, "text": "Trialability: let more people try it" },
                    { "id": 3, "text": "Observability: publish more results" },
                    { "id": 4, "text": "Relative advantage: add more features" }
                ],
                "score": 10,
                "answer": [1]
            },
            {
                "tags": tags,
                "question": "Five departments are each building their own identity checks, data permissions, RAG components and evaluation for their AI use cases. What should the CAIO propose?",
                "options": [
                    { "id": 1, "text": "Let each department continue, since use cases differ" },
                    { "id": 2, "text": "A shared platform, so these layers are built once and reused, while use cases change on top" },
                    { "id": 3, "text": "Merge the five use cases into one" },
                    { "id": 4, "text": "Buy more compute for each department" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": tags,
                "question": "How should the CAIO measure the ROI of an AI use case at scale?",
                "options": [
                    { "id": 1, "text": "By the number of proofs of concept completed" },
                    { "id": 2, "text": "By the licence cost saved compared with last year" },
                    { "id": 3, "text": "As realised benefit minus full lifecycle cost" },
                    { "id": 4, "text": "By the number of users given access" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": tags,
                "question": "An AI maturity assessment has just been completed. The board expects the maturity score to rise next quarter because of it. What should the CAIO explain?",
                "options": [
                    { "id": 1, "text": "The score will rise on its own now that the gaps are known" },
                    { "id": 2, "text": "The assessment should be repeated monthly until the score rises" },
                    { "id": 3, "text": "Maturity models are not useful for planning" },
                    { "id": 4, "text": "The model only diagnoses; maturity improves through an action plan, owners and execution" }
                ],
                "score": 10,
                "answer": [4]
            },
            {
                "tags": tags,
                "question": "Which TWO are benefits of using a maturity model to guide an AI roadmap? (Choose two.)",
                "options": [
                    { "id": 1, "text": "Prioritisation: it shows what to do first to get the most value" },
                    { "id": 2, "text": "Finding impediments: it shows what stops the organisation from getting that value" },
                    { "id": 3, "text": "It raises the organisation's maturity by itself" },
                    { "id": 4, "text": "It removes the need for a roadmap" }
                ],
                "score": 10,
                "answer": [1, 2]
            },
            {
                "tags": tags,
                "question": "Three months after launch, most staff do not use an AI tool. What should the CAIO do first?",
                "options": [
                    { "id": 1, "text": "Make use of the tool mandatory" },
                    { "id": 2, "text": "Find out whether the cause is missing skills, missing trust, a poor fit with the process, or a tool that adds no value" },
                    { "id": 3, "text": "Run more training for everyone straight away" },
                    { "id": 4, "text": "Replace the tool with a newer one" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": tags,
                "question": "Monitoring shows that an AI use case in production now costs more to run than the value it delivers. What does the use-case lifecycle allow?",
                "options": [
                    { "id": 1, "text": "Nothing: once a use case is in production it stays" },
                    { "id": 2, "text": "Moving it back to the pilot stage permanently" },
                    { "id": 3, "text": "Improving it, or retiring it" },
                    { "id": 4, "text": "Hiding the cost in the platform budget" }
                ],
                "score": 10,
                "answer": [3]
            }
        ]
    };

    window.caioStage3Data = data;
})();
