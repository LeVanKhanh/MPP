# Plan page rules - one page per lesson

A plan is a set of public pages the parent opens on a phone, **one page per lesson (session)**. Each page says exactly what to do in that session and links into the lesson page, so nothing has to be searched for. The parent shares these pages with other families, so they must work for any child.

What goes into a week (order of weeks, the activities in a lesson, spacing) is planning method and stays with the en-tutor skill. This file covers only the pages.

## 1. Files and names

- One file per lesson: `pages/studying-en/<level>/plans/<course>/week-<NN>-<topic>-lesson-<NN>.html`
  - `<course>`: one folder per course book, and week numbers **restart at 01 in each folder**, so a family whose child starts at book 2 begins at "Week 1": `amanda-1`, `amanda-2`, `amanda-3`, `fun-for-starters` (one unit per week), … For plans that follow no course, use `general`. A course folder may have a `toc.html` contents page; when you add a week, link it there too.
  - `<NN>`: two digits (`week-01`, `lesson-03`).
  - `<topic>`: one lowercase English word or a hyphenated pair, from the course unit when the plan follows a course (`hello`, `school`, `family`, `toys`, `body`, `pets`, `food`, `christmas`), otherwise from the topic name in `topic-inventory.md`.
  - If a week has only one lesson, drop the suffix: `week-07-christmas.html`.
- Built from `pages/studying-en/template-plan-lesson.html`.
- Styles and scripts are two folders deeper than lesson pages: `../../../../pages-styles.css`, `../../../studying-en-styles.css`, the same depth for the scripts, and lesson (topic) pages are `../../../topics/<page>.html` (the level's wordlist stays `../../words-list-cambridge-starters.html`, or `../../words-list-cambridge-movers.html` in `a1/`).
- `page-meta` starts with the course and week: `Amanda and Friends 2 · Week 1: Hello | Lesson 1 of 3 | …`.
- Public and shared: no child name, age, school, photos or progress. Write "your child". The audience line is generic: "30 minutes for very young beginners (3–5)", adjusted to the family's session length and age band.
- When the plan follows a school course, the subtitle names the matching unit ("Goes with Amanda and Friends 1 – Unit 5: Pets"). Name the unit only; never copy the course's own pages, stories, characters or activities.

## 2. Each lesson page

Follow the template:

- header with `Week N · Lesson N: Title`, the audience line, the lesson page link, and the course unit if any;
- `lesson-nav` with all lessons of the week (current one `aria-current="page"`);
- **You Need** (lesson 1 also carries the "short activities, stop early, video minutes" note);
- **Today's Lesson**: the micro-activities as `ol.numbered-outline`, minutes in brackets, each with the exact action and a link to the lesson page anchor (`#words`, `#watch-words`, `#sentences`, `#watch-sentences`, `#parents`, `#review`);
- one **Say this** blockquote with the exact English lines (Starters words only);
- `☐ Done`;
- lesson 3 only: a `summary-box` "By the end of this week your child can…" with three concrete can-do lines;
- `lesson-next` links (previous / next lesson, or the lesson page at either end).

The `topic t-<colour>` classes go on the `<article>`, so the lesson nav uses the topic colour.

## 3. Menu (only after the parent agrees)

Only after the parent agrees, add in both menus inside the level folder → the course's plans folder (`Amanda and Friends 1 · Weekly Plans`, VN `Amanda and Friends 1 · Kế Hoạch Tuần`; one folder per course, in course order) → a week folder `Week N: Topic` (VN: `Tuần N: <Chủ đề>`) → one entry per lesson `Lesson N: Title` (VN: `Buổi N: …`). Hash: `#/<level>-<course>-week-NN-<topic>-lesson-NN` (e.g. `#/starters-amanda-2-week-01-hello-lesson-01`, `#/movers-fun-for-movers-week-01-moving-lesson-01`). Weeks in number order. Lesson pages (`hello.html`, `animals.html`…) are in the "Shared Topics" folder, not in the level folder.
