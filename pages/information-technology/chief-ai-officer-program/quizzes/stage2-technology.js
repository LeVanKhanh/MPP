(() => {
    const stage = "Stage 2 · The Technology";
    const tags = (module) => ["Chief AI Officer Program", stage, module];
    const m2 = tags("Module 2 · AI Paradigms and History");
    const m3 = tags("Module 3 · How Models Learn");
    const m4 = tags("Module 4 · Foundation Models and Generative AI");
    const m5 = tags("Module 5 · Trends and Deployment Choices");

    const data = {
        "questions": [
            {
                "tags": m2,
                "question": "A tax team decides whether an invoice qualifies for a reduced rate using a short set of legal rules. The rules are stable, complete, and must be auditable. A vendor offers to replace them with a large language model. What is the CAIO's view?",
                "options": [
                    { "id": 1, "text": "Keep the rules: the logic is stable, clear and must be auditable, so an LLM adds cost and risk without a clear gain" },
                    { "id": 2, "text": "Switch to the LLM, because rule-based AI is an older generation of AI" },
                    { "id": 3, "text": "Replace the rules with a deep learning model trained on past invoices" },
                    { "id": 4, "text": "Run the LLM alone and drop the rules once it matches them for a month" }
                ],
                "score": 10,
                "answer": [1]
            },
            {
                "tags": m2,
                "question": "A bank's credit system lets a model score the risk, lets a rule engine enforce the legal conditions, and sends uncertain cases to a person. What must be tested before go-live?",
                "options": [
                    { "id": 1, "text": "Only the model's accuracy, because the rules are written by experts" },
                    { "id": 2, "text": "Only the rules, because they make the final decision" },
                    { "id": 3, "text": "The model, the rules, and how the two interact" },
                    { "id": 4, "text": "Nothing extra: a hybrid system is safer by design" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": m2,
                "question": "The board is excited about AI and wants the CAIO to promise large savings within a year. Which approach best avoids repeating the pattern behind the two AI winters inside the company?",
                "options": [
                    { "id": 1, "text": "Promise fast results to secure the budget, then adjust later" },
                    { "id": 2, "text": "Label every project as demo, proof of concept or production-ready, measure business KPIs against a baseline, and fund in stages with stop criteria" },
                    { "id": 3, "text": "Commit to one model vendor so the company can move faster than competitors" },
                    { "id": 4, "text": "Pause all AI work until the hype cycle is over" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": m2,
                "question": "A team describes its system as rule-based AI because \"it always gives the same output for the same input\". What is wrong with that reasoning?",
                "options": [
                    { "id": 1, "text": "Nothing: giving the same output every time is what defines rule-based AI" },
                    { "id": 2, "text": "Rule-based AI never gives the same output twice" },
                    { "id": 3, "text": "Only deep learning models are deterministic" },
                    { "id": 4, "text": "A trained model can also be deterministic, so determinism does not separate rule-based from data-driven AI" }
                ],
                "score": 10,
                "answer": [4]
            },
            {
                "tags": m3,
                "question": "In a neural network's training loop, which step actually changes the weights?",
                "options": [
                    { "id": 1, "text": "The forward pass, which computes the prediction" },
                    { "id": 2, "text": "Backpropagation, which computes the gradient of the loss for every weight" },
                    { "id": 3, "text": "The optimizer step, which uses those gradients to update the weights" },
                    { "id": 4, "text": "The loss function, which measures the error" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": m3,
                "question": "The platform team turns on batching for a model API. Requests served per second go up, but users say each answer now feels slower. What explains this?",
                "options": [
                    { "id": 1, "text": "Batching raises throughput, but each request may wait longer, so latency can rise too" },
                    { "id": 2, "text": "Batching always lowers both throughput and latency" },
                    { "id": 3, "text": "The users are wrong: higher throughput always means lower latency" },
                    { "id": 4, "text": "Batching reduces the model's quality" }
                ],
                "score": 10,
                "answer": [1]
            },
            {
                "tags": m3,
                "question": "A team wants a deep neural network to predict customer churn from structured tables of account data. What should the CAIO ask for first?",
                "options": [
                    { "id": 1, "text": "A bigger GPU budget so the network trains faster" },
                    { "id": 2, "text": "A traditional model such as gradient boosting as a baseline to compare against" },
                    { "id": 3, "text": "A generative model that writes churn explanations" },
                    { "id": 4, "text": "Nothing: neural networks are better than other models by default" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": m3,
                "question": "Inference costs for a model are too high, and the team proposes quantization. What should the CAIO expect?",
                "options": [
                    { "id": 1, "text": "Lower cost with no effect on anything else" },
                    { "id": 2, "text": "Faster training, but no change to inference" },
                    { "id": 3, "text": "It only works after buying new GPUs" },
                    { "id": 4, "text": "Smaller, cheaper inference that may lower quality, so quality must be measured on the real workload" }
                ],
                "score": 10,
                "answer": [4]
            },
            {
                "tags": m4,
                "question": "An HR assistant must answer staff questions from policy documents that change every month. Which approach fits best?",
                "options": [
                    { "id": 1, "text": "Fine-tune the model again every month on the new policies" },
                    { "id": 2, "text": "RAG: fetch the current documents at answer time and put them in the prompt, without changing the weights" },
                    { "id": 3, "text": "Train a new model from scratch on the policy documents" },
                    { "id": 4, "text": "Prompt the model with no documents and trust its general knowledge" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": m4,
                "question": "In a pilot, a knowledge assistant gives fluent, confident answers, and users start to trust them without checking. Which rule should the CAIO set?",
                "options": [
                    { "id": 1, "text": "Answers that sound confident can be trusted" },
                    { "id": 2, "text": "RAG removes hallucination, so no checking is needed once it is added" },
                    { "id": 3, "text": "Treat every fluent answer as unverified until a source or a person confirms it" },
                    { "id": 4, "text": "Only answers longer than one paragraph need checking" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": m4,
                "question": "What is the key difference between a foundation model and a traditional, task-specific ML model?",
                "options": [
                    { "id": 1, "text": "A foundation model is reused and adapted across many tasks" },
                    { "id": 2, "text": "A foundation model is simply bigger" },
                    { "id": 3, "text": "A foundation model is always generative" },
                    { "id": 4, "text": "A foundation model does not need evaluation" }
                ],
                "score": 10,
                "answer": [1]
            },
            {
                "tags": m4,
                "question": "A system reads scanned invoices (image plus text) and sorts each one into \"approve\" or \"needs review\". How is it best described?",
                "options": [
                    { "id": 1, "text": "Generative but not multimodal" },
                    { "id": 2, "text": "Both multimodal and generative" },
                    { "id": 3, "text": "Neither multimodal nor generative" },
                    { "id": 4, "text": "Multimodal but not generative" }
                ],
                "score": 10,
                "answer": [4]
            },
            {
                "tags": m5,
                "question": "Expense approval follows the same fixed steps every time. A vendor proposes an autonomous AI agent to run it. What is the CAIO's starting position?",
                "options": [
                    { "id": 1, "text": "Use the agent, since agents are the newest approach" },
                    { "id": 2, "text": "A fixed workflow is usually better for a stable process; use an agent only when its flexibility adds measurable value" },
                    { "id": 3, "text": "Use several agents, because more agents make the process more reliable" },
                    { "id": 4, "text": "Let the agent run alone first and add controls if something goes wrong" }
                ],
                "score": 10,
                "answer": [2]
            },
            {
                "tags": m5,
                "question": "An AI agent will restart servers and change configurations in IT operations. Which set of controls fits bounded autonomy?",
                "options": [
                    { "id": 1, "text": "A strongly worded system prompt telling the agent to be careful" },
                    { "id": 2, "text": "Full administrator rights, so the agent never fails for lack of access" },
                    { "id": 3, "text": "Least privilege, human approval for high-impact actions, step and cost limits, an audit trail and a way to stop it" },
                    { "id": 4, "text": "A review of the agent's logs once a quarter" }
                ],
                "score": 10,
                "answer": [3]
            },
            {
                "tags": m5,
                "question": "A team downloads an open-weight model and plans to build a paid product on it. What must the CAIO check first?",
                "options": [
                    { "id": 1, "text": "The licence: being able to download the weights does not mean any use, including commercial use, is allowed" },
                    { "id": 2, "text": "Nothing: open-weight models are open-source, so every use is allowed" },
                    { "id": 3, "text": "Only the GPU cost, because open models are always cheaper overall" },
                    { "id": 4, "text": "Only the model's benchmark score" }
                ],
                "score": 10,
                "answer": [1]
            },
            {
                "tags": m5,
                "question": "A factory wants AI to spot defects on a fast production line where the network connection often drops. What fits best?",
                "options": [
                    { "id": 1, "text": "Send every image to a central cloud model and wait for the result" },
                    { "id": 2, "text": "Train the model on each camera device instead of in the cloud" },
                    { "id": 3, "text": "Wait until quantum computing makes inference faster" },
                    { "id": 4, "text": "Run inference at the edge, near the line, and plan safe model updates, version control and a fallback for the devices" }
                ],
                "score": 10,
                "answer": [4]
            }
        ]
    };

    window.caioStage2Data = data;
})();
