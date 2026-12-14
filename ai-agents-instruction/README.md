# AI agent instructions - My Personal Planet

This folder holds this repo's own instructions for any AI agent or assistant, whatever model or tool it runs on. It is plain Markdown and needs no setup. An agent that works in this repo reads this file first, then the files listed for its task below.

The agents' own workflows are kept outside this repo. This folder covers only what is specific to the repo: its structure, its page rules and its menus.

## The repo

- A static, bilingual personal site served by GitHub Pages. There is no build step.
- Pages live in `pages/`. Each article has a Vietnamese file `name-vn.html` and an English file `name.html` in the same folder.
- Navigation comes from two menu files: `main-menu.js` (English) and `main-menu-vn.js` (Vietnamese). A page appears on the site only after it is registered in both.
- Shared styles and scripts: `pages/pages-styles.css`, `pages/pages-scripts.js`.
- Local preview: `python -m http.server 8765` from the repo root, then open `http://localhost:8765/`.
- After editing a menu file, check it with `node --check main-menu.js` and `node --check main-menu-vn.js`.

## Rules for every agent

- This repo is **public**. Never write private or personal details into any file here: no names of family members, children's ages or progress, or private notes.
- Never invent sources. Every link on a page must be checked live before it is added.
- Ask before registering a new page in the menus.
- Keep this folder tool-neutral: plain Markdown instructions only, no settings or configuration for a particular AI model or tool.

## Instructions by agent

Paths are relative to the repo root.

### en-tutor (English study pages for young learners)

| File | What it holds |
|---|---|
| `ai-agents-instruction/en-tutor/topic-inventory.md` | Levels and folders, wordlist grep commands, placeholder topic pages and their suggested order |
| `ai-agents-instruction/en-tutor/lesson-pages.md` | How to build a topic (lesson) page, word and sentence rules, video markup, menu registration |
| `ai-agents-instruction/en-tutor/plan-pages.md` | Weekly plan pages: file names, page structure, plan menu |

Templates: `pages/studying-en/template-lesson.html`, `pages/studying-en/template-plan-lesson.html`.

### mpp-writer (articles)

| File | What it holds |
|---|---|
| `ai-agents-instruction/mpp-writer/html-menu-rules.md` | Templates, allowed classes, inline SVG diagrams, references markup, file names, `page-meta`, menu registration, final checklist |
| `ai-agents-instruction/mpp-writer/catalog-series.md` | The fixed frame of knowledge-catalog pages (item page and overview page), for the bias and tool series |
| `ai-agents-instruction/mpp-writer/study-notes.md` | The fixed frame of study-notes series (hub with roadmap and mind map, module page, review page), length cap, checklist |
| `ai-agents-instruction/mpp-writer/quizzes.md` | The quiz engine in `quizzes/`: config and question files, writing original questions, menu entry, the answer-key check in the preview |
| `ai-agents-instruction/mpp-writer/series-conventions.md` | Per-series decisions: example scenes already used, file names, menus, open questions |

Each series folder also keeps its own `domain-ubiquitous-language.md`, the series' term dictionary, next to its articles.

Templates: `pages/template-notes.html`, `pages/template-poetry.html`.
