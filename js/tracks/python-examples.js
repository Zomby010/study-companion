/* Python track: 30 study examples. Each one runs as-is with Python 3.10+ and prints exactly `output`
   (tests/examples.test.js runs every one with python3 and compares). Levels: 1 beginner, 2 intermediate, 3 advanced. */
(function (root, factory) {
  'use strict';
  var T = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else { root.TRACKS = root.TRACKS || {}; root.TRACKS.python = Object.assign(root.TRACKS.python || {}, T); }
})(this, function () {
  'use strict';

  var examples = [
    { id: 'pyx01', area: 'py02', level: 1, title: 'Tip and bill splitter', concept: 'arithmetic, round, f-strings',
      code: 'bill = 2350\ntip_percent = 10\npeople = 4\n\ntip = bill * tip_percent / 100\ntotal = bill + tip\nper_person = total / people\nprint(f"Tip: {tip:.2f}")\nprint(f"Total: {total:,.2f}")\nprint(f"Each pays: {per_person:.2f}")',
      output: 'Tip: 235.00\nTotal: 2,585.00\nEach pays: 646.25',
      explain: '/ always gives a float, and the format spec :.2f shows two decimals. :, adds thousands separators.',
      tryThis: 'Round each share up to the next 10 shillings with math.ceil(per_person / 10) * 10.' },

    { id: 'pyx02', area: 'py02', level: 1, title: 'Name and initials', concept: 'string methods, split, join, slicing',
      code: 'full = "  ada   king lovelace "\nparts = full.split()\nprint(parts)\nprint(" ".join(p.capitalize() for p in parts))\nprint("".join(p[0].upper() + "." for p in parts))\nprint(full.strip()[::-1])',
      output: '[\'ada\', \'king\', \'lovelace\']\nAda King Lovelace\nA.K.L.\necalevol gnik   ada',
      explain: 'split() with no argument splits on any run of spaces and drops the ends. [::-1] reverses a string.',
      tryThis: 'Print the surname first: "Lovelace, Ada King".' },

    { id: 'pyx03', area: 'py02', level: 1, title: 'Type conversion pitfalls', concept: 'int, float, str, bool conversions',
      code: 'print("5" + "5")\nprint(int("5") + int("5"))\nprint(float("2.5") * 2)\nprint(str(10) + " apples")\nprint(int(7.9), round(7.5), round(8.5))\nprint(bool(""), bool("False"))',
      output: '55\n10\n5.0\n10 apples\n7 8 8\nFalse True',
      explain: 'Adding strings joins them. int() cuts off the decimals. round() goes to the nearest even number on a tie (banker\'s rounding). Any non-empty string is True, even "False".',
      tryThis: 'What does int("7.9") do? Run it and read the error.' },

    { id: 'pyx04', area: 'py03', level: 1, title: 'FizzBuzz', concept: 'for, range, if/elif, modulo',
      code: 'out = []\nfor n in range(1, 16):\n    if n % 15 == 0:\n        out.append("FizzBuzz")\n    elif n % 3 == 0:\n        out.append("Fizz")\n    elif n % 5 == 0:\n        out.append("Buzz")\n    else:\n        out.append(str(n))\nprint(" ".join(out))',
      output: '1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz',
      explain: 'The order of the checks matters: test 15 first, or 15 would print Fizz.',
      tryThis: 'Rewrite it as a single list comprehension.' },

    { id: 'pyx05', area: 'py03', level: 1, title: 'Guessing game logic', concept: 'while, break, comparison',
      code: 'secret = 37\nguesses = [50, 25, 37, 40]\ntries = 0\nfor g in guesses:\n    tries += 1\n    if g < secret:\n        print(g, "too low")\n    elif g > secret:\n        print(g, "too high")\n    else:\n        print(g, "correct in", tries, "tries")\n        break',
      output: '50 too high\n25 too low\n37 correct in 3 tries',
      explain: 'break stops the loop as soon as the guess is right, so 40 is never checked. In a real game, replace the list with int(input()).',
      tryThis: 'Use random.randint(1, 100) for the secret and a while True loop with input().' },

    { id: 'pyx06', area: 'py03', level: 1, title: 'Multiplication table', concept: 'nested loops, string alignment',
      code: 'for row in range(1, 5):\n    line = ""\n    for col in range(1, 5):\n        line += f"{row * col:4}"\n    print(line)',
      output: '   1   2   3   4\n   2   4   6   8\n   3   6   9  12\n   4   8  12  16',
      explain: 'The inner loop runs fully for each round of the outer loop. :4 pads each number to 4 characters so columns line up.',
      tryThis: 'Add a header row and highlight the diagonal (square numbers).' },

    { id: 'pyx07', area: 'py04', level: 1, title: 'Shopping list operations', concept: 'list methods, in, sorting',
      code: 'items = ["bread", "milk"]\nitems.append("eggs")\nitems.extend(["tea", "sugar"])\nitems.remove("milk")\nprint(items)\nprint("tea" in items, len(items))\nprint(sorted(items))\nprint(items[1:3], items[-1])',
      output: '[\'bread\', \'eggs\', \'tea\', \'sugar\']\nTrue 4\n[\'bread\', \'eggs\', \'sugar\', \'tea\']\n[\'eggs\', \'tea\'] sugar',
      explain: 'append adds one item, extend adds many. sorted() returns a new list and leaves items unchanged.',
      tryThis: 'Store each item with a price as a tuple and print the total.' },

    { id: 'pyx08', area: 'py04', level: 1, title: 'Word frequency', concept: 'dict counting, sorting by value',
      code: 'text = "the cat and the hat and the bat"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)\ntop = sorted(counts.items(), key=lambda kv: kv[1], reverse=True)[:2]\nprint(top)',
      output: '{\'the\': 3, \'cat\': 1, \'and\': 2, \'hat\': 1, \'bat\': 1}\n[(\'the\', 3), (\'and\', 2)]',
      explain: 'dict.get(word, 0) gives 0 the first time a word is seen. Dicts keep insertion order.',
      tryThis: 'Do the same with collections.Counter in two lines.' },

    { id: 'pyx09', area: 'py04', level: 2, title: 'Student records (list of dicts)', concept: 'nested data, comprehension, aggregation',
      code: 'students = [\n    {"name": "Amina", "scores": [80, 92, 75]},\n    {"name": "Brian", "scores": [60, 70, 65]},\n    {"name": "Chao", "scores": [90, 95, 99]},\n]\nfor s in students:\n    s["avg"] = round(sum(s["scores"]) / len(s["scores"]), 1)\nbest = max(students, key=lambda s: s["avg"])\nprint([(s["name"], s["avg"]) for s in students])\nprint("Top:", best["name"])\nprint("Passed:", [s["name"] for s in students if s["avg"] >= 70])',
      output: '[(\'Amina\', 82.3), (\'Brian\', 65.0), (\'Chao\', 94.7)]\nTop: Chao\nPassed: [\'Amina\', \'Chao\']',
      explain: 'Real data from spreadsheets and APIs looks like this. max with key= finds the record, not just the number.',
      tryThis: 'Sort the students by average and print a ranked table.' },

    { id: 'pyx10', area: 'py04', level: 2, title: 'Sets for comparing groups', concept: 'set union, intersection, difference',
      code: 'python_class = {"amina", "brian", "chao", "dee"}\njs_class = {"chao", "dee", "eli"}\nprint(sorted(python_class & js_class))\nprint(sorted(python_class | js_class))\nprint(sorted(python_class - js_class))\nprint(sorted(python_class ^ js_class))',
      output: '[\'chao\', \'dee\']\n[\'amina\', \'brian\', \'chao\', \'dee\', \'eli\']\n[\'amina\', \'brian\']\n[\'amina\', \'brian\', \'eli\']',
      explain: '& both, | either, - only in the first, ^ in exactly one. Sets have no order, so sorted() makes the output predictable.',
      tryThis: 'Find which students are missing from today\'s attendance set.' },

    { id: 'pyx11', area: 'py05', level: 1, title: 'Functions with defaults', concept: 'def, return, default and keyword arguments',
      code: 'def bmi(weight_kg, height_m, digits=1):\n    """Body-mass index rounded to `digits` decimals."""\n    return round(weight_kg / height_m ** 2, digits)\n\ndef category(value):\n    if value < 18.5:\n        return "under"\n    if value < 25:\n        return "normal"\n    return "over"\n\nv = bmi(70, 1.75)\nprint(v, category(v))\nprint(bmi(height_m=1.6, weight_kg=80, digits=2))',
      output: '22.9 normal\n31.25',
      explain: 'Keyword arguments can come in any order. Early return keeps category() flat instead of nested.',
      tryThis: 'Add input checks that raise ValueError for a height of zero or less.' },

    { id: 'pyx12', area: 'py05', level: 2, title: '*args, **kwargs and unpacking', concept: 'variable arguments',
      code: 'def describe(*args, **kwargs):\n    print("args:", args)\n    print("kwargs:", kwargs)\n\ndescribe(1, 2, colour="red")\nnums = [3, 1, 2]\nopts = {"sep": "-"}\nprint(*nums, **opts)\nfirst, *rest = nums\nprint(first, rest)',
      output: 'args: (1, 2)\nkwargs: {\'colour\': \'red\'}\n3-1-2\n3 [1, 2]',
      explain: '* and ** collect arguments in a def and spread them in a call. first, *rest splits a list.',
      tryThis: 'Write log(level, *parts, sep=" ") that joins any number of parts.' },

    { id: 'pyx13', area: 'py05', level: 2, title: 'Recursion: factorial and folders', concept: 'recursive functions, base case',
      code: 'def factorial(n):\n    return 1 if n <= 1 else n * factorial(n - 1)\n\ntree = {"docs": {"cv.pdf": 120, "notes": {"a.txt": 3, "b.txt": 5}}, "photo.jpg": 900}\n\ndef total_size(node):\n    if isinstance(node, int):\n        return node\n    return sum(total_size(child) for child in node.values())\n\nprint(factorial(5))\nprint(total_size(tree))',
      output: '120\n1028',
      explain: 'Every recursive function needs a base case (n <= 1, or a file size) that stops the calls. Folder trees are naturally recursive.',
      tryThis: 'Print every file path in the tree, like docs/notes/a.txt.' },

    { id: 'pyx14', area: 'py06', level: 2, title: 'CSV in memory', concept: 'csv module, DictReader, DictWriter',
      code: 'import csv, io\n\nraw = "date,category,amount\\n2026-12-01,food,350\\n2026-12-01,transport,120\\n2026-12-02,food,410\\n"\ntotals = {}\nfor row in csv.DictReader(io.StringIO(raw)):\n    totals[row["category"]] = totals.get(row["category"], 0) + int(row["amount"])\nprint(totals)\n\nout = io.StringIO()\nw = csv.DictWriter(out, fieldnames=["category", "total"], lineterminator="\\n")\nw.writeheader()\nfor k, v in totals.items():\n    w.writerow({"category": k, "total": v})\nprint(out.getvalue(), end="")',
      output: '{\'food\': 760, \'transport\': 120}\ncategory,total\nfood,760\ntransport,120',
      explain: 'io.StringIO behaves like a file, so the same code works with open("expenses.csv"). Every CSV value arrives as a string.',
      tryThis: 'Read a real CSV file with open(..., newline="") and write the summary to summary.csv.' },

    { id: 'pyx15', area: 'py06', level: 2, title: 'JSON round trip with files', concept: 'json, pathlib, tempfile',
      code: 'import json, tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as d:\n    path = Path(d) / "progress.json"\n    progress = {"lessons_done": ["py01l1", "py01l2"], "minutes": 95}\n    path.write_text(json.dumps(progress, indent=2))\n    loaded = json.loads(path.read_text())\n    loaded["minutes"] += 30\n    print(loaded["minutes"], len(loaded["lessons_done"]))\n    print(path.name, path.suffix, path.exists())',
      output: '125 2\nprogress.json .json True',
      explain: 'Path joins with /, and read_text/write_text open and close the file for you. The temporary folder is deleted at the end of the with block.',
      tryThis: 'Make it load the file if it exists and create it with defaults if not.' },

    { id: 'pyx16', area: 'py06', level: 2, title: 'Robust input parsing', concept: 'try/except/else, custom exception',
      code: 'class BadAmount(Exception):\n    pass\n\ndef parse_amount(text):\n    try:\n        value = float(text.replace(",", ""))\n    except ValueError:\n        raise BadAmount(f"not a number: {text!r}") from None\n    if value < 0:\n        raise BadAmount("negative amount")\n    return value\n\nfor t in ["1,250.50", "abc", "-5"]:\n    try:\n        print(parse_amount(t))\n    except BadAmount as e:\n        print("skipped:", e)',
      output: '1250.5\nskipped: not a number: \'abc\'\nskipped: negative amount',
      explain: 'A custom exception names the problem in your domain. from None hides the original ValueError from the traceback.',
      tryThis: 'Collect the skipped lines in a list and print a summary at the end.' },

    { id: 'pyx17', area: 'py07', level: 2, title: 'Bank account class', concept: 'class, __init__, methods, property, exceptions',
      code: 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self._balance = balance\n        self.history = []\n\n    @property\n    def balance(self):\n        return self._balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("amount must be positive")\n        self._balance += amount\n        self.history.append(("deposit", amount))\n\n    def withdraw(self, amount):\n        if amount > self._balance:\n            raise ValueError("insufficient funds")\n        self._balance -= amount\n        self.history.append(("withdraw", amount))\n\n    def __repr__(self):\n        return f"Account({self.owner!r}, balance={self._balance})"\n\nacc = Account("Amina", 1000)\nacc.deposit(500)\nacc.withdraw(300)\ntry:\n    acc.withdraw(5000)\nexcept ValueError as e:\n    print("refused:", e)\nprint(acc, acc.history)',
      output: 'refused: insufficient funds\nAccount(\'Amina\', balance=1200) [(\'deposit\', 500), (\'withdraw\', 300)]',
      explain: 'The balance can only change through methods that check the rules. @property makes balance read-only from outside.',
      tryThis: 'Add a SavingsAccount subclass with add_interest(rate).' },

    { id: 'pyx18', area: 'py07', level: 2, title: 'Dataclasses and sorting', concept: '@dataclass, order=True, field',
      code: 'from dataclasses import dataclass, field\n\n@dataclass(order=True)\nclass Task:\n    priority: int\n    title: str = field(compare=False)\n    done: bool = field(default=False, compare=False)\n\ntasks = [Task(3, "Write tests"), Task(1, "Fix bug"), Task(2, "Review PR")]\ntasks.sort()\nfor t in tasks:\n    print(t.priority, t.title)\nprint(tasks[0])',
      output: '1 Fix bug\n2 Review PR\n3 Write tests\nTask(priority=1, title=\'Fix bug\', done=False)',
      explain: 'order=True writes the comparison methods, using only fields with compare=True, so tasks sort by priority.',
      tryThis: 'Add a due date field and sort by (priority, due).' },

    { id: 'pyx19', area: 'py07', level: 3, title: 'Dunder methods: a Money type', concept: '__add__, __eq__, __str__, __lt__',
      code: 'class Money:\n    def __init__(self, cents, currency="KES"):\n        self.cents = cents\n        self.currency = currency\n\n    def __add__(self, other):\n        if other.currency != self.currency:\n            raise ValueError("currency mismatch")\n        return Money(self.cents + other.cents, self.currency)\n\n    def __eq__(self, other):\n        return (self.cents, self.currency) == (other.cents, other.currency)\n\n    def __lt__(self, other):\n        return self.cents < other.cents\n\n    def __str__(self):\n        return f"{self.currency} {self.cents / 100:,.2f}"\n\na, b = Money(150050), Money(2500)\nprint(a + b)\nprint(a == Money(150050), b < a)\nprint(max([a, b]))',
      output: 'KES 1,525.50\nTrue True\nKES 1,500.50',
      explain: 'Storing cents as an int avoids float rounding errors with money. Dunder methods let Money work with +, ==, < and max().',
      tryThis: 'Add __mul__ so Money(1000) * 3 works.' },

    { id: 'pyx20', area: 'py08', level: 2, title: 'Counter, defaultdict and groupby', concept: 'collections, itertools',
      code: 'from collections import Counter, defaultdict\nfrom itertools import groupby\n\nvotes = ["yes", "no", "yes", "yes", "abstain", "no"]\nprint(Counter(votes).most_common())\n\nby_letter = defaultdict(list)\nfor w in ["apple", "avocado", "banana", "blueberry", "cherry"]:\n    by_letter[w[0]].append(w)\nprint(dict(by_letter))\n\nruns = [(k, len(list(g))) for k, g in groupby("aaabccdddd")]\nprint(runs)',
      output: '[(\'yes\', 3), (\'no\', 2), (\'abstain\', 1)]\n{\'a\': [\'apple\', \'avocado\'], \'b\': [\'banana\', \'blueberry\'], \'c\': [\'cherry\']}\n[(\'a\', 3), (\'b\', 1), (\'c\', 2), (\'d\', 4)]',
      explain: 'defaultdict(list) creates an empty list the first time a key is used. groupby groups items that sit next to each other.',
      tryThis: 'Use groupby to find the longest streak of study days in a list of True/False.' },

    { id: 'pyx21', area: 'py08', level: 2, title: 'Dates and deadlines', concept: 'datetime, timedelta, strftime',
      code: 'from datetime import date, datetime, timedelta\n\nstart = date(2026, 12, 2)\nplan = [start + timedelta(weeks=w) for w in range(4)]\nprint([d.isoformat() for d in plan])\nexam = date(2027, 3, 15)\nprint((exam - start).days, "days to the exam")\nprint(start.strftime("%A %d %B %Y"))\nt = datetime(2026, 12, 2, 9, 30) + timedelta(minutes=95)\nprint(t.strftime("%H:%M"))',
      output: '[\'2026-12-02\', \'2026-12-09\', \'2026-12-16\', \'2026-12-23\']\n103 days to the exam\nWednesday 02 December 2026\n11:05',
      explain: 'Subtracting two dates gives a timedelta; .days reads it. strftime codes: %A weekday, %B month name, %H:%M time.',
      tryThis: 'Print how many study days are left if you skip Sundays.' },

    { id: 'pyx22', area: 'py08', level: 2, title: 'Regular expressions for cleanup', concept: 're.findall, re.sub, groups',
      code: 'import re\n\nmsg = "Pay KES 1,500 to 0712345678 by 2026-12-05. Ref: AB12CD"\namount = re.search(r"KES ([\\d,]+)", msg).group(1)\nphone = re.search(r"\\b07\\d{8}\\b", msg).group()\nwhen = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", msg).groups()\nprint(int(amount.replace(",", "")), phone, when)\nprint(re.sub(r"\\d(?=\\d{4})", "*", phone))',
      output: '1500 0712345678 (\'2026\', \'12\', \'05\')\n******5678',
      explain: '( ) captures a part you want back. (?=...) is a look-ahead: it masks every digit that still has 4 digits after it.',
      tryThis: 'Extract every amount from a whole SMS statement and add them up.' },

    { id: 'pyx23', area: 'py09', level: 2, title: 'Testing with assert and doctest', concept: 'assert, doctest, edge cases',
      code: 'import doctest\n\ndef median(values):\n    """Middle value of a list.\n\n    >>> median([3, 1, 2])\n    2\n    >>> median([4, 1, 3, 2])\n    2.5\n    """\n    s = sorted(values)\n    mid = len(s) // 2\n    return s[mid] if len(s) % 2 else (s[mid - 1] + s[mid]) / 2\n\nassert median([5]) == 5\nassert median([1, 2]) == 1.5\nresult = doctest.testmod()\nprint("doctests:", result.attempted, "failed:", result.failed)',
      output: 'doctests: 2 failed: 0',
      explain: 'Doctests are examples in the docstring that double as tests. assert stops the program if a check is false.',
      tryThis: 'Add a test for an empty list and make median raise ValueError for it.' },

    { id: 'pyx24', area: 'py09', level: 3, title: 'Type hints and validation', concept: 'typing, TypedDict, runtime checks',
      code: 'from typing import TypedDict\n\nclass Lesson(TypedDict):\n    id: str\n    minutes: int\n\ndef total_minutes(lessons: list[Lesson]) -> int:\n    return sum(l["minutes"] for l in lessons)\n\ndef validate(item: dict) -> list[str]:\n    errors = []\n    if not isinstance(item.get("id"), str):\n        errors.append("id must be a string")\n    if not isinstance(item.get("minutes"), int) or item["minutes"] < 0:\n        errors.append("minutes must be a whole number >= 0")\n    return errors\n\nprint(total_minutes([{"id": "a", "minutes": 30}, {"id": "b", "minutes": 45}]))\nprint(validate({"id": 7, "minutes": -1}))',
      output: '75\n[\'id must be a string\', \'minutes must be a whole number >= 0\']',
      explain: 'Hints describe the shape for editors and mypy; validate() checks data at run time, which hints never do.',
      tryThis: 'Run mypy on a file where total_minutes gets a list of strings.' },

    { id: 'pyx25', area: 'py10', level: 2, title: 'SQLite to-do store', concept: 'sqlite3, placeholders, aggregation',
      code: 'import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE todo (id INTEGER PRIMARY KEY, title TEXT, done INTEGER DEFAULT 0)")\nfor t in ["learn loops", "learn dicts", "build project"]:\n    db.execute("INSERT INTO todo (title) VALUES (?)", (t,))\ndb.execute("UPDATE todo SET done = 1 WHERE title LIKE ?", ("learn%",))\nprint(db.execute("SELECT id, title FROM todo WHERE done = 0").fetchall())\nprint(db.execute("SELECT done, COUNT(*) FROM todo GROUP BY done").fetchall())',
      output: '[(3, \'build project\')]\n[(0, 1), (1, 2)]',
      explain: 'INTEGER PRIMARY KEY numbers rows for you. ? placeholders keep user text out of the SQL itself.',
      tryThis: 'Wrap it in a small CLI: add, list, done <id>.' },

    { id: 'pyx26', area: 'py10', level: 3, title: 'A tiny HTTP request handler', concept: 'routing, JSON responses, status codes (no network)',
      code: 'import json\n\nBOOKS = {1: {"title": "Intro"}, 2: {"title": "Advanced"}}\n\ndef handle(method, path):\n    parts = path.strip("/").split("/")\n    if parts[0] != "books":\n        return 404, {"error": "not found"}\n    if method == "GET" and len(parts) == 1:\n        return 200, [{"id": k, **v} for k, v in BOOKS.items()]\n    if method == "GET" and len(parts) == 2 and parts[1].isdigit():\n        book = BOOKS.get(int(parts[1]))\n        return (200, book) if book else (404, {"error": "no such book"})\n    return 405, {"error": "method not allowed"}\n\nfor req in [("GET", "/books"), ("GET", "/books/2"), ("GET", "/books/9"), ("DELETE", "/books")]:\n    status, body = handle(*req)\n    print(status, json.dumps(body))',
      output: '200 [{"id": 1, "title": "Intro"}, {"id": 2, "title": "Advanced"}]\n200 {"title": "Advanced"}\n404 {"error": "no such book"}\n405 {"error": "method not allowed"}',
      explain: 'This is what Flask and FastAPI do for you: match a method and path to a function and turn its result into JSON with a status code.',
      tryThis: 'Add POST /books that takes a title and returns 201 with the new id.' },

    { id: 'pyx27', area: 'py11', level: 2, title: 'Report from raw data', concept: 'grouping, sorting, formatted table',
      code: 'sales = [\n    ("2026-11", "Nairobi", 120000), ("2026-11", "Mombasa", 80000),\n    ("2026-12", "Nairobi", 150000), ("2026-12", "Mombasa", 70000),\n]\nby_month = {}\nfor month, city, amount in sales:\n    by_month.setdefault(month, {})[city] = amount\nprint(f"{\'Month\':<8}{\'Nairobi\':>10}{\'Mombasa\':>10}{\'Change\':>8}")\nprev = None\nfor month in sorted(by_month):\n    total = sum(by_month[month].values())\n    change = "" if prev is None else f"{(total - prev) / prev:+.0%}"\n    print(f"{month:<8}{by_month[month][\'Nairobi\']:>10,}{by_month[month][\'Mombasa\']:>10,}{change:>8}")\n    prev = total',
      output: 'Month      Nairobi   Mombasa  Change\n2026-11    120,000    80,000        \n2026-12    150,000    70,000    +10%',
      explain: 'setdefault creates the inner dict the first time. :+.0% shows a signed percentage. This is a pivot table by hand; pandas does it with pivot_table.',
      tryThis: 'Load the same data into pandas and use df.pivot_table.' },

    { id: 'pyx28', area: 'py12', level: 3, title: 'Generators and pipelines', concept: 'yield, generator expressions, lazy evaluation',
      code: 'def read_lines(text):\n    for line in text.splitlines():\n        yield line\n\ndef only_errors(lines):\n    return (l for l in lines if "ERROR" in l)\n\ndef codes(lines):\n    for l in lines:\n        yield l.split()[-1]\n\nlog = "INFO start\\nERROR disk E101\\nINFO ok\\nERROR net E202"\npipeline = codes(only_errors(read_lines(log)))\nprint(pipeline.__class__.__name__)\nprint(list(pipeline))\nprint(sum(x * x for x in range(1_000)))',
      output: 'generator\n[\'E101\', \'E202\']\n332833500',
      explain: 'Nothing runs until list() asks for values, and only one line is in memory at a time, so the same pipeline works on a huge file.',
      tryThis: 'Feed it a real file: for line in open("server.log").' },

    { id: 'pyx29', area: 'py12', level: 3, title: 'Decorators: timing and caching', concept: 'decorators, functools.lru_cache, closures',
      code: 'import functools\n\ncalls = 0\n\n@functools.lru_cache(maxsize=None)\ndef fib(n):\n    global calls\n    calls += 1\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\ndef count_calls(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        wrapper.count += 1\n        return fn(*args, **kwargs)\n    wrapper.count = 0\n    return wrapper\n\n@count_calls\ndef greet(name):\n    return "hi " + name\n\nprint(fib(50), "computed with", calls, "calls")\ngreet("a"); greet("b")\nprint(greet.count, greet.__name__)',
      output: '12586269025 computed with 51 calls\n2 greet',
      explain: 'Without the cache, fib(50) would make billions of calls. A decorator can keep state on the wrapper function.',
      tryThis: 'Write a @timer decorator with time.perf_counter.' },

    { id: 'pyx30', area: 'py12', level: 3, title: 'Context managers and async', concept: 'contextlib, asyncio.gather',
      code: 'import asyncio\nfrom contextlib import contextmanager\n\n@contextmanager\ndef section(name):\n    print(f"[start {name}]")\n    try:\n        yield\n    finally:\n        print(f"[end {name}]")\n\nasync def download(name, seconds):\n    await asyncio.sleep(seconds)\n    return name\n\nasync def main():\n    return await asyncio.gather(download("page1", 0.03), download("page2", 0.01), download("page3", 0.02))\n\nwith section("downloads"):\n    print(asyncio.run(main()))',
      output: '[start downloads]\n[\'page1\', \'page2\', \'page3\']\n[end downloads]',
      explain: 'The finally block runs even if the body raises. The three downloads wait at the same time, so the total is about 0.03 s, not 0.06 s.',
      tryThis: 'Raise an error inside the with block and check that [end downloads] still prints.' }
  ];

  return { examples: examples };
});
