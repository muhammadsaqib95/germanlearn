# Sprachweg – Learn German A1 to C2

A self-contained web app for learning German across all six CEFR levels (A1–C2).

- 36 units (6 per level), 500+ words with audio pronunciation
- Grammar lessons, interactive exercises (multiple choice, gap fill, sentence building, matching, dictation, translation) and reading texts
- Key grammar rules for every unit (about 200 in all) plus a searchable grammar-rules page for each level
- 72 sentence breakdowns (each sentence taken apart, with the role and rule for every part)
- 216 grammar-drill questions and 36 real-life scenarios (dialogue with audio plus 144 tasks); every answer is explained
- 288 model sentences with translations, notes and audio, with sentence-building and dictation drills
- Flashcards, vocabulary quizzes, level review quizzes, XP and streaks
- Progress is saved in the browser (localStorage)

## Run

```bash
python3 -m http.server 8765
```

Then open http://127.0.0.1:8765.

## Content

Course content lives in `js/content/`: one file per level (`a1.js` …), plus `extra-a1.js` … with each unit's key rules and model sentences, and `drill-a1.js` … with breakdowns, grammar drills and scenarios. `grammar-a1.js` … hold the per-level grammar reference (pronouns, noun gender, articles and cases, verb tables, adjective endings and more), with tables, rules, examples and a quiz per topic, shown at `#/grammar/<level>`. App logic is in `js/app.js`.
