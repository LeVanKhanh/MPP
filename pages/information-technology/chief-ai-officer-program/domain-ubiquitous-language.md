# Shared-language dictionary - Chief AI Officer Program

A lookup dictionary so every page of the series, and the CAIO cards in `../ai/terminologies.html`, call each concept by the same name, give it the same meaning, and avoid the same wrong wordings.

**Scope:** `00-overview.html` to `09-review-questions.html`, and the `Chief AI Officer Program Concepts` section of `../ai/terminologies.html`. **Not yet checked:** the rest of `terminologies.html` and `../ai/resources.html`. A term that is not in this file has not been settled.

**When this file and a source disagree, the source wins**; fix the entry.

Contents:

1. [General conventions](#1-general-conventions)
2. [Terms](#2-terms)
3. [Settled wording](#3-settled-wording)
4. [Fixed titles and labels](#4-fixed-titles-and-labels)
5. [Not yet settled](#5-not-yet-settled)

---

## 1. General conventions

- The series is English only. Prose uses British `-ise` spelling (`organisation`, `optimisation`, `prioritise`, `realisation`, `regularisation`); the ML terms `optimizer` and `quantization` keep their usual `-z-` spelling. Proper names and quoted titles keep their own spelling.
- An abbreviation is spelled out at its first use in the series, then used alone: `Chief AI Officer (CAIO)` and `total cost of ownership (TCO)` in Module 1, `RAG (retrieval-augmented generation)` in Module 4, `key risk indicator (KRI)` in Module 8.
- `CAIO` is a role, not a person: "a CAIO", "the CAIO" for the role in one organisation.

---

## 2. Terms

The **Called** column gives the form used on the pages. The **Do not write** column gives the wrong wording a writer easily falls into.

### Role and strategy

| Term | Called | Settled meaning | Do not write | Source |
|---|---|---|---|---|
| Chief AI Officer | `CAIO` after first use | The senior leader who sets AI strategy, coordinates AI capabilities and drives business value from AI across the organisation; the scope of authority depends on the organisation | "the CAIO owns the data platform / all AI" (the role coordinates more than it owns) | `01`, glossary card |
| Decision rights | `decision rights` | Who proposes, who approves, and who answers for (is accountable for) the outcome of an AI use case | "decision rights" as a synonym for approval alone | `01`, `08` |
| Business value | `verified business value`, `realised value` | Measured benefit against a baseline, net of full lifecycle cost | number of models deployed, pilots started or licences issued as a measure of value | `01`, `06` |
| Demo / proof of concept / production-ready | these three labels | Three stages of evidence; each project carries one label | "a working demo" as proof of business value | `01`, `02` |

### Paradigms and how models learn

| Term | Called | Settled meaning | Do not write | Source |
|---|---|---|---|---|
| Rule-based AI | `rule-based AI` (also `symbolic`) | Reasons over explicit rules and knowledge written by experts | that any if/else code is rule-based AI; that determinism separates rule-based from data-driven AI | `02`, glossary card |
| Data-driven AI | `data-driven AI`, `machine learning` | Learns patterns from data | "data-driven AI" as a synonym for deep learning (deep learning is one kind) | `02` |
| Hybrid AI | `hybrid AI` | A system combining learned models and rules, for example a model scores risk and a rule engine enforces policy | that hybrid is automatically better (it costs more to run) | `02` |
| AI winter | `AI winter` | A period when trust and funding for AI fall because results miss expectations | that research stopped (money and trust did) | `02`; Actuaries Institute, *History of AI Winters* |
| Backpropagation | `backpropagation` | Uses the chain rule to compute the gradient of the loss with respect to every weight | backpropagation "updates the weights" (the optimizer does) | `03`; Rumelhart, Hinton & Williams 1986 |
| Optimizer / gradient descent | `optimizer`, `gradient descent` | Uses the gradient to update the weights | "backpropagation" and "gradient descent" as interchangeable | `03` |
| Deep learning | `deep learning` | The branch of machine learning that uses many-layered neural networks to learn representations of data | deep learning = generative AI; deep learning as the default for tabular business data | `03`; Goodfellow et al., *Deep Learning* |
| AI acceleration | `AI acceleration` | Techniques that make training or inference faster or cheaper, each with a trade-off | "buying GPUs" as the whole of acceleration | `03` |
| Quantization / distillation | `quantization`, `distillation` | Fewer bits for weights and activations / a smaller student model trained to imitate a larger teacher | that either is free of quality loss | `03`, glossary card; Hinton, Vinyals & Dean 2015 |

### Foundation models and generative AI

| Term | Called | Settled meaning | Do not write | Source |
|---|---|---|---|---|
| Foundation model | `foundation model` | A model trained on broad data, usually at large scale, adapted to many downstream tasks | foundation model = LLM; foundation model = generative AI; "big" as the defining difference (reuse across tasks is) | `04`, `00` tree; Bommasani et al. 2021 |
| Generative AI | `generative AI` | AI that learns the patterns of data and creates new content (text, images, audio, code) | that generating content verifies facts | `04` |
| Traditional ML | `traditional ML`, `task-specific ML` | A model built mainly for one task; foundation models are machine learning too | "traditional ML" as "not machine learning" or "outdated" | `04` |
| RAG | `RAG (retrieval-augmented generation)` | Fetch relevant documents and put them in the prompt; the weights do not change | that RAG removes hallucination (it reduces it); RAG as a kind of fine-tuning | `04` |
| Fine-tuning | `fine-tuning` | Further training on task data; the weights change | — | `04` |
| Multimodal AI | `multimodal AI` | Processes, combines or generates several modalities | multimodal = generative (a classifier of images and text is multimodal, not generative) | `04` |

### Trends and deployment

| Term | Called | Settled meaning | Do not write | Source |
|---|---|---|---|---|
| Open-source AI | `open-source AI` | Grants the freedoms to use, study, modify and share the system | "open-source" for a model whose weights can merely be downloaded | `05`; OSI, *Open Source AI Definition 1.0* |
| Open-weight AI | `open-weight AI` | Publishes the trained weights, often under a licence that limits use | that an open model is automatically cheaper or safer | `05` |
| AI agent | `agent`, `AI agent` | Uses a model, state and tools to pursue a goal with some autonomy; chooses its next step | "agent" for a fixed workflow; more agents as automatically better | `05` |
| Orchestration | `orchestration` | Coordinates the steps, tools, agents and business process | — | `05` |
| Bounded autonomy | `bounded autonomy` | Least privilege, human approval for high-impact actions, step and cost limits, audit trail, a way to stop | — | `05`; OWASP LLM Top 10 2025 (excessive agency) |
| Edge AI | `edge AI` | Running inference at or near the source of data instead of only in a central cloud; about where AI runs, not a kind of algorithm | edge AI = training on the device | `05`, glossary card |
| Quantum computing cloud | `quantum computing cloud` | Remote access through the cloud to QPUs or simulators, usually with classical computers | that a simulator can show quantum advantage; quantum AI as mature as edge AI | `05` |

### Scaling and adoption

| Term | Called | Settled meaning | Do not write | Source |
|---|---|---|---|---|
| Enterprise-scale AI | `enterprise-scale AI` | Running AI across many business units with the right reliability, security and economics; platform + people + process + governance | scaling = more compute | `06`, `00` tree |
| Diffusion of innovations | `diffusion of innovations` | Rogers' theory of how an innovation is communicated and adopted over time in a social system | confusing it with diffusion models in generative AI | `06`; Rogers 2003 |
| Adopter categories | innovators, early adopters, early majority, late majority, laggards | Theoretical shares 2.5 / 13.5 / 34 / 34 / 16 %, describing relative adoption time | the shares as a forecast for any company | `06`; Rogers 2003 |
| Five attributes | relative advantage, compatibility, complexity, trialability, observability | Perceived attributes that speed or slow adoption; lower complexity is better | — | `06`; Rogers 2003 |
| Deployment vs. adoption | `deployment`, `adoption` | Live for users vs. actually used well | deployment as evidence of adoption | `06` |
| Maturity model | `maturity model` | Scores AI capability across dimensions and stages; used for prioritisation and finding impediments | that the model improves maturity (it only diagnoses) | `06`, `09` sample answer |

### Risk

| Term | Called | Settled meaning | Do not write | Source |
|---|---|---|---|---|
| Three layers of AI risk | technical, ethical, societal | Does it work? / Is it fair and respectful? / What does it do to jobs, freedoms and trust? The layers overlap | that passing technical tests makes a system ethically acceptable | `07` |
| Hallucination | `hallucination` | Plausible but false or ungrounded output | hallucination = any false output (every hallucination is a false output, not the reverse) | `07` |
| Model drift | `model drift`, `drift` | Change over time that makes a model fit its environment less well (data drift, concept drift) | drift = degradation (drift does not always cause a measured drop) | `07`, glossary card |
| Performance degradation | `performance degradation` | A measured drop in quality or speed, from drift or other causes | — | `07` |
| Data poisoning | `data poisoning` | Deliberate manipulation of training or fine-tuning data | — | `07`; OWASP LLM Top 10 2025 |
| Prompt injection | `prompt injection` | Untrusted text in input or documents overrides the intended instructions | the prompt as a security boundary | `07`, `05`; OWASP LLM Top 10 2025 |
| Overfitting | `overfitting` | The model memorises training data, noise included, and generalises poorly | overfitting = data leakage | `07`, glossary card |
| Data leakage (ML) | `data leakage` | Information that should not be available (future data, test labels) slips into training or evaluation | bare "data leakage" for exposure of sensitive data (write `disclosure of sensitive data`; Module 7's `Leakage` row names both senses explicitly) | glossary card, `04`, `07` |
| Bias vs. fairness | `bias`, `fairness` | A systematic skew vs. the standard it is judged against; no single fairness metric fits every case | — | `07` |
| Transparency vs. explainability | `transparency`, `explainability` | How and where AI is used vs. why it gave a particular result | — | `07` |
| AI risk register | `AI risk register`, `register` | One record per use case of owner, likelihood, impact, controls and residual risk, across all three layers | — | `07`, `08`, glossary card; NIST AI RMF |

### Governance and controls

| Term | Called | Settled meaning | Do not write | Source |
|---|---|---|---|---|
| Responsible AI | `Responsible AI` (capitalised) | Turning principles (fairness, privacy, security, safety, transparency, explainability, accountability, reliability, human oversight) into controls and processes that can be checked, across the whole lifecycle | Responsible AI as a check at release only | `08`, `00` tree |
| NIST AI RMF | `NIST AI RMF` | A voluntary framework with four functions: Govern, Map, Measure, Manage | — | `08`; NIST AI RMF 1.0 |
| ISO/IEC 42001 | `ISO/IEC 42001` | Specifies an AI management system that can be certified | — | `08`; ISO/IEC 42001:2023 |
| AI risk governance | `AI risk governance` | Clear decision rights + cross-functional alignment + evidence-based oversight + accountability | the CAIO approving every risk alone | `08` |
| Governance vs. risk management | `governance`, `risk management` | Who decides and by what rules vs. identify, assess, treat, monitor | — | `08` |
| Reporting vs. escalation | `risk reporting`, `escalation` | Informs vs. moves the issue to whoever can decide | — | `08` |
| Accountability | `accountability` | Who answers for a decision and its fix | accountability = blame | `08` |
| Mitigation tool groups | detect, document, mitigate, govern | The four groups of practical tools | — | `08` |
| Red teaming | `red teaming` | Authorised adversarial testing from an attacker's point of view | that finding no issues proves the system safe | `08`, glossary card |
| Model card / datasheet | `model card`, `datasheet` | Intended use, limits, evaluation results of a model / how a dataset was made and what it should be used for | — | `08`; Mitchell et al. 2019; Gebru et al. |
| Differential privacy | `differential privacy` | A mathematical limit on how much any one person's data can change the output | differential privacy = anonymisation | `08`; NIST DP guidelines |
| Deployment gate | `deployment gate`, `gate` | A control point with go/no-go criteria that blocks release until they are met | passing a gate = zero risk; gate = approval workflow (who decides vs. the conditions to move on) | `08`, glossary card |
| Ethics by design | `ethics by design` | A checkpoint with criteria, evidence and an owner at every lifecycle stage, from idea to operations | one ethics checklist before release | `08`, glossary card |

---

## 3. Settled wording

| Topic | Write | Do not write | Source |
|---|---|---|---|
| AI winters | Two winters, 1974–1980 and 1987–1993; the Lighthill Report (1973) led to funding cuts; cheaper general hardware replaced Lisp machines | other dates; "AI research stopped"; that a third winter is proven or ruled out | Actuaries Institute, *History of AI Winters* |
| Naming of foundation models | The term comes from Bommasani et al. (2021), Stanford CRFM | that foundation models began in 2021 (transfer learning existed long before) | `04`; arXiv 2108.07258 |
| Foundation models and generative AI | They overlap; neither contains the other | "foundation models are a kind of generative AI" or the reverse | `00`, `04` |
| Rogers' book | *Diffusion of Innovations*, 5th ed., Free Press, 2003; first published 1962 | — | `06` |
| OWASP list | *OWASP Top 10 for LLM Applications 2025* | older list numbers or titles | `05`, `07` |
| Fluent output | Every fluent answer is unverified until a source or a person confirms it | — | `04` |
| How the series judges the role | Verified business value delivered with controlled risk | judged by models deployed | `01` |

---

## 4. Fixed titles and labels

| Place | Label |
|---|---|
| Module title | `Module N · <Topic>` |
| Opening box | `In one minute` (first line of the `summary-box`) |
| Fixed sections | `Don't Confuse`, `Check Yourself`, `References` |
| Role lens | `CAIO lens` |
| Footer | `← Program overview` or `← Module N · <Topic>`, then `Next: Module N · <Topic> →`; the review page links back to the overview |
| Roadmap stages, in figures and headings | `Stage 1 · The Role`, `Stage 2 · The Technology`, `Stage 3 · Scale & Adopt`, `Stage 4 · Risk & Govern` |
| Overview, "How to Use" box | `Check yourself: three to five questions` (the modules have 3 to 5) |
| Review page | `How to practise`, `Sample answer` (the `<summary>` text), `Final Exercise` |
| English menu group | `Chief AI Officer Program` |
| Vietnamese menu titles | `Chương Trình Chief AI Officer`; `Tổng Quan, Lộ Trình & Sơ Đồ Tư Duy`; `1. Vai Trò Của CAIO`; `2. Các Hướng Tiếp Cận AI và Lịch Sử`; `3. Mô Hình Học Như Thế Nào`; `4. Foundation Model và Generative AI`; `5. Xu Hướng và Lựa Chọn Triển Khai`; `6. Mở Rộng và Lan Toả AI`; `7. Ba Lớp Rủi Ro AI`; `8. Quản Trị và Kiểm Soát`; `9. Câu Hỏi Ôn Tập` |

---

## 5. Not yet settled

- **"Open-source" in course questions.** Two review questions (Module 5 and Module 9) keep the course's wording "open-source and proprietary foundation models", which does not draw the open-source / open-weight line. The series' own text follows the OSI definition. Decide whether the questions should name both.
