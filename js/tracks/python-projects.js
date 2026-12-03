/* Python track: learning phases, projects for each phase, and final large-scale capstone projects.
   Every project has steps, a "done when" checklist (ticked in the app) and stretch goals. */
(function (root, factory) {
  'use strict';
  var T = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else { root.TRACKS = root.TRACKS || {}; root.TRACKS.python = Object.assign(root.TRACKS.python || {}, T); }
})(this, function () {
  'use strict';

  var phases = [
    { id: 'p1', title: 'Phase 1: Foundations', weeks: 'Weeks 1 to 3', areas: ['py01', 'py02', 'py03', 'py04'],
      goal: 'Write small scripts with variables, strings, decisions, loops and the four core data structures.' },
    { id: 'p2', title: 'Phase 2: Building blocks', weeks: 'Weeks 4 to 6', areas: ['py05', 'py06', 'py07'],
      goal: 'Organise code into functions, modules and classes; save data to files; handle errors.' },
    { id: 'p3', title: 'Phase 3: Applied Python', weeks: 'Weeks 7 to 10', areas: ['py08', 'py09', 'py10'],
      goal: 'Use the standard library well, test your code, talk to APIs and store data in a database.' },
    { id: 'p4', title: 'Phase 4: Professional Python', weeks: 'Weeks 11 to 14', areas: ['py11', 'py12'],
      goal: 'Automate real work, analyse data, and use advanced features and tooling like a professional.' }
  ];

  var projects = [
    /* ---------------- Phase 1 ---------------- */
    { id: 'pj11', phase: 'p1', title: 'Smart calculator', hours: 3, areas: ['py02', 'py03'],
      brief: 'A command-line calculator that keeps asking for "number operator number" until you type quit.',
      steps: ['Read a line with input() and split it into three parts', 'Convert the numbers with float() and pick the operation with if/elif', 'Handle division by zero and bad input with a friendly message', 'Keep a history list and print it when the user quits'],
      done: ['Supports + - * / // % and **', 'Never crashes on bad input', 'Prints the history at the end', 'Code has comments explaining each block'],
      stretch: ['Support "sqrt 16"', 'Save the history to history.txt'] },
    { id: 'pj12', phase: 'p1', title: 'Number guessing game', hours: 3, areas: ['py03'],
      brief: 'The computer picks a number from 1 to 100; you guess with "higher/lower" hints.',
      steps: ['Use random.randint for the secret', 'Loop with while until the guess is right', 'Count tries and give hints', 'Ask "play again?" at the end'],
      done: ['Hints are correct', 'Invalid input does not count as a try', 'Shows the number of tries', 'Best score of the session is remembered'],
      stretch: ['Difficulty levels with different ranges', 'Limit the number of tries per level'] },
    { id: 'pj13', phase: 'p1', title: 'Contact book (in memory)', hours: 5, areas: ['py04'],
      brief: 'Add, search, list and delete contacts stored as a list of dicts.',
      steps: ['Design a contact as a dict: name, phone, email', 'Write a menu loop: add, list, search, delete, quit', 'Search by part of a name, ignoring case', 'List contacts sorted by name in a neat table'],
      done: ['All five menu options work', 'Duplicate phone numbers are refused', 'Search is case-insensitive', 'Table columns line up with f-string padding'],
      stretch: ['Group contacts by first letter', 'Validate phone numbers with a simple rule'] },

    /* ---------------- Phase 2 ---------------- */
    { id: 'pj21', phase: 'p2', title: 'Expense tracker with CSV', hours: 8, areas: ['py05', 'py06'],
      brief: 'Record expenses to a CSV file and print monthly and per-category summaries.',
      steps: ['Split the code into functions: add_expense, load, summarise', 'Save every expense to expenses.csv with csv.DictWriter', 'Load the file safely if it does not exist yet', 'Print totals per category and per month', 'Move helpers into their own module'],
      done: ['Data survives closing the program', 'Bad lines in the CSV are skipped with a warning', 'At least 4 functions, each doing one job', 'A main() and if __name__ == "__main__" block'],
      stretch: ['Budgets per category with a warning when exceeded', 'Import an M-Pesa or bank CSV export'] },
    { id: 'pj22', phase: 'p2', title: 'Library system with classes', hours: 8, areas: ['py07'],
      brief: 'Model books, members and loans with classes, and save everything to JSON.',
      steps: ['Write Book, Member and Library classes', 'Library.lend(book_id, member_id) and return_book with rules', 'Raise custom exceptions such as BookNotAvailable', 'Save and load the library to library.json'],
      done: ['A member cannot borrow more than 3 books', 'A lent book cannot be lent again', 'Custom exceptions with clear messages', 'Reload gives exactly the same state'],
      stretch: ['Due dates and late fees with datetime', 'An EBook subclass that is never "out"'] },
    { id: 'pj23', phase: 'p2', title: 'Quiz app from a JSON file', hours: 6, areas: ['py05', 'py06'],
      brief: 'Load questions from JSON, ask them in random order and score the user.',
      steps: ['Design questions.json: question, options, answer, explanation', 'Shuffle the questions and number the options', 'Score, and show the explanation after a wrong answer', 'Save each result with the date to results.json'],
      done: ['Questions come from the file, not the code', 'Wrong answers show the explanation', 'Results history is saved', 'A malformed question is skipped with a warning'],
      stretch: ['Categories and a "practise weakest category" mode', 'A timer per question'] },

    /* ---------------- Phase 3 ---------------- */
    { id: 'pj31', phase: 'p3', title: 'Weather or currency CLI from an API', hours: 8, areas: ['py08', 'py10'],
      brief: 'A command-line tool that fetches live data from a free public API and prints a clean report.',
      steps: ['Pick an API and read its docs', 'Use argparse for arguments (city or currency codes)', 'Call it with requests, a timeout and error handling', 'Cache the last answer in a JSON file for offline use', 'Log requests with the logging module'],
      done: ['--help explains every option', 'Network errors give a clear message, not a traceback', 'API key (if any) comes from an environment variable', 'Works offline using the cached answer'],
      stretch: ['Compare two cities or currencies side by side', 'Write tests with a fake response'] },
    { id: 'pj32', phase: 'p3', title: 'Tested text utilities library', hours: 8, areas: ['py08', 'py09'],
      brief: 'A small package of text functions (slugify, word count, extract emails, mask phone numbers) with full tests.',
      steps: ['Write each function as a pure function with type hints', 'Write pytest tests first for each (red, green, refactor)', 'Cover edge cases: empty strings, unicode, huge input', 'Run mypy and ruff and fix what they report'],
      done: ['At least 20 tests, all passing', 'Every function has a docstring and type hints', 'mypy reports no errors', 'A README with usage examples'],
      stretch: ['Measure coverage with pytest-cov and reach 95%', 'Set up GitHub Actions to run tests on every push'] },
    { id: 'pj33', phase: 'p3', title: 'Study log with SQLite', hours: 10, areas: ['py09', 'py10'],
      brief: 'A CLI that records study sessions in SQLite and answers questions about your progress.',
      steps: ['Design tables: sessions(date, minutes, topic, notes)', 'Commands: add, today, week, topics, streak', 'Use ? placeholders for every query', 'Write tests using an in-memory database'],
      done: ['All commands work', 'Streak counts consecutive days correctly', 'Tests use :memory: and never touch the real file', 'No SQL is built with f-strings'],
      stretch: ['Export a weekly report to CSV', 'A small Flask page that shows the same stats'] },

    /* ---------------- Phase 4 ---------------- */
    { id: 'pj41', phase: 'p4', title: 'File organiser automation', hours: 8, areas: ['py11'],
      brief: 'Sort a messy folder into sub-folders by type and date, safely.',
      steps: ['Walk the folder with pathlib', 'Plan moves by extension and modified date', 'Dry-run by default; --apply actually moves', 'Log every move and write an undo file', 'Schedule it with cron or Task Scheduler'],
      done: ['Dry-run prints the full plan and changes nothing', 'Name clashes are handled without overwriting', 'An undo command restores everything', 'Runs on a schedule'],
      stretch: ['Watch the folder live with watchdog', 'Find duplicate files by hash'] },
    { id: 'pj42', phase: 'p4', title: 'Data analysis report with pandas', hours: 10, areas: ['py11'],
      brief: 'Take a real public dataset, clean it and answer five questions with numbers and charts.',
      steps: ['Pick a dataset (e.g. Kenya Open Data or Kaggle)', 'Load with pandas and inspect with info() and describe()', 'Clean: missing values, types, duplicates', 'Answer five questions with groupby and charts', 'Write the findings in a Jupyter notebook or markdown report'],
      done: ['Five questions answered with evidence', 'At least three clear, labelled charts', 'Cleaning steps are documented', 'Someone else can re-run it from the raw file'],
      stretch: ['A Streamlit dashboard', 'A simple prediction with scikit-learn'] },
    { id: 'pj43', phase: 'p4', title: 'Async web checker', hours: 8, areas: ['py12'],
      brief: 'Check the status and response time of 50 websites concurrently and report the slow and broken ones.',
      steps: ['Read URLs from a file', 'Fetch them concurrently with asyncio and httpx (or threads)', 'Add a @retry decorator and a timeout', 'Stream results with a generator into a report', 'Package it with pyproject.toml so it installs as a command'],
      done: ['Concurrent version is clearly faster than sequential (measured)', 'Retries and timeouts work', 'Installs with pip install -e . and runs as a command', 'Tests cover the report logic'],
      stretch: ['Alert by email or Telegram when a site is down', 'Store history in SQLite and chart uptime'] }
  ];

  var capstones = [
    { id: 'cap1', title: 'Personal finance manager', size: '40 to 60 hours',
      brief: 'A full personal finance app: import statements, categorise spending, budgets, reports and a web dashboard.',
      skills: ['OOP design', 'SQLite with SQLAlchemy', 'CSV import and cleaning', 'pandas reports', 'Flask or FastAPI', 'pytest', 'packaging'],
      architecture: 'finance/ (models.py, importers/, categoriser.py, reports.py, web/), tests/, pyproject.toml, README.md',
      milestones: [
        { title: 'M1 Data model and storage', tasks: ['Design Account, Transaction, Category, Budget', 'SQLite database with SQLAlchemy models', 'Unit tests for the models'] },
        { title: 'M2 Importers', tasks: ['Import a bank CSV and an M-Pesa statement CSV', 'Skip duplicates on re-import', 'Report bad rows with line numbers'] },
        { title: 'M3 Categorising and budgets', tasks: ['Rules-based categoriser (keywords to category)', 'Monthly budgets with over-budget warnings', 'Tests for every rule'] },
        { title: 'M4 Reports', tasks: ['Monthly summary and trends with pandas', 'Charts saved as images', 'Export to CSV'] },
        { title: 'M5 Web dashboard and release', tasks: ['Flask or FastAPI pages for transactions, budgets and charts', 'Login for a single user', 'README with screenshots, installable package, CI running tests'] }
      ],
      rubric: ['Works end to end with real data', 'At least 80% test coverage', 'Clean structure; no function over 40 lines', 'Clear README; someone else can install and run it'] },
    { id: 'cap2', title: 'Job listings scraper and data pipeline', size: '40 to 60 hours',
      brief: 'Collect job posts from public sources on a schedule, clean and store them, and publish trends (skills in demand, salaries).',
      skills: ['requests and BeautifulSoup or APIs', 'scheduling', 'data cleaning', 'SQLite or PostgreSQL', 'pandas', 'logging', 'asyncio'],
      architecture: 'pipeline/ (sources/, extract.py, transform.py, load.py, analyse.py), scheduler.py, data/, tests/',
      milestones: [
        { title: 'M1 Extract', tasks: ['Two sources that allow it (check robots.txt and terms)', 'Polite rate limiting and retries', 'Raw data saved with timestamps'] },
        { title: 'M2 Transform', tasks: ['Normalise titles, locations and salaries', 'Extract skills with regex or a keyword list', 'Tests with saved sample pages'] },
        { title: 'M3 Load', tasks: ['Database schema with no duplicate posts', 'Idempotent loads (safe to run twice)'] },
        { title: 'M4 Analyse and publish', tasks: ['Weekly report: top skills, salary ranges, trend over time', 'Charts and a markdown or HTML report'] },
        { title: 'M5 Automate', tasks: ['Run daily with cron or GitHub Actions', 'Alert when a source breaks', 'Logs you can read the next morning'] }
      ],
      rubric: ['Runs unattended for a week', 'Respects site rules and rate limits', 'Pipeline steps are separately testable', 'The report answers a real question'] },
    { id: 'cap3', title: 'REST API for a school or SACCO', size: '50 to 70 hours',
      brief: 'A production-style backend: users, roles, records and payments, with authentication, tests, documentation and Docker.',
      skills: ['FastAPI', 'Pydantic', 'SQLAlchemy and migrations', 'JWT auth', 'pytest with a test database', 'Docker', 'CI'],
      architecture: 'app/ (main.py, api/, models/, schemas/, services/, auth.py), migrations/, tests/, Dockerfile, docker-compose.yml',
      milestones: [
        { title: 'M1 Design', tasks: ['Entities and relations on paper', 'Endpoint list with methods and status codes', 'Roles: admin, staff, member'] },
        { title: 'M2 Core API', tasks: ['CRUD endpoints with Pydantic validation', 'Database with migrations (Alembic)', 'Pagination and filtering'] },
        { title: 'M3 Security', tasks: ['Password hashing and JWT login', 'Role checks on every endpoint', 'Tests that forbidden actions return 403'] },
        { title: 'M4 Business rules', tasks: ['Fees or contributions with balances', 'Reports endpoint', 'Audit log of changes'] },
        { title: 'M5 Ship', tasks: ['Dockerfile and docker-compose with PostgreSQL', 'GitHub Actions running tests', 'Auto docs at /docs and a README'] }
      ],
      rubric: ['Every endpoint tested, including errors', 'No secrets in the repo', 'Runs with one docker compose up', 'API docs are complete'] },
    { id: 'cap4', title: 'Study companion in Python (desktop or CLI)', size: '40 to 60 hours',
      brief: 'Rebuild a study companion like this one in Python: lessons from JSON, quizzes, spaced review, a planner and daily reminders.',
      skills: ['OOP and dataclasses', 'JSON and SQLite', 'algorithms (spaced repetition)', 'scheduling and notifications', 'Tkinter or Textual UI', 'tests'],
      architecture: 'companion/ (content.py, quiz.py, srs.py, planner.py, reminders.py, ui/), content/*.json, tests/',
      milestones: [
        { title: 'M1 Content and quizzes', tasks: ['Load lessons and quizzes from JSON files', 'Run a quiz and record results'] },
        { title: 'M2 Spaced review', tasks: ['Boxes with gaps of 1, 3, 7, 14, 30 days', 'Due-today queue with tests that fix the date'] },
        { title: 'M3 Planner and log', tasks: ['Study plan from a start date', 'Session log in SQLite with weekly stats'] },
        { title: 'M4 Reminders', tasks: ['Daily reminder at a set time (schedule + desktop notification)', 'Reads today\'s plan; works offline'] },
        { title: 'M5 Interface and release', tasks: ['A Tkinter or Textual interface', 'Package as a command; README with screenshots'] }
      ],
      rubric: ['Spaced review logic fully unit-tested', 'Content is data, not code', 'Reminders work without the window open', 'Someone else can install it in 5 minutes'] }
  ];

  return { phases: phases, projects: projects, capstones: capstones };
});
