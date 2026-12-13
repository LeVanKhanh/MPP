# HTML and menu rules - My Personal Planet

Vietnamese text in the code samples and in backticks (`Đăng ngày:`, `Tài Liệu Tham Khảo`, `Hình 1.`) is what appears on Vietnamese pages; it stays in Vietnamese.

## 1. Choosing the template

| Genre | Template | Note |
|---|---|---|
| Essay, opinion | `pages/template-notes.html` | |
| Technical article | `pages/template-notes.html` | Same template, different voice |
| Article in a knowledge-catalog series | `pages/template-notes.html` | Same template, but the section layout is already fixed in `catalog-series.md` |
| Poetry | `pages/template-poetry.html` | Uses the custom elements `<stanza>` / `<line>`; needs `poetry-style.css` too |

Read the template before writing. Do not invent a new structure.

Extra stylesheets are linked only on pages that actually use them: `poetry-style.css` for poetry pages, `diagram-styles.css` for pages with a diagram (section 3.1).

## 2. File frame for essays / technical articles

```html
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title>Article Title - My Personal Planet</title>
    <link rel="stylesheet" href="../../../pages-styles.css">
    <!-- Add the line below only when the article has a diagram, see section 3.1 -->
    <link rel="stylesheet" href="../../../diagram-styles.css">
</head>
<body>
    <article class="content-article">
        <header class="article-header">
            <h1 class="page-title">Article Title</h1>
            <p class="page-subtitle">One sentence that states the argument, not an advertising line</p>
            <p class="page-meta">Đăng ngày: <time datetime="2026-08-02">2 Tháng 8, 2026</time></p>
        </header>

        <section class="content-section">
            <h2 class="main-point">Section title</h2>
            <p class="intro-text">The section's opening paragraph.</p>
            <div class="sub-section">
                <h3 class="sub-point-1">Sub-item title</h3>
                <p>Content.</p>
            </div>
        </section>
    </article>

    <script src="../../../pages-scripts.js"></script>
</body>
</html>
```

**Required checks:**

- `lang="vi"` for `-vn.html` files, `lang="en"` for EN files.
- `<title>` in the form `Title - My Personal Planet`.
- **The number of `../` levels must match the folder depth.** Count from the file up to `pages/`:
  - `pages/x.html` → `pages-styles.css`
  - `pages/a/x.html` → `../pages-styles.css`
  - `pages/a/b/x.html` → `../../pages-styles.css`
  - `pages/a/b/c/x.html` → `../../../pages-styles.css`
  - `pages-styles.css`, `pages-scripts.js` and the extra stylesheets (`diagram-styles.css`, `poetry-style.css`) all use the same number of levels, because all four files sit directly in `pages/`.
- `<time datetime="YYYY-MM-DD">` keeps the ISO format in the attribute; the displayed part is written in the article's language.
- Dates are real dates, never in the future.

### 2.1 `page-meta` must match the last edit

**Every time a file is written, `page-meta` is updated.** No exceptions, even for a one-sentence edit. The date is what readers use to know how fresh the content is; leaving it pointing to a day before the latest edit tells readers something false, and that is a worse mistake in a repo that has a whole series on fallacies.

| Situation | Label | Date |
|---|---|---|
| New article, file written for the first time | `Đăng ngày:` / `Published:` | Creation date |
| Existing article, any content edit | `Cập nhật:` / `Updated:` | Edit date |

Change both places, not just one: the `datetime` attribute in ISO, and the displayed part in the article's language.

```html
<!-- VN -->  <time datetime="2026-08-02">2 Tháng 8, 2026</time>
<!-- EN -->  <time datetime="2026-08-02">August 2, 2026</time>
```

When an article moves from its first publication to its first edit, also change the label `Đăng ngày:` to `Cập nhật:` (and `Published:` to `Updated:`).

If one turn edits both the VN and EN versions, both carry the same date. If only one version is edited, change only that version's date; two versions with different dates is correct information, not an error.

Take today's date from the environment; do not infer it from a date already in the file.

## 3. Allowed classes

Use only classes that have styles in `pages/pages-styles.css`:

`content-article`, `article-header`, `page-title`, `page-subtitle`, `page-meta`, `author`, `content-section`, `main-point`, `intro-text`, `sub-section`, `sub-point-1`, `sub-section-nested`, `sub-point-2`, `outline-list`, `nested-list`, `numbered-outline`, `nested-numbered`, `content-table`, `summary-box`, `helper-text`, `video-container`.

Anything else needs an inline `<style>` in that file (the way the pages in `values-creation/` do with `mm-text-tree`). Do not edit `pages-styles.css` for a single article.

### 3.1 Illustrations: inline SVG, not downloaded images

When an article needs a diagram, draw it as inline SVG placed directly in the file. **Do not download chart images from elsewhere.** Diagram images on the internet are almost always copyrighted, and a raster image does not change colour with the dark theme, cannot be zoomed and cannot be read by a screen reader.

**Styles live in `pages/diagram-styles.css`, not copied into each article.** A page with a diagram adds one link line right after the `pages-styles.css` line, counting the `../` levels the same way:

```html
<link rel="stylesheet" href="../../pages-styles.css">
<link rel="stylesheet" href="../../diagram-styles.css">
```

A page without a diagram does not link it, just as `poetry-style.css` appears only on poetry pages. Do not write an inline `<style>` block for diagrams: every class below already exists in `diagram-styles.css`, and a multi-article series in which each article keeps its own copy of the colour variables will drift apart.

Working model: `pages/reading-studying/management-tools-and-techniques/12-gantt-charts-vn.html`.

```html
<figure class="tool-diagram">
    <svg role="img" aria-label="A full sentence describing the diagram" viewBox="0 0 1120 320">
        <rect class="node" x="30" y="38" width="150" height="52" rx="10"></rect>
        <text x="105" y="64">Label</text>
        <path class="arrow" d="M180 64 H235"></path>
    </svg>
    <figcaption><strong>Hình 1.</strong> This sentence says what the diagram shows, without repeating its title.</figcaption>
</figure>
```

Required:

- `diagram-styles.css` is linked, with the right number of `../` levels.
- `role="img"` plus an `aria-label` that is one full sentence. Text inside SVG `<text>` does not replace the `aria-label`.
- A `viewBox`, and no fixed `width` and `height` on the `<svg>` tag.
- **Do not write colour codes directly into `fill` or `stroke`.** Colour comes from classes, and classes take colours from CSS variables, so the diagram changes with `body.dark-theme`. The only exception is `fill="currentColor"` in `<marker>`.
- Number figures `Hình 1.`, `Hình 2.` in order of appearance. The EN version uses `Figure 1.`.

Classes available in `diagram-styles.css`:

| Class | Used for |
|---|---|
| `bar`, `node` | Solid blocks: a task, a step, a settled box |
| `band` | Faint band with dashed border: an uncertain interval, a scope not yet settled |
| `ghost` | Empty block with dashed border: an old position, a dropped option |
| `axis`, `tick` | Axes and tick marks |
| `edge`, `edge-ghost` | Accent marks at both ends of a block |
| `today` | A marker line needing attention, in the warning colour |
| `arrow` | Connecting lines, used with `marker-end` |
| `node-alert`, `arrow-alert` | Blocks and lines with a warning-colour border: a chain to follow, such as the critical path |
| `small` | Secondary text, smaller and lighter |
| `rowlabel` | Left-column labels, right-aligned |
| `note` | A note to the right of a block, left-aligned |
| `alert` | Text in the warning colour |

A shape not covered by this table gets a new class in `diagram-styles.css`; do not put custom styles in the article.

Raster images (`.png`, `.jpg`, `.webp`) are used only when what must be shown is a real object that cannot be redrawn, for example a photo of an original document. Then put it in `images/` in the same folder, always with `alt`, and state the source and copyright status in the `figcaption`.

## 4. References and citations

Citation in the text:

```html
<p>Content that needs a source. <sup><a href="#ref-3">[3]</a></sup></p>
```

The references section, near the end of the article, after the summary:

```html
<section class="content-section">
    <h2 class="main-point">Tài Liệu Tham Khảo</h2>
    <ol class="outline-list">
        <li id="ref-1">Hamblin, C. L. (1970). <em>Fallacies</em>. Methuen. One sentence stating what this source contributes to the article. <a href="https://example.org/..." rel="noopener noreferrer" target="_blank">Đọc bản gốc</a>.</li>
    </ol>
</section>
```

Rules:

- `id="ref-N"` numbered continuously from 1, in order of first appearance in the article.
- Each item has one sentence explaining the source's role, not just a bibliography entry.
- External links always have `rel="noopener noreferrer" target="_blank"`.
- Prefer primary sources: books, papers, official documents. Avoid roundup blogs and AI-generated content.
- Links must be checked to be alive at the time of writing.
- Do not invent sources, page numbers or DOIs. If something cannot be verified, remove that detail from the article.
- The EN version uses `<h2 class="main-point">References</h2>`, and "Xem Thêm" becomes "Further Watching".

## 5. File names and locations

- Vietnamese version: `article-name-vn.html`. English version: `article-name.html`. Both versions sit **in the same folder**.
- File names: lower case, no diacritics, joined by hyphens.
- Articles in a numbered series take a prefix: `01-`, `02-`, or `1-`, `2-`, exactly as that series already does. Look at the files in the same folder and follow them.
- Root folders by topic:
  - `pages/writing-opinion/` - essays, opinion
  - `pages/reading-studying/` - reading and study
  - `pages/information-technology/` - technical
  - `pages/literature/poetry/` - poetry
  - `pages/health/`, `pages/food-and-beverage/`, `pages/the-planet/`

## 6. Registering in the menu

- Vietnamese version → `main-menu-vn.js` (array `mainMenuVn`)
- English version → `main-menu.js` (array `mainMenu`)

Format of a leaf entry:

```js
{
    title: "Name Shown In The Menu",
    route: "pages/reading-studying/fallacy-bias-debate/fallacy/01-fallacy-vn.html",
    hash: "#/fallacy-theory",
    icon: "fas fa-file-alt",
    subItems: [],
},
```

Format of a group:

```js
{
    title: "Group Name",
    icon: "fas fa-folder",
    subItems: [ /* child entries */ ],
},
```

Rules:

- **`hash` must be identical in `main-menu-vn.js` and `main-menu.js`** for the same article. The router (`scripts.js`) matches pages by hash, so a mismatched hash loses the page when the language changes. `route` differs (one side is `-vn.html`).
- `hash` is written as `#/article-name-without-diacritics`, with no `-vn` suffix.
- `route` is the path from the **repo root**, always starting with `pages/`, without `./`.
- `icon`: `fas fa-file-alt` for articles, `fas fa-folder` for groups, `fas fa-home` for the home page.
- Leaf entries still need `subItems: []`.
- Keep the trailing comma after every property and every entry, as in the existing style.
- Order within a group follows the series' reading order, not the alphabet.
- After editing, re-read the edited part to make sure the JS array syntax is not broken.

These two menu files also act as a **mapping tree**: when you know only an article's name and not its path, grep `title` in `main-menu-vn.js` to find its `route`.

## 7. Poetry page structure

```html
<article class="poetry-article">
    <header class="poetry-header">
        <h1 class="poem-title">Poem Title</h1>
        <p class="poem-author">Author</p>
        <p class="poem-meta">Year • Collection</p>
    </header>
    <div class="poetry-content">
        <stanza class="poem-stanza">
            <line class="poem-line">A line of the poem</line>
        </stanza>
    </div>
    <footer class="poetry-footer">
        <p class="poem-notes"><strong>Ghi chú:</strong> Context, origin, reflections.</p>
    </footer>
</article>
```

Poetry pages need both stylesheets: `pages-styles.css` and `poetry-style.css`, with `../` levels counted as in section 2.

## 8. Checks before calling it done

- [ ] The right template for the genre
- [ ] `lang` matches the language
- [ ] CSS and script paths have the right number of `../` levels
- [ ] Only existing classes are used, or an inline `<style>` comes with them
- [ ] An article with a diagram links `diagram-styles.css` with the right `../` levels, and has no inline `<style>` block left for diagrams (section 3.1)
- [ ] Illustrations are inline SVG, with `role="img"` and `aria-label`, and no colour codes written directly into `fill`/`stroke`, so they also change in the dark theme (section 3.1)
- [ ] `<time datetime>` is valid ISO, and the date is not in the future
- [ ] `page-meta` is changed to the date of this edit, both `datetime` and the displayed part (section 2.1)
- [ ] The right kind of label: `Đăng ngày:` for a new article, `Cập nhật:` for an edited one
- [ ] Every `<sup><a href="#ref-N">` has a matching `id="ref-N"`, and the other way round. Numbers run in order of first appearance in the article, and the order of `<li>` items in the reference list matches the numbers
- [ ] Every external link has `rel="noopener noreferrer" target="_blank"`, and is alive
- [ ] Registered in the menu file for the right language, with a `hash` matching the other language version
- [ ] No `CẦN XÁC MINH` ("needs verification") note left behind
