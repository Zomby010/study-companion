# Study Companion

A personal companion for learning to code, starting with **Python** and built so **JavaScript** can be added as a second track. It is modeled on [Trading Companion](https://github.com/Zomby010/Trading-companion): it teaches, checks and records, works offline, needs nothing installed, and keeps your data in your browser.

## How to run

1. Clone the repo (or download the ZIP).
2. Run `./start.sh` (or `npm start`). It needs Python 3 and installs nothing.
3. Open http://localhost:3001 (port 3001, so it can run next to Trading Companion on 3000). Ctrl+C stops it.

You can also double-click `index.html`. Your progress is saved in that browser only (localStorage); use **Settings → Export JSON** for backups.

## What's inside

| Page | What it does |
|---|---|
| **Dashboard** | Choose a track (Python active, JavaScript planned). A "Next step" card with one suggestion and the reason, the roadmap through the four phases and the capstone, progress numbers, streak, and today's step from your plan. |
| **Course** | 12 key study areas for Python, grouped into 4 phases, 24 lessons. Each lesson has an explanation, a worked example (predict the output, then reveal it), a practice task and a quiz with a reason for every wrong answer. A lesson is complete when ticked and its quiz is passed (60% or more). |
| **Examples** | 30 Python study examples (beginner, intermediate, advanced), filterable by area and level. Each has the code, its exact output, why it works and a "try this" change. Every example is run by the test suite, so the shown output is always right. |
| **Real world** | 24 real-world use cases, 2 per study area, with the code you would write in a job (receipts, CSV reports, APIs, SQLite, automation, pandas, decorators…). |
| **Projects** | 12 projects across the learning phases (3 per phase), each with steps, a "done when" checklist you tick, and stretch goals. Finishing one project completes a phase. |
| **Capstones** | 4 final large-scale projects (finance manager, scraping pipeline, REST API, a Python study companion), each with 5 milestones of tasks and a rubric. A readiness check (core lessons, 20 examples, a project per phase, 40 hours, 4 weekly reviews) advises but never locks you out. |
| **Practice** | Spaced review: quiz questions, predict-the-output examples and glossary terms come back after 1, 3, 7, 14 and 30 days, at most 10 at a time. |
| **Planner** | Pick a start date and minutes a day; get a day-by-day plan (lessons, example days, project days, reviews) and download it as `timetable.csv`. |
| **Study log / Review** | Log each session (minutes, topic, confidence, notes). Each week: hours, days, lessons, time by topic and confidence, plus "what went well / what was hard / one thing to change". |
| **Glossary** | 45 Python terms in plain English, searchable, each can go into Practice. |

## Daily reminder (Python)

`python/study_reminder.py` is a standard-library version of the earlier `main.py` reminder. Download `timetable.csv` from the Planner, put it next to the script, then:

```sh
python python/study_reminder.py --start 2026-12-07            # today's step, once
python python/study_reminder.py --start 2026-12-07 --at 09:00 # keep running, remind daily
```

With `pip install plyer` you also get a desktop notification. The CSV uses the same columns as the earlier `main.py` (Day, Week, Topic, Focus, Project, Resource Name, Resource URL), so that script can read it too.

## Adding JavaScript (or another language)

Tracks are plain data files in `js/tracks/`. The JavaScript track (`javascript.js`) already lists its 12 key study areas and 4 phases, so the roadmap shows on the Course page. To activate it, fill in the same shape the Python track uses (lessons, use cases, at least 20 examples, projects, capstones, glossary) and set `status: 'active'`. The content tests check every active track the same way; extend `tests/examples.test.js` to run JS examples with `node`.

## Development

Plain HTML, CSS and JavaScript, no dependencies or build step.

- `js/tracks/python.js`: study areas, lessons, quizzes, real-world use cases, glossary
- `js/tracks/python-examples.js`: the 30 study examples
- `js/tracks/python-projects.js`: phases, phase projects, capstones
- `js/tracks/javascript.js`: the planned JavaScript track
- `js/logic.js`: rules as pure functions (progress, next step, readiness, planner, weekly stats, import checks)
- `js/srs.js`: spaced review
- `js/app.js`: the UI
- `tests/`: `npm test` (Node 18+ and python3). It checks the content, runs every Python example and worked example and compares the output, parses every use case, and tests the logic.
- `python/test_study_reminder.py`: `python -m unittest python/test_study_reminder.py`
