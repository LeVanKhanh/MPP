# AGENTS.md - My Personal Planet

This is the entry file for AI agents that work in this repo. It holds only this repo's own rules. The agents' workflows live outside the repo; when an agent works here, it reads this file first, then the rule files listed for it below.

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

## Rule files by agent

Paths are relative to the repo root.

### en-tutor (English study pages for young learners)

| File | What it holds |
|---|---|
| `.agents/en-tutor/topic-inventory.md` | Levels and folders, wordlist grep commands, placeholder topic pages and their suggested order |
| `.agents/en-tutor/lesson-pages.md` | How to build a topic (lesson) page, word and sentence rules, video markup, menu registration |
| `.agents/en-tutor/plan-pages.md` | Weekly plan pages: file names, page structure, plan menu |

Templates: `pages/studying-en/template-lesson.html`, `pages/studying-en/template-plan-lesson.html`.

### mpp-writer (articles)

Not moved yet: its rules are still in `.claude/mpp-writer/`.
