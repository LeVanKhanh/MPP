# Quizzes

MPP has one quiz engine that runs timed multiple-choice quizzes from plain question files. Read this file before writing or changing a quiz set. Do not build a quiz into an article page, and do not write a new engine.

Models: `pages/information-technology/microsoft-AI-transformation-leader/quizzes/` (exam prep, Vietnamese menu UI) and `pages/information-technology/chief-ai-officer-program/quizzes/` (study-notes series, English only).

---

## 1. When a quiz fits

- A quiz trains **recall**: does the reader recognise the right idea? It does not train explaining or deciding. A study-notes series keeps its `Check Yourself` questions and review page (`study-notes.md`), and a quiz is added alongside them, never in their place.
- Write a quiz set only from material already published in MPP, so every answer can be checked against a page.
- Ask the author before adding a quiz set to a series, as for any new page.

## 2. The engine

| Part | File |
|---|---|
| Quiz page, English UI | `quizzes/quizzes.html` |
| Quiz page, Vietnamese UI | `quizzes/quizzes-vn.html` |
| Engine and styles | `quizzes/quizzes.js`, `quizzes/quizzes.css` (shared; do not edit for one series) |
| Config template | `quizzes/quizzes-main-template.js` |

The page loads one config file from its URL: `quizzes/quizzes.html?config=../pages/<series folder>/quizzes/quizzes-main.js`. The `config` path is relative to `quizzes/`. Paths inside the config are relative to the config file.

What the engine does, which the questions must allow for:

- It **shuffles the questions and the order of the options** each time.
- When a set has more questions in its bank than `questions`, it draws a random sample.
- A question with one id in `answer` shows radio buttons. A question with two or more ids shows checkboxes and scores only when the reader picks **exactly** those options; there is no partial credit.
- After submitting, the reader sees which answers were right, but **no explanation**. The tags are the only pointer back to the page that teaches the point.
- Submit opens a browser `confirm` box ("Are you sure you want to submit?").

## 3. Files in a series

Put them in a `quizzes/` folder inside the series folder:

- `quizzes-main.js`: the config.
- One question file per set, named after what it covers, for example `stage1-role.js`.

### Config (`quizzes-main.js`)

- `window.quizzesConfig`: a list of practice sets. Each set has `duration` (minutes), `questions` (how many to show; at most the bank size), `passingScore` (percent), `quizName`, `questionsBank` (a list of `{ script: "<question file>", globalVar: "<name>" }`) and `categoryPercentage` (`[]` for a single-topic set).
- `window.quizzesExamConfig` (optional): mixed exam sets. List every question file in `questionsBank`, and weight the mix with `categoryPercentage: [{ tag: "<exact tag>", percentage: <n> }, …]`. The tag must match a question tag exactly (case and spaces are ignored). Without `quizzesExamConfig`, the engine builds a full exam from all banks itself.
- Timing used so far: 15 minutes for 11 questions, 20 for 15-16, 35 for a 25-question exam. Pass mark 70%.

### Question file

Wrap it in a function and set one global variable, unique within the config (prefix it with the series, for example `caioStage1Data`):

```js
(() => {
    const tags = ["<Series>", "<Stage or domain>", "<Module N · Title>"];
    const data = {
        "questions": [
            {
                "tags": tags,
                "question": "<scenario, then the question>",
                "options": [
                    { "id": 1, "text": "…" },
                    { "id": 2, "text": "…" },
                    { "id": 3, "text": "…" },
                    { "id": 4, "text": "…" }
                ],
                "score": 10,
                "answer": [2]
            }
        ]
    };
    window.<globalVar> = data;
})();
```

- `tags`: the series, the stage or domain used for `categoryPercentage`, and the module that teaches the point, so a reader who misses a question knows where to look.
- `options`: four, with ids 1-4. `answer`: the list of correct ids.
- `score`: the same value on every question in a set, unless the author decides otherwise.

## 4. Writing the questions

- **Original questions only.** Build each one from the published MPP page. Never copy questions from a course, an exam provider or a practice test, even reworded. This repo is public, and course questions are someone else's work.
- **Mostly short scenarios** ("Your CFO offers…, what should the CAIO do?") rather than definitions, so even multiple choice asks for a judgement.
- **One clearly right answer**, which the module page supports. Wrong options are plausible mistakes a learner makes (the pairs in `Don't Confuse` are a good source), not obvious jokes.
- Because options are shuffled: no "All of the above", "None of the above", "Both A and B", or options that refer to each other by position.
- A choose-several question says how many in the question: "(Choose two.)".
- Leave out a topic the series' pages do not explain yet, and record it under the series in `series-conventions.md`.
- Nothing private: no employer, client, colleague or course names, and none of the author's own answers.
- Keep the series' language and its `domain-ubiquitous-language.md` terms.

## 5. Menu registration

- Add one `Quizzes` entry at the end of the series' menu group, in `main-menu.js` and in `main-menu-vn.js` (Vietnamese title `Bài Quiz`). Both use the same `hash`, for example `#/caio-quizzes`, and route to the series' `quizzes-main.js`.
- English-only series: both menu files route to `quizzes/quizzes.html`. Bilingual series: `main-menu-vn.js` routes to `quizzes/quizzes-vn.html`, which shows the engine's Vietnamese UI.
- Adding a set to an existing config needs no menu change: the one `Quizzes` link lists every set.
- Copy the shape of an existing quiz entry (`icon`, `subItems: []`), as `html-menu-rules.md` describes for pages.

## 6. Check before committing

`node --check` cannot see a wrong answer key, and Node may not be installed. Check each set in the local preview (`python -m http.server 8765`, then open the menu link):

1. The set list shows every set with its time, number of questions and pass mark.
2. Start each practice set and pick the `answer` options for every question, then submit. The score must be 100%. Anything lower means an answer key does not match its question.
3. Start the exam set and check that it shows the expected number of questions with the planned spread across tags.
4. The browser console shows no errors.

If the preview cannot show the `confirm` box, say so in the report and how it was handled.

## 7. Checklist

- [ ] Every question built from a published MPP page; nothing copied from a course or practice test
- [ ] Mostly scenarios; one clearly right answer; no position-dependent options
- [ ] Tags name the stage or domain and the module; exam tags match `categoryPercentage` exactly
- [ ] `questions` in each set is at most the bank size; every `globalVar` is unique within the config
- [ ] Menu entry in both menu files, or none needed because the config already has a link
- [ ] Each set scored 100% in the preview with its answer key; console clean
- [ ] Topics left out are recorded in `series-conventions.md`
