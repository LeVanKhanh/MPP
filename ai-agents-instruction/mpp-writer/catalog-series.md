# Knowledge-catalog series - My Personal Planet

The fourth genre, next to essays, technical articles and poetry. The reference model is the cognitive-bias series in `pages/reading-studying/fallacy-bias-debate/bias/`: one overview page (`01-cognitive-bias-vn.html`) plus 22 item pages, one bias per page, all sharing one frame.

Read this file when the article being written belongs to a list of many peer items. Do not read it when writing a stand-alone essay.

The series are written in Vietnamese. Section titles, labels and phrases in backticks or quotes are exactly what appears on the Vietnamese pages, so they stay in Vietnamese, with an English gloss where it helps.

---

## 1. Recognising the genre

It is a catalog series when all three of these hold:

- The topic is **a list of many peer items**, each able to stand as an article of its own (23 biases, N fallacies, N mental models, N statistical biases).
- Readers usually **look up one item**, rather than reading in order from start to finish.
- Each item answers **the same set of questions**: what it is, what it looks like in real life, who has measured it, what to do to be less caught by it.

If one of the three is missing, it is a multi-part essay series (like the Scrum series), not a catalog. In an essay series each part has its own layout and does not use the frame here.

**The strength of this genre lies in the repetition of the frame, and so does its risk.** The same frame helps readers look things up fast and helps the writer miss nothing. But the same frame is also the perfect machine rhythm: twenty articles with the same layout very easily become twenty articles with the same voice. Section 6 exists to fight exactly that.

## 2. Two kinds of page

| Kind | Number | Role |
|---|---|---|
| Overview page | `01-` | The shared definition, the table of contents, the history and limits of the whole field |
| Item page | `02-` onwards | One item, with all six or seven sections (section 3) |

**No word ceiling, and no word floor either.** These are reference articles: readers come for usable knowledge, so the test is concise and complete, not short. A long article in which each paragraph does its own job is at its right length. A short article with three paragraphs saying the same thing is already too long.

Without a number, there must be another check, and it runs **on each paragraph**, not on the total word count:

- Can each paragraph be given a "this paragraph does" sentence **different from the paragraph before it**? If not, merge or remove.
- A sentence that summarises what was just said goes, as in `voice-guide.md` section 4.3 (in the mpp-writer skill).
- A section that is explaining another item in the list on its behalf gets cut back, leaving the room for that item's own article.
- A part that can be cut while readers can still answer all four questions of the genre (what it is, what it looks like in real life, who has measured it, what to do about it) is excess.

These four checks fully replace counting words. **Cutting a paragraph for length, when none of the four checks shows where it is excess, is cutting into the content.** Equally, a short article is not a mistake if it answers everything and no paragraph repeats; do not write more to make it thicker.

## 3. Item page frame

Six sections for a catalog of thinking errors, seven for a catalog of tools (adding `Tình Huống Áp Dụng`). In exactly this order, nothing added, nothing removed:

| # | `<h2 class="main-point">` | Required content |
|---|---|---|
| 1 | `Định Nghĩa` (Definition) | Thinking error: `intro-text`, one mechanism paragraph, one `content-table`, one video. Tool: three `sub-section`s, what it is / why it is needed / limits (section 3.1) |
| 2 | `Ví Dụ` (Examples) | `intro-text`, one to three `sub-section`s with `sub-point-1` (section 3.3) |
| 3 | `Một Vài Nghiên Cứu Về <Tên Mục>` (Some research on <item name>) | `intro-text`, one `sub-section` with four labelled paragraphs, plus a `Phản biện:` paragraph when present (section 3.4) |
| 4 | `Chiến Lược Giảm Thiểu` (Mitigation strategies) or `Cách Áp Dụng` (How to apply) | `intro-text`, one `ul class="outline-list"` with four items |
| 4b | `Tình Huống Áp Dụng` (Application scenario; tool catalogs only) | `intro-text` stating the situation, an `ol class="outline-list"` of steps, one result paragraph (section 3.6) |
| 5 | `Tóm Tắt` (Summary) | `summary-box` containing `<strong>Điểm Chính:</strong>` |
| 6 | `Tài Liệu Tham Khảo` (References) | `ol class="outline-list"` |

For a tool catalog, readers are working people who want to use the tool correctly, and each article answers five questions: what it is, why it is needed and what it cannot do; how people really use it; how much value it creates, by what has been measured; how to use it correctly and when it breaks; how to apply it step by step to a concrete problem. **The mechanism is the thread through the whole article**: stated in "why it is needed", `Cách Áp Dụng` derives from it, `Tình Huống Áp Dụng` shows it running.

The section 3 title carries the item's full name: `Một Vài Nghiên Cứu Về Thiên Kiến Neo Giá`. It is the only place in the frame with a proper name.

The section 4 title depends on what the catalog is about, and there are only two choices:

| The catalog is about | Section 4 title |
|---|---|
| An error to reduce (biases, fallacies, thinking traps) | `Chiến Lược Giảm Thiểu` |
| A tool to use correctly (5S, SWOT, OKR, Gantt charts) | `Cách Áp Dụng` |

**A section title is a functional label, not a place to write well.** `Cách Áp Dụng Mà Không Biến Thành Hình Thức` ("How to apply without turning it into a formality") is wrong, even though it is true to the content: it stuffs the article's argument into a place meant only to tell readers which section they are in. This genre needs scientific rigour and practicality first; save the literary touch for the sentences inside. The same rule applies to all six titles: no added adjectives, no added clauses.

### 3.1 `Định Nghĩa` (Definition)

- The `intro-text` does two jobs in one paragraph: says what the item is in plain language, then **lands on a concrete situation within that same paragraph**. Model: once anchoring is defined, it goes straight to the jacket with a struck-through price. Do not end the opening paragraph at the abstract level.
- The next paragraph states the **mechanism**: how it works, the technical name of the mechanism if there is one, who named it and when, with `<sup><a href="#ref-1">[1]</a></sup>`.
- Then the diagram (if any, see just below), then the table, then the video. This order is fixed.

**Tool catalogs** replace the three bullets above with three `sub-section`s with fixed titles, no `intro-text`, and no lead-in sentence repeating the title:

| `sub-point-1` | Content |
|---|---|
| `<Tên Công Cụ> Là Gì` (What <tool name> is) | What it is in plain language, landing on a concrete image (an invented image opens with "Giả sử" ("Suppose"), so it is not read as a real event), who created it and when, with a source; then the diagram (if any), then the video |
| `Tại Sao Ta Cần Dùng Nó` (Why we need it) | Opens with a situation that breaks without the tool, then the mechanism by which the tool handles it. The reason must trace back to a figure in the research section |
| `Giới Hạn Của Công Cụ Này Là Gì` (What this tool's limits are) | What the tool cannot do, then the comparison table (section 3.2) |

Detailed history, disputes about dates and lists of variants do not belong in this section. When a tool's original version differs from the common version, the `Là Gì` paragraph states which version the article checks examples against, and every checking question in the article comes from that version.

**When the tool's name is the name of a diagram, the article must have that diagram.** Gantt chart, burndown chart, Pareto chart, fishbone diagram, flowchart, value stream map, risk matrix, decision matrix, RACI matrix: readers cannot grasp the tool until they have seen its shape, and no paragraph replaces one look. Put the diagram **right after the mechanism paragraph and before the comparison table** (tool catalogs: in the `Là Gì` sub-section), because the comparison table already assumes readers can picture it. Markup and technical constraints are in `html-menu-rules.md` section 3.1.

A tool that is a procedure rather than a diagram does not need one: 5S, PDCA, SOP, A3, OKR. Forcing a diagram on them usually produces five boxes joined by arrows, that is, the headings copied out as graphics.

Two rules for the diagram's content, because this is where diagrams easily slide into decoration:

- **The diagram must have real content, not an empty frame.** A four-box risk matrix labelled "High", "Low" teaches nothing; the same matrix with four concrete risks placed in the right boxes shows what the tool sorts by.
- **The diagram must illustrate exactly the mechanism the article has just stated**, not a generic picture of the tool. If the mechanism is "the bar has two sharp ends while the estimate behind it does not", the diagram must show that, not a sample chart from software.

### 3.2 The `content-table` must be a comparison

The table here is not a list. It is where readers see the gap at a glance.

Three columns: the left column is the situation, the two right columns are two different outcomes of **that same situation**. Two columns: the left column is what is seen, the right column is what is missed.

| Passes | Does not pass |
|---|---|
| `Tình huống \| Neo thấp \| Neo cao` (Situation \| Low anchor \| High anchor) | `Thuật ngữ \| Định nghĩa` (Term \| Definition) |
| `Điều được nhìn thấy \| Điều bị bỏ sót` (What is seen \| What is missed) | `Ví dụ 1 \| Ví dụ 2 \| Ví dụ 3` (Example 1 \| Example 2 \| Example 3) |
| `Sự kiện khách quan \| Diễn giải của người ủng hộ \| Diễn giải của người phản đối` (Objective fact \| Supporter's reading \| Opponent's reading) | `Ưu điểm \| Nhược điểm` (Pros \| Cons) |

The number of body rows is decided by the content, with no ceiling: an item with five steps gets five rows, and cutting a row for neatness breaks the content. Table cells are short phrases, not full sentences.

If no comparison comes to mind for the item, that is a sign its mechanism is not yet understood. Go back to section 1 before building the table.

### 3.3 Examples: relevant and usable first, all layers second

Examples here have one job: to show readers what the item **looks like when it is used or happens for real**, concretely enough for them to recognise it or follow it. Each example must pass the two checks below before any other requirement of this section:

1. **Relevant.** Is the item clearly present in the example? For a sourced example, the source must name the item: the tool was used, the bias was measured. Sign of failure: the article has to write a paragraph explaining that the example does not really say anything about this item ("no document shows the tool was used", "the source never mentions X"). If it fails, drop the example; do not add hedges.
2. **Usable.** After reading, do readers know one more concrete thing about how to use it (tool catalog) or how to recognise it (thinking-error catalog)? For a tool catalog, the example must show: who used it, for what problem, how it was done or filled in, and what came of it.

**The three layers are a frame to aim for, not a requirement.**

| Layer | Content | Function |
|---|---|---|
| 1 | An everyday situation, told as a familiar scene, with the item at its centre | Readers recognise themselves, or see the tool used step by step |
| 2 | An experiment or study on this very item | Proves it is real and measurable |
| 3 | A real, large-scale case with figures, where the source records the item's presence | For a thinking error: proves it is costly. For a tool: shows how it runs or breaks in real use |

One to three examples. If no example passes both checks for a layer, drop that layer: **an example that fails the checks is worse than no example**, because readers lose a paragraph and learn nothing more about the item. Two examples in the same layer are allowed when each shows a different side of the use.

The section's `intro-text` says what the coming examples are, matching the number of examples actually there. Do not copy the template sentence "thể hiện ở ba mức độ khác nhau" ("shown at three different levels").

Layer 1 **needs no source**, because it does not claim that an event happened; it is a constructed situation. Do not attach figures to layer 1 and then have to find a source for something that never happened. In a sourced example, every figure must be verifiable one by one.

**At most one paragraph of hedging, and shorter than the part telling the facts.** An example that needs more than that to avoid being misread is the wrong example.

For a tool catalog: the kind of example that teaches most is the same tool, two ways of using it, two results. The most common kind of failure is a disaster near the topic whose source never mentions the tool (Concorde, the Boeing 737 MAX and the Sydney Opera House have all had to be removed or hedged). A layer-1 example opens with "Tình huống minh hoạ:" ("Illustrative scenario:") and stands on its own, without relying on the scene told in `Định Nghĩa`.

`sub-point-1` names each example like a headline, not like a category label: `Đêm Trước Ngày Challenger Cất Cánh` ("The Night Before Challenger Launched"), `21 Môi Giới Bất Động Sản, Một Căn Nhà` ("21 Estate Agents, One House"), `Cách J.C. Penney Mất Gần 1 Tỷ Đô Vì Bỏ Neo Giá` ("How J.C. Penney Lost Almost $1 Billion by Dropping Price Anchors"). Not `Ví Dụ Trong Nghiên Cứu` ("Example in Research") or `Trường Hợp Thực Tế` ("Real Case").

### 3.4 The labelled paragraphs of the research section

Within one `sub-section`, four `<p>` paragraphs, each opening with a bold label, exactly these four labels:

```html
<p><strong>Nghiên cứu:</strong> ...</p>
<p><strong>Kết quả:</strong> ...</p>
<p><strong>Kết luận:</strong> ...</p>
<p><strong>Vì sao điều này hữu ích:</strong> ...</p>
```

- **`Nghiên cứu:` (Study):** who, when, what they did. Describe the method well enough for readers to see where the experimental design is tight.
- **`Kết quả:` (Result):** the real figures. Not "the results show a significant difference".
- **`Kết luận:` (Conclusion):** what this study proves, and **only that**. This is the easiest place in the whole article to over-conclude.
- **`Vì sao điều này hữu ích:` (Why this is useful):** the most important paragraph and the one most often written empty. It must change what readers notice from tomorrow, and end on a concrete habit or a concrete question to ask yourself. It must not be a summary of the three paragraphs above in other words.

For a tool catalog, this section first shows the tool's **value and impact**: what it improves, by how much, where, and only then how solid the evidence is. Choose studies in this order: direct measurement of the tool used for its intended purpose, then how widespread it is, then research one level up (the whole method the tool is part of). Talking about value does not mean dropping section 7.2.

When the item has several equally important studies or an unresolved dispute, labels may change to fit reality (`Hiện trạng tranh luận:` "State of the debate:", `Điểm phức tạp:` "Complication:"). Change them because the content demands it, not to avoid repetition.

**The only exception allowing a fifth paragraph.** When the article states the limits of the evidence plainly as in section 7.2, insert a paragraph labelled `Phản biện:` (Counterpoint:) between `Kết luận:` and `Vì sao điều này hữu ích:`. This paragraph builds the strongest version of the side defending the item, then answers it honestly, even when the answer is "this part stands; the article has nothing against it".

Why the exception exists: section 7.2 makes every article state where the evidence is weak, so every article risks becoming one-sided in the opposite direction, that is, criticising the tool without showing readers why people still use it. A learning article must let readers weigh it themselves, not hear only one side.

Three traps in this paragraph. First, **the defending side must be built in its strongest version**, taken from the real arguments of practitioners, not an easy version to knock down. Second, **state which parts the article accepts**; accepting everything or rejecting everything are both ways of dodging the work. Third, **the answer must hit exactly what the defenders say**: if their reasoning merges two things, answer each separately; do not reply only to the easy part.

### 3.5 Section 4 must grow out of the mechanism

The `intro-text` of this section follows exactly one pattern, and this pattern is the most valuable part of the whole genre:

> `<Tên mục>` hoạt động bằng cách `<cơ chế đã nói ở section 1>`, nên cách `<khắc phục / triển khai>` hiệu quả là `<hệ quả trực tiếp của cơ chế đó>`.
>
> ("<Item> works by <the mechanism stated in section 1>, so the effective way to <fix / roll it out> is <a direct consequence of that mechanism>.")

Examples: anchoring takes over your starting point, so the fix is to control which number appears first. Loss aversion depends on the reference point, so the fix is to change or widen the reference point before deciding. 5S makes abnormal states visible, so the way to roll it out is to keep that seeing inside the daily work instead of splitting it off into a parallel inspection process.

Four `<li>` items, each opening with a `<strong>` that is an **action command** ending in a colon, then one explanatory sentence. The explanatory sentence has no full stop at the end.

```html
<li><strong>Tự ước tính độc lập trước khi thấy con số của người khác:</strong> Viết ra con số của riêng bạn trước khi nhìn vào giá niêm yết, để con số đó không thể âm thầm trở thành cái neo của bạn</li>
```

(Gloss: "Make your own estimate before you see anyone else's number: write down your own number before looking at the list price, so it cannot quietly become your anchor".)

Check the four items with three questions:

1. Can the item be derived from the stated mechanism? If not, it is generic advice stuck on; remove it.
2. Can the item be done tomorrow morning? "Be more objective", "be aware of your biases" cannot; remove them.
3. Does the item use a count (items removed, checks made, a score) as its measure of success? If so, ask whether that count will become a new formal target of its own; it usually has to be replaced with a check on reasons, or with an outcome metric measured before and after.

At least one item states clearly **when this method breaks** or **why the obvious method does not work**. Model: "cách phòng vệ thực sự không phải là cố lờ con số đó đi" ("the real defence is not trying to ignore that number").

### 3.6 `Tình Huống Áp Dụng` (Application scenario; tool catalogs only)

`Ví Dụ` shows how others have used the tool, `Cách Áp Dụng` states the principles; this section puts the two together into a problem readers can follow, step by step, to a result.

- **A familiar situation, which may be invented**: office work or daily life, with no specialist knowledge needed. No source needed, no real figures attached; the figures in the scenario are illustrative.
- **Fits the tool, and is a scene of correct use.** Do not force the tool onto a problem another tool fits better. This differs from the layer-1 situation in `Ví Dụ`, where the tool is often misused.
- **The `intro-text` states a problem concrete enough to measure**, then the steps follow the tool's real sequence, each step a concrete action in the scenario. At least one step shows a principle from `Cách Áp Dụng` being used.
- **The scenario must hold itself to the standard of evidence the article teaches**: compare the faulty group with the non-faulty group before assigning a cause, by both count and size, not just whether a threshold was crossed, and treat the comparison as a lead, then weigh the cost of fixing; check that two periods are comparable with a variable the solution itself does not change, check the countermeasure against the very data stated, separate the real outcome metric from the measurement metric, measure before and after with exactly one metric definition, calculate on an activity denominator (room nights, shifts, orders) when the amount of activity can change between periods, and do not strike out a hypothesis when the new data only supports another one. The figures in the scenario are illustrative, so choose them so the scenario reaches its own goal; do not construct a missed result and then have to hedge it.
- **Calculations in the scenario must be checkable.** Any result that depends on a calculation (schedule, slack, rate, cost) gives all the inputs, usually in a small table; different milestones (task finish date, chosen date, hard deadline) each have their own name and are never used interchangeably. Each median, mean or rate states over which units and how many units it is calculated; causes ranked by count are called "most frequent", not "largest", when size has not been measured. When an estimate is placed next to a measurement, both must cover the same time span (opening hours or clock hours), the same scope and the same kind of statistic (mean or median); if the bases differ, say where, and do not explain the gap with a mechanism. A calculation that keeps an observed rate fixed to estimate a future level is called a reference scenario, not a ceiling or a forecast; if the goal is set below or above it, say that is a management decision. Each group's result must follow the operating rules the scenario has stated (schedule, list, trip); any group with an exception states that exception. Labels in the diagram and in the text name a measured segment exactly as the table defines it: a segment measured from milestone to milestone is not called "waiting" when it includes working time.
- **The closing paragraph states the result and the conditions for reaching it.** Do not write "the best way", "always solves it": a constructed scenario cannot prove that.

### 3.7 `Tóm Tắt` (Summary)

A single paragraph in `summary-box`, opening with `<strong>Điểm Chính:</strong>` ("Key Point:"). Three jobs, in order: restate the mechanism, restate the most counter-intuitive point in the article, close with the defensive principle. Do not put any fact, figure or example here that has not appeared above. Each figure in the summary names its study; two figures from two studies do not share one sentence.

### 3.8 References

Use the markup in `html-menu-rules.md` section 4. No ceiling on the number of sources: list as many as the article needs to support all its claims. There is a floor: each sourced example needs its own source, plus a source for the definition part. An excess source is one that stands next to no sentence, not the fifth source.

Embedded videos must be real, checked by opening the URL. Do not infer a YouTube ID from the topic name. If no suitable video is found, drop the video block; do not squeeze in a near-enough video to fill the frame.

## 4. Overview page frame

Seven sections:

| # | `<h2 class="main-point">` | Content |
|---|---|---|
| 1 | `Định Nghĩa` (Definition) | Definition of the whole field, four paragraphs, then a video |
| 2 | `<Tên danh mục>` (the catalog's name, e.g. `Một Vài Thiên Kiến` "Some Biases") | `ol class="outline-list"` listing every item page |
| 3 | `Ví Dụ Kinh Điển` (Classic examples) | Three `sub-section`s, examples at the historical or social level |
| 4 | `Nghiên Cứu Khoa Học` (Scientific research) | History of the field, research methods, limits |
| 5 | `Đọc Thêm` (Further reading) | A `ul` of three items, usually lectures or long videos |
| 6 | `Tóm Tắt` (Summary) | `summary-box` |
| 7 | `Tài Liệu Tham Khảo` (References) | `ol` |

The four paragraphs of section 1 do four different jobs: (a) what this phenomenon is and why it exists, (b) how it differs from the thing it is most easily confused with, (c) knock down the escape route readers will think of at once ("just rely on data and you are fine"), (d) state the real goal of the whole series, and what that goal is **not**.

Each line in the section 2 table of contents has the link to the item page, the item name in bold, then a hook line written as a sentence, not as a definition: "Con số đầu tiên bạn nghe được âm thầm định hình mọi phán đoán sau đó" ("The first number you hear quietly shapes every judgement after it"). This hook line **must match the `page-subtitle` of that item page**. A mismatch is an error; fix both places to the same sentence.

The last paragraph of section 4 is the self-critical paragraph, and it is required: state the places where the field itself has corrected itself, which effects are weaker than popular books describe, which findings have not replicated. An overview page that only praises the field it introduces is an advertisement. The paragraph closes by saying what this does **not** mean, so readers do not flip to the opposite extreme of total scepticism.

The overview page does not retell the content of the item pages. The examples in section 3 must be examples no item page owns.

## 5. Adding an item to an existing series

A new item touches four places. Missing one leaves an orphan article.

1. A new file `NN-item-name-vn.html`, the next number, two digits.
2. A new line in the overview page's table of contents, in reading order, with the hook line matching `page-subtitle`.
3. Menu registration as in `html-menu-rules.md` section 6.
4. An update to the folder's `domain-ubiquitous-language.md`, as in `ubiquitous-language.md` (in the mpp-writer skill).

When the overview page is edited, its `page-meta` date changes too, as in `html-menu-rules.md` section 2.1. The count in the table of contents' `intro-text` ("22 thiên kiến cụ thể", "22 specific biases") must be recounted to match.

Before writing, read `domain-ubiquitous-language.md` and the overview page's table of contents to make sure the item does not already exist under another name, and to know which item is closest to it. When two items are close, the new article must say how it differs from the other one, right in the `Định Nghĩa` section.

## 6. Fighting machine rhythm when twenty articles share one frame

`voice-guide.md` section 4 applies in full to this genre. Four more rules apply only here:

- **No em dash or en dash in prose**, exactly as in `voice-guide.md` section 4.1. The existing bias series was written before this rule and uses em dashes heavily; **that is the only thing in the model that must not be copied**. The only place em dashes are still allowed is as the separator between the item name and the hook line in the overview page's table of contents, because there it is a layout symbol, not prose.
- **The frame repeats; opening sentences do not.** The same frame is regular enough already. The first sentence of each section must be a different kind from the first sentence of the same section in the previous article: do not let twenty articles all open `Định Nghĩa` with "X là xu hướng..." ("X is the tendency..."). Sentences that have already repeated across many articles, not to be reused in a new one: "Ranh giới của ví dụ này cần nói rõ, vì nó dễ bị đọc quá tay" ("The limits of this example need stating, because it is easily over-read"); "thể hiện ở ba mức độ / lộ ra ở ba tầng khác nhau" ("shown at three levels / revealed at three different layers"); "Thứ nó cho thấy (đúng / chỉ) một điều" ("What it shows is (exactly / only) one thing"); "Không có tài liệu nào cho thấy…" ("No document shows…"); "Hãy hình dung…" ("Imagine…") to open a layer-1 example; "Lập luận bênh X mạnh hơn nhiều so với ấn tượng mà…" ("The case for X is much stronger than the impression…"); "Biết trước nó không…" ("Knowing it in advance does not…") to open the last item of section 4. Two patterns repeat on purpose: "`<Tên>` hoạt động bằng cách…" ("<Name> works by…") and the label "Vì sao điều này hữu ích:".
- **No cross-references in prose.** Do not write "như đã nói ở bài thiên kiến xác nhận" ("as said in the confirmation-bias article"). Readers often land directly on an item page. To mention another item, name it and explain it again in half a sentence, or let the link in the table of contents do that.
- **Do not ask for the author's personal observations.** This is where the genre differs most from essays, and it is a deliberate exception to `voice-guide.md` section 4.4. A catalog article is a learning article; readers want usable knowledge, not the writer's experience. Do not insert "theo tôi" ("in my view"), and do not construct a personal story to make the article seem to have a voice. If the author has a real observation that genuinely adds information, keep it, but its absence is not a mistake.

## 7. Where this article beats a dictionary entry

Since this genre does not take a personal voice as its value, it must say what it does take. A catalog article passes when it has all three things below, and all three can be checked from outside.

1. **Real research, read properly.** Do not stop at the definition and illustrative examples. There must be at least one study described well enough for readers to see what it measured, on what sample, and what figure it produced. When citing through a roundup, say so.
2. **The limits of the evidence, stated plainly.** This is the part popular articles on the same topic almost always skip, so it is also where the articles here create the most value. If the evidence is thin, say it is thin; if an effect holds only under narrow conditions, state the conditions; if a study has not replicated, record that. An article that lists only benefits is an advertisement for the tool it introduces.
3. **Practical use, derived from the mechanism.** Section 4 must be something readers can do tomorrow morning, and each item must trace back to the mechanism in section 1. Include at least one place that says when it breaks or what it cannot fix.

These three replace the essay requirement of "the author's own details". An article with all three is not a dictionary entry, even if no sentence in it carries a personal trace, because a dictionary does not choose studies, does not judge the strength of evidence, and does not tell you when not to use something.

## 8. Checks before calling it done

Run after the checklist in `html-menu-rules.md` section 8, not instead of it.

- [ ] The right number and order of sections: an item page has six sections (thinking error) or seven (tool), an overview page has seven
- [ ] Tool catalog: `Định Nghĩa` has exactly the three fixed-title sub-sections and no `intro-text`; the "why it is needed" reason traces back to the research section; the research section shows value and impact
- [ ] Tool catalog: `Tình Huống Áp Dụng` is familiar, is a scene of correct use, its steps follow the tool's sequence, it holds itself to the standard of evidence, its result is not written as "best" or "always", and the goal in the `intro-text`, the last task or milestone in the steps, and the result in the closing paragraph are one and the same milestone (section 3.6)
- [ ] Scoring tools: `Tình Huống Áp Dụng` states the anchors of each scale and records full grounds for at least one row (cause, existing controls, reason for each score, owner); every other row must match the stated anchors; if the result is a combined score (mean, sum, product), say the way of combining is the scenario's choice, and the closing paragraph names the lowest row and what the combined score has not proven
- [ ] Every illustrative figure (constructed examples, diagrams, scenarios) has been added up: groups match totals, percentages match counts, and rankings stated in the text match those figures; every rate (percent, per 100 orders, per 1,000 hours) must be calculated from a whole count chosen first
- [ ] Tool catalog: any step called ranking or prioritising produces a concrete order in the scenario, by exactly one stated criterion; strength of evidence and deadlines are recorded separately, not mixed into the order; a keep-or-drop check on each row is called filtering, and before dropping for good, run one more check on the whole group of dropped rows
- [ ] The section 3 title has the item's full name
- [ ] The section 4 title is exactly one of the two standard names, with no added clause
- [ ] A tool that is a diagram has that diagram, placed after the mechanism paragraph and before the table, with real content rather than an empty frame (section 3.1)
- [ ] Tool catalog: any sentence saying the tool "cannot hold", "cannot draw" or "has dropped" something must say whether it means the default template, the software, or how people usually use it; for something the drawer or the software can add, write "the default template does not have it", not "cannot", but only after checking the symbol and component list of a standard source (ASQ, a standards body); for something in that list as an optional part, write "an optional part, present only when the drawer adds it"; for every tool, each limit stated in `Giới Hạn` must say whether it is an inherent limit or a fault of how it is written, used or updated; for a fault of use, write "may miss", not "cannot record", and the fix belongs in `Cách Áp Dụng`
- [ ] The `content-table` is a comparison, not a list of definitions
- [ ] Each example passes the two checks, relevant and usable (section 3.3): the source names the item, no paragraph explains that the example says nothing about the item, hedging is at most one paragraph. Missing layers are allowed; failing examples are not
- [ ] No example is called a natural experiment or said to "isolate" the tool's effect. Before writing such a sentence, re-read the source for any variables that changed at the same time; if there are, put them in the article
- [ ] All four labelled paragraphs are present, and the `Vì sao điều này hữu ích` paragraph ends on something doable
- [ ] An article that states weak evidence has a `Phản biện:` paragraph, building the defending side in its strongest version and saying which parts the article accepts
- [ ] The section 4 `intro-text` links the mechanism to the fix or the rollout
- [ ] All four items in section 4 derive from the mechanism and can be done tomorrow morning
- [ ] At least one item says when it breaks, or why the obvious method does not work
- [ ] The summary has no new facts, and its counter-intuitive point is supported by a source in the article, not generalised from a constructed scenario
- [ ] A study is described fully: what it measured, on what sample, what figures (section 7.1)
- [ ] The limits of the evidence are stated plainly somewhere (section 7.2)
- [ ] The video has been opened and is on topic, or the video block has been dropped
- [ ] No em dash in prose
- [ ] No "theo tôi" or personal story inserted for the sake of a voice
- [ ] `page-subtitle` matches the hook line in the overview page's table of contents exactly
- [ ] A line has been added to the overview page's table of contents, that page's `page-meta` has been updated, and the count has been redone
- [ ] The folder's `domain-ubiquitous-language.md` has been updated
