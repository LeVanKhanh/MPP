# Study-notes series

The fixed frame of study notes: a series that turns a course or a body of knowledge into short modules the reader learns in order and tests themself on. Read this file in every mode when the genre is study notes (`SKILL.md` step 3). Follow the frame; do not invent a new layout.

Model: `pages/information-technology/chief-ai-officer-program/`.

---

## 1. When a series is study notes

All three hold:

- The reader's goal is to **learn and remember** a subject (a course, a certification, a field), not to weigh the author's view.
- The content has an order: later modules build on earlier ones.
- Each module can end with questions the reader answers without looking.

A list of peer items looked up one at a time is a catalog (`catalog-series.md`). An argument the author is making is an essay.

## 2. Why the frame looks like this

The frame applies six strategies from learning research: spaced practice, interleaving, retrieval practice, elaboration, concrete examples and dual coding (Weinstein, Madan and Sumeracki, "Teaching the science of learning", *Cognitive Research: Principles and Implications*, 2018, https://doi.org/10.1186/s41235-017-0087-y).

| Strategy | Where it lives in the frame |
|---|---|
| Spaced practice | The roadmap splits the series into stages; module length fits one sitting (section 6) |
| Retrieval practice | `Check Yourself` on every module; the review page |
| Interleaving | The review page mixes questions from several modules inside each stage |
| Elaboration | The role lens in each module ("why does this matter to the person in the role?") |
| Concrete examples | At least one worked example or scenario per module |
| Dual coding | Roadmap and mind map on the hub; a diagram only where a process or structure is easier to see than to read |

Dual coding means a figure carries something the text does not: a sequence, a loop, layers. A figure that repeats a list already on the page is removed.

## 3. Language

- MPP's default (Vietnamese first, English as a translation) holds unless the author asks for one language only.
- When the author asks for English only: write only `NN-name.html` with `lang="en"`, no `-vn.html` files. Both menu files route to the English files; `main-menu-vn.js` keeps Vietnamese titles. Record the decision in `series-conventions.md`.
- The series still keeps `domain-ubiquitous-language.md` in its folder (`ubiquitous-language.md` in the skill), written in the series' language.

## 4. Hub page (`00-overview.html`)

Sections in this order:

1. `page-subtitle`: one line on what the reader will be able to do after the series.
2. **How to Use These Notes**: a `summary-box` that names the module frame (section 5) and how to use `Check Yourself` (answer before scrolling back).
3. **Roadmap**: Figure 1, stages left to right, each stage listing its modules. The review page sits under all stages as a band.
4. **Mind Map**: Figure 2, the subject in the centre and one branch per stage or theme, each branch naming its module numbers. Under the figure, the same tree as a nested list, so the map is readable without the image.
5. **Modules**: a `numbered-outline` of every module, linked, each with a hook line identical to that module's `page-subtitle`. An unwritten module has only its name plus `(in progress)` in `span.helper-text`; do not invent hook lines.
6. A short paragraph linking the area's glossary and resources pages, when they exist.

Diagrams follow `html-menu-rules.md` (inline SVG, `diagram-styles.css`, no colour codes, a unique marker id per page).

## 5. Module page (`NN-name.html`)

1. `page-title`: `Module N · <Topic>`. `page-subtitle`: one-line hook.
2. **In one minute**: a `summary-box` right after the header, opening with the line `<p>In one minute</p>`, then three to five bullets in an `ul.outline-list`. A reader who stops here still has the core.
3. **Two to five topic sections** (`h2.main-point`). Each section has:
   - a one-sentence definition of each new term, in plain words;
   - a table where items are compared on the same columns.
   - Across the module: at least one role-lens paragraph or sub-section (what the person in the role decides or asks; for the CAIO series, `CAIO lens`), placed in the section whose topic leads to a decision, and at least one concrete example or worked case.
4. **Don't Confuse**: two to four pairs that learners mix up, each with the one-line difference.
5. **Check Yourself**: three to six questions in an `ol.outline-list`, no answers on the page. At least one asks the reader to apply the idea to a case or to their own work; none can be answered by copying one sentence from the page.
6. **References** only when the module makes sourced claims (figures, dates, names of studies, standards), with the markup in `html-menu-rules.md`. A module of definitions and the author's frame may have none.
7. Footer: `p.helper-text` with `← Program overview` and `Next: Module N+1 · <Topic> →` (the last module links back to the overview).

## 6. Length

- A module page holds **at most 1,200 words** of body text (tables included, SVG text excluded). Over that, split the module or cut a topic section.
- At most five topic sections per module.
- No paragraph longer than five sentences. Prefer a table or a list where items share the same attributes.

## 7. Review page (last module)

- Questions grouped by roadmap stage; inside a stage, questions from different modules are mixed, not listed module by module.
- Each question links to the module that answers it.
- A sample answer only where the source gives a reviewed answer, inside `<details><summary>Sample answer</summary>…</details>`. Never publish the author's own draft answers.
- End with one **Final Exercise**: an open case that needs modules from at least two stages.
- A series may also get a multiple-choice quiz set for quick recall, next to the review page and never in its place: see `quizzes.md`.

## 8. Source material

- The source is usually the author's course notes. Rewrite in your own words; do not copy slide text or course handouts. A quoted phrase stays under fifteen words, in quotation marks, with its source.
- A question or term that depends on course content not in the source (for example "the framework from week 6") is phrased as "the framework used in your course"; do not fill in a framework you have not seen.
- Every external claim still follows `research-evidence`: verify live, or remove.
- Private material in the source (personal answers, private chat links, names of classmates or employers) never goes into `pages/`.

## 9. Glossary and resources pages

When the area has a terminologies page and a resources page (for AI: `pages/information-technology/ai/`):

- Each new term the series defines gets one card in a section named after the series, in the page's existing card format, plus a `Study module` entry linking the module.
- Standards, frameworks and key papers the series cites go to the resources page. Update `page-meta` on both pages.

## 10. Checklist before a study-notes file is written

- [ ] Hub: roadmap figure, mind map figure plus text tree, module list with hook lines equal to `page-subtitle`
- [ ] Module: `In one minute` box, 2-5 topic sections, at least one role lens, at least one concrete example, `Don't Confuse`, `Check Yourself` with an applied question, prev/next footer
- [ ] Module body ≤ 1,200 words
- [ ] Every figure shows something the text does not
- [ ] No answers in `Check Yourself`; sample answers on the review page only, inside `<details>`
- [ ] Course material paraphrased; nothing private from the source
- [ ] New terms added to the area glossary and the series' `domain-ubiquitous-language.md`
- [ ] Language decision and menu titles recorded in `series-conventions.md`
