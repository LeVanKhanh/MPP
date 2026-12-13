# Topic inventory - levels, wordlists and topic pages

What exists in `pages/studying-en/` and where. The Starters sentence patterns, the course maps and the planning method stay with the en-tutor skill.

## 1. Levels

| Level | Cambridge exam | Folder | Status |
|---|---|---|---|
| Pre A1 | Starters | `pages/studying-en/pre-a1/` (wordlist + plans) | **Current** |
| All | Shared topic pages | `pages/studying-en/topics/` | Used by every level |
| A1 | Movers | `pages/studying-en/a1/` | Fun for Movers plans started 2026-11-02 (`a1/plans/fun-for-movers/`) |
| A2 | Flyers | `pages/studying-en/a2/` | Later |

Run the grep commands from the MPP root.

Source of truth for Starters vocabulary: the A–Z list in `pages/studying-en/pre-a1/words-list-cambridge-starters.html` (section `#a-z`), copied from the official *Pre A1 Starters Wordlist Picture Book* (Cambridge, 2025). Check a word with:

```bash
grep -io '<li>WORD[^<]*<i>[^<]*</i>' pages/studying-en/pre-a1/words-list-cambridge-starters.html
```

For Movers and Flyers, the A–Z lists (section `#a-z`) and topic lists of the new words at each level are in `pages/studying-en/a1/words-list-cambridge-movers.html` and `pages/studying-en/a2/words-list-cambridge-flyers.html`, copied from the official *Pre A1 Starters, A1 Movers and A2 Flyers Wordlists* (Cambridge, 2025). Each level lists only its new words, so a Flyers learner also needs every Starters and Movers word. Check a word in all three with:

```bash
grep -io '<li>WORD[^<]*<i>[^<]*</i>' pages/studying-en/*/words-list-cambridge-*.html
```

## 2. Placeholder pages and the suggested order

The parent created these empty files; since 2026-11-02 they live in `pages/studying-en/topics/` together with the built pages, shared by every level. Fill each one in place. Fill them in this order unless the profile or the parent says otherwise. The first ten follow the ten picture topics of the official book; `words-list-cambridge-starters.html` already has the word lists and sentences for those ten, so a lesson page goes **deeper** (more sentences, a parent tips box, a review section) instead of copying that page.

| Order | File | Topic | Level fit |
|---|---|---|---|
| 1 | `abc-number.html` | Alphabet, spelling names, numbers 1–20 (Movers units 44, 47, 50 added same-sound pairs, UK–USA word pairs and rhyming words) | Starters core |
| 2 | `body.html` | My body and face | Starters core |
| 3 | `animals.html` | At the zoo, pets | Starters core |
| 4 | `colors.html` | Colours | Starters core |
| 5 | `clothes-things.html` | Clothes | Starters core |
| 6 | `family.html` | Family and people (birthday picture) | Starters core |
| 7 | `food-drink.html` | Food and drinks (built: "Food and Drinks") | Starters core |
| 8 | `vegetables.html` | Fruit and vegetables | Starters core |
| 9 | `home.html` | House and rooms | Starters core |
| 10 | `kitchen.html` | Things in the kitchen | Starters + bonus |
| 11 | `school.html` | Classroom and school things | Starters core |
| 12 | `position.html` | in, on, under, next to, behind, in front of, between (built: "In, On, Under"; above/below/opposite added for Movers unit 49) | Starters core |
| 13 | `opposites.html` | big/small, long/short, clean/dirty, old/new/young (built; Movers/Flyers bonus words tagged; good/better/best and more Movers opposites added for units 42 and 50) | Starters core |
| 14 | `sport.html` | Sports and beach games (built as "Sport" on 2026-11-02: Starters sports first, Movers words tagged; play vs go; -ed past) | Starters core |
| 15 | `doing-action.html` | Action verbs (built as "Actions" on 2026-11-02: run, jump, swim, throw, catch…; hop, skip, climb, dance, skate are tagged Movers; "things we do" phrases added for Movers unit 47) | Starters core |
| 16 | `hobbies.html` | Hobbies, music, drawing, likes (built as "Hobbies" on 2026-11-02: Starters hobbies first, Movers words tagged; like + -ing; play the + instrument; "One day… / Would you like to…?" added for Movers unit 48) | Starters core |
| 17 | `town-city.html` | My street, transport, shops | Starters + bonus |
| 18 | `plurals.html` | Plurals, including mice/feet/men/women/children (built as "Plurals" on 2026-11-03: -s, -es, -ies, special plurals, always-plural words; Movers tooth/teeth, leaf/leaves tagged; menu hash #/topics-plurals) | Starters grammar |
| 19 | `questions.html` | Question words and short answers (built as "Questions" on 2026-11-03: who/what/where/how/which/whose, Movers when/why/how often/how much, short answers, speaking-test tip; menu hash #/topics-questions) Movers units 46 and 49 added yes/no guessing and help-in-class sentences. | Starters grammar |
| 20 | `favourites.html` | My favourite… (review page across topics) | Starters review |
| 21 | `food-beverage.html` | Overlaps `food-drink.html` - ask the parent whether to merge or use it for a café role-play | Ask |
| 22 | `describing-people.html` | hair, eyes, long/short, beautiful, young/old (built as "Describing People" on 2026-11-02; curly, straight, fair, beard, moustache, tall, thin, fat, surprised tagged Movers) | Starters + Movers bonus |
| 23 | `emotions.html` | happy, sad, angry, scary, funny (built as "Feelings" on 2026-11-03: Starters feelings + Movers tired, hungry, thirsty, afraid, frightened, surprised, cry, laugh, what's the matter, why/because; menu hash #/topics-emotions) | Starters + Movers bonus |
| 24 | `daily-activities.html` | morning, go to bed, eat breakfast (built as "Daily Routines" on 2026-11-03: wake up, get up, get dressed, have a shower, clean my teeth, catch the bus, towel, toothbrush, at … o'clock, did/didn't; after-school and evening words added for Movers unit 39; menu hash #/topics-daily-activities) | Mostly Movers |
| 25 | `shopping.html` | shop/store, would like, colours and clothes (built as "Shopping" on 2026-11-03: shop, Movers supermarket/market/buy, kitchen foods, some/any/lots of/only, can I have / we need; menu hash #/topics-shopping) | Starters + bonus |
| 26 | `story.html` | Short picture stories using known words (built as "Telling Stories" on 2026-11-03: Movers past forms went/saw/took/had/ate/bought/came/got/was, yesterday/last weekend, how was it – great/boring/exciting; regular -ed verbs added for Movers unit 34; could/couldn't added for unit 36; menu hash #/topics-story) | Starters review |
| 27 | `shapes.html` | Shapes (built: circle, square, star, shape are Movers bonus words; triangle is a course word) | Starters + Movers bonus |
| 28 | `days-time.html` | Days, time (built as "Days and Time" on 2026-11-03: parts of the day, days of the week, o'clock, always/often/sometimes/never; menu hash #/topics-days-time) | Movers |
| 29 | `weather-seasons.html` | Weather, seasons (built as "Weather and Seasons" on 2026-11-02; seasons are Flyers bonus words) | Movers |
| 30 | `health.html` | Feeling ill, body problems (built as "Health" on 2026-11-02: people who help us, What's the matter?, must / mustn't) | Movers |
| 31 | `jobs.html` | Jobs (built as "Jobs" on 2026-11-03: teacher, doctor, nurse, dentist, farmer, driver, cook, clown, pop star; places of work; I like… / I have to… / had to; "job" itself is Flyers, so say "work"; helping-at-home words added for Movers unit 38; "What's the matter?" pattern for unit 40; menu hash #/topics-jobs) | Movers / Flyers |
| 32 | `countryside.html` | Farm, countryside (built as "Farm and Countryside" on 2026-11-02; Starters farm animals first, Movers words tagged) | Movers |
| 33 | `restaurant.html` | Ordering food | Movers |
| 34 | `hangout.html` | Going out with friends, places (built as "Parties and Going Out" on 2026-11-02: birthday party words, must, invitations, picnic, cinema, café; presents and party talk added for Movers unit 41) | Movers / Flyers |
| 35 | `travel.html` | Travel (built as "Travel" on 2026-11-02: transport, trips, keeping in touch – texts, emails, phone calls; holiday words and "I'd love to…" added for Movers units 43–44) | Movers / Flyers |
| 36 | `materials.html` | What things are made of (built as "Materials" on 2026-11-03 for Fun for Flyers unit 35: wood, metal, glass, plastic, paper, wool, gold, silver; made of; menu hash #/topics-materials) | Flyers |
| 37 | `around-the-world.html` | Around the world (built as "The World Around Us" on 2026-11-02: nature, land and water, sky; renamed from the misspelled placeholder `around-the-word.html` at the parent's request on 2026-11-02; menu hash #/topics-around-the-world) | Movers / Flyers |

"Level fit" is a planning guess from the topic; confirm every word against the wordlist when building the page. A Movers or Flyers topic can still get a page while the child is at Starters, but keep it for later in the plan unless the parent asks.
