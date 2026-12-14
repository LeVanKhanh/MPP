(() => {
    const tags = [
        "Chief AI Officer Program",
        "Stage 1 · The Role",
        "Module 1 · The CAIO Role"
    ];

    const data = {
        "questions": [
            {
                "tags": tags,
                "question": "Your company launched a generative AI pilot that drafts replies to customer complaints. One draft goes out with a wrong refund promise, and nobody can say who should fix the process. What should the CAIO have settled before the pilot started?",
                "options": [
                    { "id": 1, "text": "Which model vendor and which prompt version the pilot uses" },
                    { "id": 2, "text": "The business owner, the approver and the person accountable for the outcome of the use case" },
                    { "id": 3, "text": "How many customer service agents get access in the first month" },
                    { "id": 4, "text": "A target accuracy score for the drafts" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": tags,
                "question": "At the end of a CAIO's first year, the board asks how the role should be judged. Which measure fits best?",
                "options": [
                    { "id": 1, "text": "The number of AI models deployed to production" },
                    { "id": 2, "text": "The number of pilots started across business units" },
                    { "id": 3, "text": "Verified business value against a baseline, delivered with controlled risk" },
                    { "id": 4, "text": "The share of employees who received an AI licence" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": tags,
                "question": "The head of sales says: \"We need our own large language model chatbot.\" What is the CAIO's best first response?",
                "options": [
                    { "id": 1, "text": "Ask which business problem the chatbot should solve, and how that problem is measured today" },
                    { "id": 2, "text": "Approve a proof of concept with the newest model available" },
                    { "id": 3, "text": "Ask IT for the cost of hosting a large model" },
                    { "id": 4, "text": "Refuse, because chatbots rarely produce value" }
                ],
                "score": 10,
                "answer": [1]
            },
            {
                "tags": tags,
                "question": "Supplier invoices are sent to one of four approval teams by amount and cost centre, using fixed rules. A vendor proposes replacing this routing with a large language model. What should the CAIO ask for first?",
                "options": [
                    { "id": 1, "text": "A demo of the model routing a sample of invoices" },
                    { "id": 2, "text": "The vendor's list of reference customers" },
                    { "id": 3, "text": "A comparison against the current rules on cost, speed and auditability" },
                    { "id": 4, "text": "A plan to retrain the approval teams" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": tags,
                "question": "A team shows an impressive demo of an AI assistant that summarises contracts, and asks to roll it out to the whole legal department next month. What is the main problem with this plan?",
                "options": [
                    { "id": 1, "text": "Legal departments should always be the last to adopt AI" },
                    { "id": 2, "text": "The assistant should first be rebuilt on a larger model" },
                    { "id": 3, "text": "Rollouts should only start at the beginning of a financial year" },
                    { "id": 4, "text": "A demo is not evidence of production readiness: the assistant still needs a proof of concept and an evaluation on real contracts" }
                ],
                "score": 10,
                "answer": [4]
            },
            {
                "tags": tags,
                "question": "The CFO offers to fund a three-year AI plan in a single approval, so that teams can move fast. How should the CAIO structure the investment?",
                "options": [
                    { "id": 1, "text": "Accept the full budget and report progress once a year" },
                    { "id": 2, "text": "Release money stage by stage (pilot, evaluation, production, scale), with stop criteria agreed for each stage" },
                    { "id": 3, "text": "Spend most of the budget on infrastructure in year one, since every use case will need it" },
                    { "id": 4, "text": "Split the budget equally across all business units" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": tags,
                "question": "Six months into a copilot rollout, the monthly report says: \"5,000 licences issued, 40 pilots started.\" What should the CAIO ask the report to show instead?",
                "options": [
                    { "id": 1, "text": "How many licences are planned for next year" },
                    { "id": 2, "text": "How many training sessions the vendor delivered" },
                    { "id": 3, "text": "Which business units still have no pilot" },
                    { "id": 4, "text": "How much the tools are really used, and the value that use produced against the baseline" }
                ],
                "score": 10,
                "answer": [4]
            },
            {
                "tags": tags,
                "question": "A newly appointed CAIO finds that the CDO owns the data platform and the CIO owns the infrastructure. What is the right conclusion?",
                "options": [
                    { "id": 1, "text": "The CAIO can lead AI strategy by coordinating, with decision rights agreed and written down" },
                    { "id": 2, "text": "The CAIO cannot lead AI strategy until those platforms move under the CAIO" },
                    { "id": 3, "text": "The CAIO should build a separate AI platform to avoid depending on others" },
                    { "id": 4, "text": "AI strategy should be handed to the CIO" }
                ],
                "score": 10,
                "answer": [1]
            },
            {
                "tags": tags,
                "question": "In one business unit, the same manager is rewarded for launching AI features quickly and also approves every risk exception for them. What should the CAIO do?",
                "options": [
                    { "id": 1, "text": "Nothing, as long as the launches succeed" },
                    { "id": 2, "text": "Ask the manager to document each exception more carefully" },
                    { "id": 3, "text": "Separate the two roles, so the person pushing for speed does not approve the risk exceptions" },
                    { "id": 4, "text": "Move every risk approval to the CAIO personally" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": tags,
                "question": "An AI system that classifies support tickets is live. The CAIO wants to watch its latency, output quality and incident rate. Which area of responsibility do these measures belong to?",
                "options": [
                    { "id": 1, "text": "AI strategy" },
                    { "id": 2, "text": "Value realisation" },
                    { "id": 3, "text": "AI operations" },
                    { "id": 4, "text": "Talent and culture" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": tags,
                "question": "A proposed use case forecasts a 300% return on investment. Which TWO findings should make the CAIO hold or reject it? (Choose two.)",
                "options": [
                    { "id": 1, "text": "The forecast has no measured baseline" },
                    { "id": 2, "text": "No business owner agrees to be accountable for the outcome" },
                    { "id": 3, "text": "It would be the first AI use case in its business unit" },
                    { "id": 4, "text": "It uses a smaller model than the company's other AI projects" }
                ],
                "score": 10,
                "answer": [1, 2]
            }
        ]
    };

    window.caioStage1Data = data;
})();
