# Conventions of each series

The author's decisions and writing conventions that hold only for one series and are **not about language**: example scenes already used, file names, menus, images, the scope of articles. Terms, names and wording live in the series folder's `domain-ubiquitous-language.md` (see `ubiquitous-language.md` in the mpp-writer skill).

Read the part for the series being written when the mode is `draft`, `refine`, `feedback` or `translate`. Each entry records the current state, not history.

Vietnamese words in backticks are labels that appear on the pages (section titles, menu titles); they stay in Vietnamese.

---

## Management tools and techniques ("Công cụ và kỹ thuật quản lý")

Folder: `pages/reading-studying/management-tools-and-techniques/`. Page frame as in `catalog-series.md` (tool catalog).

### Writing

| Convention | Settled |
|---|---|
| Section 4 | Title `Cách Áp Dụng` ("How to Apply"; a series about tools to use correctly, not mistakes to reduce), with no extra clause added to the title. The content is four principles derived from the mechanism (`catalog-series.md` section 3.5), not a multi-step rollout procedure |
| Length | No word ceiling and no word floor. No `refine` round may cut a paragraph for length when the four runs in `catalog-series.md` section 2 do not show it to be excess |
| Illustrative figures in `Tình Huống Áp Dụng` (Application scenario) | Chosen so that the scenario reaches the goal that was set |
| Images | An article named after a diagram must have the diagram (`catalog-series.md` section 3.1). Styles are in `pages/diagram-styles.css`; the article only adds `<link rel="stylesheet" href="../../diagram-styles.css">`; do not copy a `<style>` block into the article; a shape with no class yet gets a new class in the shared CSS file. Model: `12-gantt-charts-vn.html`. FMEA (a table) and SOP (a document) have no diagram |

### Scenes already used, not to be reused in another article

| Article | Scenes |
|---|---|
| 5S | a 5S week at a spare-parts store; an accounting office hunting for vouchers; forty minutes to repair a machine |
| PDCA | a canteen weighing leftover rice; a customer-support team running all four steps; two clinics; an accounts-payable team whose business-trip expense claims get sent back |
| A3 | an A3 sheet about a warehouse delivering late; thirty slides; a foreman filling in seven boxes; a new employee on day one without a computer |
| Fishbone diagram | a meeting about invoices |
| Gantt chart | a status meeting, "this part is done before the 28th"; fifteen tasks across four departments; the Testing bar; a 40-person company clearing out its office |
| Pareto analysis | a packaging print shop; an apartment-building maintenance team; a 30-room hotel |
| FMEA | a supermarket chain with two-hour delivery; a 400-guest customer conference; a language centre collecting fees by QR code |
| SOP | a steam steriliser in a laboratory; a chain of 12 coffee shops; a bakery with two ovens |
| Process flowchart | an online shop refunding returned goods; a training office issuing transcripts; a phone repair shop |
| SIPOC diagram | a dental clinic making porcelain crowns; a furniture store delivering orders; the monthly management report |
| Value stream map | a garment workshop sewing uniform shirts for schools; a bank branch disbursing home loans; a laundry with pickup and delivery |
| Work breakdown structure (WBS) | a kindergarten opening its second site (Figure 1); an insurance company launching a claims app; a family renovating an old 70 m² flat |
| Critical path method (CPM) | a graduating class's yearbook (Figure 1); a restaurant opening late because of the fire-safety inspection; an eight-store pharmacy chain moving to new sales software |
| Earned value management (EVM) | rooftop solar for 10 factory buildings (Figure 1); a software company building a clinic-booking app, five features all reported at 85%; a distributor moving warehouses, 4,000 pallets |
| SMART goals | a medical-equipment sales manager, blood-pressure monitors in three Mekong Delta provinces; an 18-store electronics chain hiring sales staff in 20 days; a gym keeping new members until week 8 |
| Objectives and key results (OKR) | a children's English-learning app company, "parents see their child study every week"; a nine-store bookshop chain, OKR scores in 40% of the quarterly bonus; a sleeper-bus operator on the Ho Chi Minh City - Đà Lạt route, 24 trips a day, bus turnaround time |
| Key performance indicators (KPI) | a water utility choosing three KPIs out of more than two hundred figures; a class-B driving school, 120 learners, a first-time pass-rate KPI with the denominator shrinking from 120 to 90; a construction company with six sites, a shared KPI for the supply process: the share of material requests arriving by the needed date, with the purchasing department's part and the site manager's part measured separately |

### Overview page, menu, files

| Convention | Settled |
|---|---|
| Video on the overview page | None, and this is a decision: no video is both on the topic "management tools in general" and verifiable. Not a missing-item error |
| Table of contents on the overview page | Lists all 30 tools, grouped by kind of work. A written article comes with a hook line identical to its `page-subtitle`; an unwritten one has only its name plus the label `(đang viết)` ("being written") in `span.helper-text`; do not invent hook lines. When an article is finished: replace the label with the hook line, update the count of written articles in `intro-text`, update the overview page's `page-meta`, and update the EN version in the same turn when the article already has one |
| Menu | The parent group is a folder node with no `route`; the overview entry goes first in the group, named `Tổng Quan <Tên Series>` / `<Series Name> Overview`, with `hash: "#/management-tools-and-techniques"` identical in both menu files. Article entries go after the overview entry, in the reading order of the table of contents |
| File names | `NN-article-name-vn.html` / `NN-article-name.html`, a two-digit prefix, the same NN for both versions |
| Placeholder files | Each unwritten tool has a pair of 0-byte files so that links in the table of contents do not break; an empty page rendering blank is a known state |

---

## Scrum, Agile and More

Folder: `pages/information-technology/agile-software-development/scrum-agile-and-more/`.

| Convention | Settled |
|---|---|
| Article 8 and similar extension articles | A **research reading**, not a playbook; deliberately without a real case. When reviewing: do not deduct for missing personal observations (`voice-guide` section 4.4 is met through "a reading that differs from the common one"); do not propose trimming the evidence-limits part, because the density of caution is a feature of this kind of article |
| Article 9 | The case "a team missed the Sprint Goal three Sprints in a row" is a constructed case. A real case about renegotiating the Product Owner's authority with management would lift the article most, if the author has one |

Waiting for the author's decision:

- **Section order of article 8.** The model in the raw notes is `Product boundary → Team boundary → Technical boundary → Coordination mechanism → Scaling framework`, but the article puts the part "One Product or many Products" after the four ways of handling.
- **"Case Mars" in article 7.** The paragraph on the chain Testing Agent → Support Agent → Development Agent → Spec Agent is written as a general pattern, marked `<!-- CẦN XÁC MINH -->` ("needs verification"), waiting for the author to supply the real details.
- **Link between articles 4 and 9.** Article 9 sits at the level of organisational conditions; the "manager accountability" part of article 4 (feedback quality, opportunity allocation, support plan, fair calibration) has no cross-link to article 9 yet.

---

## Chief AI Officer Program

Folder: `pages/information-technology/chief-ai-officer-program/`. Page frame as in `study-notes.md`.

| Convention | Settled |
|---|---|
| Language | English only, the author's decision: the subject is learned in English. No `-vn.html` files |
| Files | `00-overview.html` (hub), `01`-`08` modules, `09-review-questions.html` |
| Roadmap stages | Stage 1 The Role (M1), Stage 2 The Technology (M2-M5), Stage 3 Scale & Adopt (M6), Stage 4 Risk & Govern (M7-M8); M9 reviews all four, used after each stage |
| Role lens | Every module has at least one `CAIO lens`: what a Chief AI Officer decides or asks about the topic |
| Menu | A folder group inside the `AI` group: `Chief AI Officer Program` / `Chương Trình Chief AI Officer`. Overview entry first, `hash: "#/caio-program"`; modules `#/caio-NN-<slug>` in reading order. Both menu files route to the English files; `main-menu-vn.js` has Vietnamese titles |
| Glossary and resources | Terms go to the `Chief AI Officer Program Concepts` section of `pages/information-technology/ai/terminologies.html`, each card with a `Study module` entry. Standards and key papers go to the `Frameworks, Standards and Key Papers` section of `pages/information-technology/ai/resources.html` |
| Source | The author's course knowledge base. Course review questions are reworded; the author's own answers are not published. The one sample answer (benefits of maturity models, Q12 in the source) comes from the refined answer in the source |
| Quizzes | Folder `quizzes/`, frame in `quizzes.md`. One practice set per roadmap stage: `stage1-role.js` (11 questions, 15 min), `stage2-technology.js` (16, 20 min), `stage3-scale-adopt.js` (11, 15 min), `stage4-risk-govern.js` (15, 20 min); pass mark 70%. Exam mode: `Mixed Exam · All Four Stages`, 25 questions in 35 min, weighted by stage tag 20 / 32 / 20 / 28%. Menu: one `Quizzes` / `Bài Quiz` entry at the end of the group, `hash: "#/caio-quizzes"`, both menu files to `quizzes/quizzes.html` (English only). When a module changes, update the questions tagged with it |
| Topics not in the quizzes | Left out because the pages do not explain them yet, or the author ranks them low: low-code democratisation, quantum computing, diagnosing maturity without blame. Add questions when a module covers them |

Waiting for the author's decision:

- **Course framework in the maturity-dimensions question (Q13 in the source).** The source does not name the maturity dimensions of the course framework, so the question says "the framework used in your course". Name them if the author supplies the course material.
