/* Python track: key study areas, lessons, quizzes and real-world use cases.
   Plain data. Loaded in the browser (window.TRACKS.python) and in Node tests (module.exports).
   Examples live in python-examples.js, projects in python-projects.js. */
(function (root, factory) {
  'use strict';
  var T = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else { root.TRACKS = root.TRACKS || {}; root.TRACKS.python = Object.assign(root.TRACKS.python || {}, T); }
})(this, function () {
  'use strict';

  var schedule = [
    { when: 'Weeks 1 to 3', phase: 'p1', what: 'Areas 1 to 4: setup, basics, control flow, data structures. Run every example yourself and change one thing in each.' },
    { when: 'Weeks 4 to 6', phase: 'p2', what: 'Areas 5 to 7: functions, files and errors, classes. Build the Phase 2 projects.' },
    { when: 'Weeks 7 to 10', phase: 'p3', what: 'Areas 8 to 10: standard library, testing, web and APIs. Build the Phase 3 projects with tests.' },
    { when: 'Weeks 11 to 14', phase: 'p4', what: 'Areas 11 and 12: data and automation, advanced Python. Build the Phase 4 projects.' },
    { when: 'Months 4 to 6', phase: 'cap', what: 'Pick one capstone and ship it milestone by milestone. Then a second one.' }
  ];

  var areas = [
    /* ------------------------------------------------------------------ 1 */
    {
      id: 'py01', title: 'Setup and how to learn', phase: 'p1', core: true,
      summary: 'Install Python, use the REPL and a code editor, run scripts, and learn the habit that matters most: type, run, break, fix.',
      useCases: [
        { title: 'A one-off script that renames files', where: 'Office admin, photography, any job with folders of files',
          why: 'The first useful Python most people write is a short script that saves an hour of clicking.',
          code: 'from pathlib import Path\n\nfolder = Path("photos")\nfor i, f in enumerate(sorted(folder.glob("*.jpg")), start=1):\n    f.rename(folder / f"holiday_{i:03}.jpg")' },
        { title: 'A virtual environment per project', where: 'Every professional Python team',
          why: 'Each project keeps its own library versions, so updating one project never breaks another.',
          code: '# in a terminal\n# python -m venv .venv\n# source .venv/bin/activate      (Windows: .venv\\Scripts\\activate)\n# pip install requests\n# pip freeze > requirements.txt' }
      ],
      lessons: [
        {
          id: 'py01l1', title: 'Installing Python and running code',
          body: '<p>Python runs your code line by line. There are two ways to run it:</p><ul><li><b>The REPL</b> (type <code>python</code> or <code>python3</code> in a terminal): you type one line, it answers at once. Great for trying things.</li><li><b>A script</b>: save code in a file such as <code>hello.py</code> and run <code>python hello.py</code>. This is how real programs run.</li></ul><p>Use a code editor such as VS Code with the Python extension. Check your version with <code>python --version</code>; this course assumes Python 3.10 or newer.</p>',
          example: { code: 'print("Hello, Python!")\nprint(2 + 3 * 4)\nprint(type(3.5))', output: 'Hello, Python!\n14\n<class \'float\'>' },
          task: 'Create a folder called python-study. Inside it make hello.py that prints your name and today\'s date as text. Run it from the terminal.',
          quiz: [
            { q: 'What is the REPL best for?', options: ['Trying one line at a time and seeing the answer at once', 'Running a finished program every day', 'Installing libraries'], answer: 0, explain: 'The REPL reads, evaluates and prints one line at a time.',
              explainWrong: { 1: 'Finished programs live in .py files that you run as scripts.', 2: 'Libraries are installed with pip, not the REPL.' } },
            { q: 'What does print(2 + 3 * 4) show?', options: ['20', '14', '9'], answer: 1, explain: 'Multiplication happens before addition: 3 * 4 = 12, plus 2 is 14.',
              explainWrong: { 0: '20 would be (2 + 3) * 4. Without brackets, * comes first.', 2: '9 adds all three numbers, but * multiplies.' } },
            { q: 'How do you run a script saved as hello.py?', options: ['open hello.py', 'python hello.py', 'run(hello)'], answer: 1, explain: 'Pass the file name to the python command.',
              explainWrong: { 0: 'open is not how Python runs files.', 2: 'run(hello) is not a Python command.' } }
          ]
        },
        {
          id: 'py01l2', title: 'How to study code so it sticks',
          body: '<ol><li><b>Type every example</b>; never copy and paste while learning. Your fingers learn the syntax.</li><li><b>Predict before you run.</b> Say what the output will be, then check.</li><li><b>Break it on purpose.</b> Remove a bracket, misspell a name, and read the error. Errors are messages, not failures.</li><li><b>Build something small every week.</b> Projects are where knowledge joins up.</li><li><b>Review on a schedule.</b> This app brings quiz questions back after 1, 3, 7, 14 and 30 days.</li></ol>',
          example: { code: 'name = "Ada"\n# predict: what will this print?\nprint(name * 2)\nprint(len(name))', output: 'AdaAda\n3' },
          task: 'Run the example, then break it three different ways (a missing quote, a wrong name, a wrong indent). Write down each error message and what it meant.',
          quiz: [
            { q: 'Why predict the output before running code?', options: ['It makes code run faster', 'It forces you to think, so mistakes in your understanding show up', 'Python requires it'], answer: 1, explain: 'A wrong prediction shows exactly where your mental model is off.',
              explainWrong: { 0: 'Predicting has no effect on the computer.', 2: 'Python does not know you predicted anything.' } },
            { q: 'You get a NameError. What is the best first step?', options: ['Read the message: it names the line and the missing name', 'Reinstall Python', 'Delete the file and start again'], answer: 0, explain: 'Tracebacks say which line failed and why. Read from the bottom up.',
              explainWrong: { 1: 'A NameError is almost always a typo or a name used before it was set.', 2: 'You would lose your work and learn nothing.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 2 */
    {
      id: 'py02', title: 'Basics: variables, types and strings', phase: 'p1', core: true,
      summary: 'Names, numbers, text and booleans; arithmetic; f-strings; reading input; converting between types.',
      useCases: [
        { title: 'Formatting a receipt line', where: 'Shops, invoices, point-of-sale systems',
          why: 'f-strings line up names and prices neatly with a fixed number of decimals.',
          code: 'item, qty, price = "Milk 500ml", 3, 65.0\nprint(f"{item:<15}{qty:>3} x {price:>7.2f} = {qty * price:>8.2f}")' },
        { title: 'Cleaning user input', where: 'Sign-up forms, chat bots, any app that reads text',
          why: 'Users type extra spaces and mixed case. strip() and lower() make the input predictable before you check it.',
          code: 'email = "  Ada@Example.COM "\nclean = email.strip().lower()\nprint(clean)  # ada@example.com' }
      ],
      lessons: [
        {
          id: 'py02l1', title: 'Variables and core types',
          body: '<p>A <b>variable</b> is a name that points to a value: <code>age = 21</code>. Core types:</p><ul><li><code>int</code> whole numbers, <code>float</code> decimals, <code>str</code> text, <code>bool</code> <code>True</code>/<code>False</code>, and <code>None</code> for "no value".</li><li><code>/</code> always gives a float, <code>//</code> is whole-number division, <code>%</code> is the remainder, <code>**</code> is power.</li><li>Convert with <code>int("42")</code>, <code>float("3.5")</code>, <code>str(10)</code>. <code>input()</code> always returns a string.</li></ul>',
          example: { code: 'price = 250\nqty = 3\ntotal = price * qty\nprint(total, type(total))\nprint(7 / 2, 7 // 2, 7 % 2, 2 ** 10)\nprint(int("42") + 1)', output: '750 <class \'int\'>\n3.5 3 1 1024\n43' },
          task: 'Write a script that asks for a temperature in Celsius with input(), converts it to Fahrenheit (C * 9 / 5 + 32) and prints it with one decimal.',
          quiz: [
            { q: 'What type does input() return?', options: ['int', 'Whatever the user typed', 'str'], answer: 2, explain: 'input() always returns text. Convert it with int() or float() before doing maths.',
              explainWrong: { 0: 'Even if the user types 42, you get the string "42".', 1: 'It is always a str, whatever was typed.' } },
            { q: 'What is 17 // 5?', options: ['3.4', '3', '2'], answer: 1, explain: '// is floor division: 17 divided by 5 is 3 remainder 2.',
              explainWrong: { 0: '3.4 is 17 / 5. Two slashes drop the fraction.', 2: '2 is the remainder, which is 17 % 5.' } },
            { q: 'Which value means "no value" in Python?', options: ['0', 'None', '""'], answer: 1, explain: 'None is its own type and means nothing is there.',
              explainWrong: { 0: '0 is a real number.', 2: '"" is an empty string, still a value.' } }
          ]
        },
        {
          id: 'py02l2', title: 'Strings and f-strings',
          body: '<p>Strings are text in quotes. They are <b>immutable</b>: methods return a new string.</p><ul><li>Index and slice: <code>s[0]</code>, <code>s[-1]</code>, <code>s[1:4]</code>, <code>s[::-1]</code> (reversed).</li><li>Useful methods: <code>upper</code>, <code>lower</code>, <code>strip</code>, <code>split</code>, <code>join</code>, <code>replace</code>, <code>startswith</code>, <code>find</code>.</li><li><b>f-strings</b>: <code>f"{name} is {age}"</code>; format numbers with <code>{x:.2f}</code>, <code>{n:,}</code>, <code>{s:>10}</code>.</li></ul>',
          example: { code: 's = "Python Study"\nprint(s.upper(), s[0], s[-5:], s[::-1])\nwords = "red,green,blue".split(",")\nprint(words, " | ".join(words))\nprint(f"{1234567.891:,.2f}")', output: 'PYTHON STUDY P Study ydutS nohtyP\n[\'red\', \'green\', \'blue\'] red | green | blue\n1,234,567.89' },
          task: 'Ask for a full name and print the initials in capitals, e.g. "ada lovelace" becomes "A.L.".',
          quiz: [
            { q: 'What does "hello"[1:3] give?', options: ['"he"', '"el"', '"ell"'], answer: 1, explain: 'Slices start at index 1 and stop before index 3: e, l.',
              explainWrong: { 0: '"he" is [0:2]. Indexes start at 0.', 2: 'The end index is not included.' } },
            { q: 'What does f"{3.14159:.2f}" show?', options: ['3.14', '3.1', '3.14159'], answer: 0, explain: '.2f means two digits after the decimal point.',
              explainWrong: { 1: 'That would be .1f.', 2: 'The format spec rounds it.' } },
            { q: 's = "abc"; s.upper(). What is s now?', options: ['"ABC"', '"abc"', 'An error'], answer: 1, explain: 'Strings are immutable. upper() returns a new string; s is unchanged unless you assign it.',
              explainWrong: { 0: 'You would need s = s.upper().', 2: 'Calling a method and ignoring the result is allowed.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 3 */
    {
      id: 'py03', title: 'Control flow: decisions and loops', phase: 'p1', core: true,
      summary: 'if / elif / else, comparison and logic operators, for and while loops, range, break and continue, comprehensions.',
      useCases: [
        { title: 'Grading or pricing rules', where: 'Schools, insurance, e-commerce discounts',
          why: 'Business rules are chains of conditions. if/elif keeps them readable and in order.',
          code: 'def shipping(total):\n    if total >= 5000:\n        return 0\n    elif total >= 2000:\n        return 150\n    return 300' },
        { title: 'Retry until it works', where: 'Network code, payment checks, sensors',
          why: 'A while loop with a limit retries a flaky step without looping forever.',
          code: 'import random\nattempts = 0\nwhile attempts < 5:\n    attempts += 1\n    if random.random() > 0.5:\n        print("connected after", attempts)\n        break\nelse:\n    print("gave up")' }
      ],
      lessons: [
        {
          id: 'py03l1', title: 'if, elif, else and truthiness',
          body: '<p>Python uses <b>indentation</b> (4 spaces) to group code. Conditions use <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;=</code>, and combine with <code>and</code>, <code>or</code>, <code>not</code>.</p><p><b>Truthiness</b>: <code>0</code>, <code>""</code>, <code>[]</code>, <code>{}</code> and <code>None</code> count as False; almost everything else is True. So <code>if items:</code> means "if the list is not empty".</p>',
          example: { code: 'score = 72\nif score >= 80:\n    grade = "A"\nelif score >= 60:\n    grade = "B"\nelse:\n    grade = "C"\nprint(grade)\nprint(bool([]), bool("hi"), 0 < score <= 100)', output: 'B\nFalse True True' },
          task: 'Write a script that reads a year and prints whether it is a leap year (divisible by 4, except centuries unless divisible by 400).',
          quiz: [
            { q: 'Which of these is falsy?', options: ['"0"', '[0]', '0'], answer: 2, explain: 'The number 0 is falsy. "0" is a non-empty string and [0] is a non-empty list, so both are truthy.',
              explainWrong: { 0: 'A string with any character in it is truthy.', 1: 'A list with any item in it is truthy.' } },
            { q: 'With score = 72, which branch runs in the example?', options: ['A', 'B', 'C'], answer: 1, explain: '72 is not >= 80, but it is >= 60, so elif runs and the rest is skipped.',
              explainWrong: { 0: '72 is below 80.', 2: 'else only runs when every earlier condition was False.' } }
          ]
        },
        {
          id: 'py03l2', title: 'Loops and comprehensions',
          body: '<ul><li><code>for x in items:</code> walks any sequence. <code>range(start, stop, step)</code> makes numbers; stop is not included.</li><li><code>enumerate(items)</code> gives index and item; <code>zip(a, b)</code> walks two lists together.</li><li><code>while cond:</code> repeats until the condition is False. <code>break</code> leaves the loop, <code>continue</code> skips to the next round.</li><li>A <b>list comprehension</b> builds a list in one line: <code>[x * x for x in nums if x % 2 == 0]</code>.</li></ul>',
          example: { code: 'for i, fruit in enumerate(["apple", "mango"], start=1):\n    print(i, fruit)\nsquares = [n * n for n in range(1, 6)]\nevens = [n for n in squares if n % 2 == 0]\nprint(squares, evens)', output: '1 apple\n2 mango\n[1, 4, 9, 16, 25] [4, 16]' },
          task: 'Print the FizzBuzz sequence from 1 to 30, then rewrite it so the results are built with a list comprehension and printed at the end.',
          quiz: [
            { q: 'What does list(range(2, 10, 3)) give?', options: ['[2, 5, 8]', '[2, 5, 8, 11]', '[3, 6, 9]'], answer: 0, explain: 'Start at 2, add 3 each time, stop before 10.',
              explainWrong: { 1: '11 is past the stop value.', 2: 'It starts at 2, not 3.' } },
            { q: 'What does continue do?', options: ['Ends the loop', 'Skips the rest of this round and moves to the next', 'Restarts the loop from the beginning'], answer: 1, explain: 'continue jumps to the next iteration.',
              explainWrong: { 0: 'That is break.', 2: 'Loops never restart by themselves.' } },
            { q: '[c for c in "abc"] gives…', options: ['"abc"', '[\'a\', \'b\', \'c\']', '[\'abc\']'], answer: 1, explain: 'Looping over a string gives one character at a time.',
              explainWrong: { 0: 'A list comprehension always returns a list.', 2: 'The loop visits each character separately.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 4 */
    {
      id: 'py04', title: 'Data structures', phase: 'p1', core: true,
      summary: 'Lists, tuples, dictionaries and sets: when to use each, the common methods, and nesting them to model real data.',
      useCases: [
        { title: 'Counting things with a dictionary', where: 'Analytics, inventory, survey results',
          why: 'A dict maps a key to a count; it is the core of almost every report.',
          code: 'sales = ["tea", "coffee", "tea", "juice", "tea"]\ncounts = {}\nfor item in sales:\n    counts[item] = counts.get(item, 0) + 1\nprint(counts)' },
        { title: 'Removing duplicates with a set', where: 'Mailing lists, data cleaning, access control',
          why: 'Sets keep only unique values and test membership very fast.',
          code: 'emails = ["a@x.com", "b@x.com", "a@x.com"]\nunique = sorted(set(emails))\nblocked = {"b@x.com"}\nallowed = [e for e in unique if e not in blocked]' }
      ],
      lessons: [
        {
          id: 'py04l1', title: 'Lists and tuples',
          body: '<p>A <b>list</b> is an ordered, changeable collection: <code>append</code>, <code>insert</code>, <code>pop</code>, <code>remove</code>, <code>sort</code>, <code>sorted()</code>, slicing.</p><p>A <b>tuple</b> is like a list that cannot change: <code>point = (3, 4)</code>. Use tuples for fixed records and to return several values from a function. <b>Unpacking</b>: <code>x, y = point</code>.</p><p>Watch out: <code>b = a</code> does not copy a list; both names point to the same list. Use <code>a.copy()</code>.</p>',
          example: { code: 'tasks = ["read", "code"]\ntasks.append("review")\ntasks.insert(0, "plan")\nlast = tasks.pop()\nprint(tasks, last)\na = [1, 2]\nb = a\nb.append(3)\nprint(a)\nx, y = (3, 4)\nprint(x + y)', output: '[\'plan\', \'read\', \'code\'] review\n[1, 2, 3]\n7' },
          task: 'Keep a list of 5 test scores. Print the highest, lowest, average and the scores sorted from high to low, without changing the original list.',
          quiz: [
            { q: 'a = [1, 2]; b = a; b.append(3). What is a?', options: ['[1, 2]', '[1, 2, 3]', 'An error'], answer: 1, explain: 'b and a are two names for the same list.',
              explainWrong: { 0: 'To keep a unchanged, copy it: b = a.copy().', 2: 'Appending through either name is allowed.' } },
            { q: 'Which is the best fit for a fixed (latitude, longitude) pair?', options: ['A tuple', 'A list', 'A string'], answer: 0, explain: 'A fixed record that should not change is a natural tuple.',
              explainWrong: { 1: 'A list works but invites accidental changes.', 2: 'You would have to parse it back into numbers.' } }
          ]
        },
        {
          id: 'py04l2', title: 'Dictionaries and sets',
          body: '<p>A <b>dict</b> maps keys to values: <code>user = {"name": "Ada", "age": 36}</code>. Read with <code>user["name"]</code> (error if missing) or <code>user.get("email", "none")</code> (default if missing). Loop with <code>for key, value in user.items()</code>.</p><p>A <b>set</b> holds unique values with no order: <code>{1, 2, 3}</code>. Set maths: <code>|</code> union, <code>&amp;</code> intersection, <code>-</code> difference.</p><p>Real data is usually a <b>list of dicts</b>, like rows from a spreadsheet or JSON from an API.</p>',
          example: { code: 'stock = {"pens": 10, "books": 4}\nstock["pens"] -= 3\nstock["bags"] = 2\nprint(stock.get("cups", 0))\nfor item, qty in sorted(stock.items()):\n    print(item, qty)\nprint({1, 2, 3} & {2, 3, 4})', output: '0\nbags 2\nbooks 4\npens 7\n{2, 3}' },
          task: 'Given a sentence, build a dict of word to count and print the three most common words.',
          quiz: [
            { q: 'd = {"a": 1}. What does d.get("b", 0) return?', options: ['KeyError', '0', 'None'], answer: 1, explain: 'get returns the default you pass when the key is missing.',
              explainWrong: { 0: 'd["b"] would raise KeyError; get does not.', 2: 'None is the default only when you pass no default.' } },
            { q: 'What is len({1, 1, 2, 2, 3})?', options: ['5', '3', '2'], answer: 1, explain: 'A set keeps unique values: 1, 2, 3.',
              explainWrong: { 0: 'Duplicates are dropped.', 2: 'There are three different values.' } },
            { q: 'What shape is JSON from most web APIs once loaded in Python?', options: ['Dicts and lists, often a list of dicts', 'A single long string', 'Sets'], answer: 0, explain: 'json.loads turns objects into dicts and arrays into lists.',
              explainWrong: { 1: 'It arrives as text, but json.loads turns it into dicts and lists.', 2: 'JSON has no set type.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 5 */
    {
      id: 'py05', title: 'Functions and modules', phase: 'p2', core: true,
      summary: 'Define functions, parameters and return values, default and keyword arguments, *args and **kwargs, scope, lambdas, and splitting code into modules.',
      useCases: [
        { title: 'A reusable price calculator', where: 'Any business app',
          why: 'One function used everywhere means one place to fix a bug or change a tax rate.',
          code: 'VAT = 0.16\n\ndef with_vat(amount, rate=VAT):\n    """Return the amount including VAT, rounded to 2 decimals."""\n    return round(amount * (1 + rate), 2)\n\nprint(with_vat(1000))' },
        { title: 'Sorting records by a field', where: 'Leaderboards, reports, search results',
          why: 'A key function (often a lambda) tells sorted() what to compare.',
          code: 'students = [{"name": "Ada", "score": 91}, {"name": "Bo", "score": 78}]\nranked = sorted(students, key=lambda s: s["score"], reverse=True)' }
      ],
      lessons: [
        {
          id: 'py05l1', title: 'Defining functions',
          body: '<p><code>def name(params):</code> defines a function; <code>return</code> sends a value back (no return means it returns <code>None</code>).</p><ul><li><b>Default arguments</b>: <code>def greet(name, greeting="Hi")</code>.</li><li><b>Keyword arguments</b> make calls readable: <code>greet(name="Ada", greeting="Hello")</code>.</li><li><code>*args</code> collects extra positional arguments into a tuple, <code>**kwargs</code> extra keyword arguments into a dict.</li><li>Write a <b>docstring</b> as the first line to say what the function does.</li></ul><p>Never use a mutable default such as <code>def f(items=[])</code>: the same list is shared between calls. Use <code>None</code> and create the list inside.</p>',
          example: { code: 'def total(*prices, discount=0):\n    """Sum prices and apply a discount between 0 and 1."""\n    return round(sum(prices) * (1 - discount), 2)\n\nprint(total(100, 250, 50))\nprint(total(100, 250, 50, discount=0.1))\nprint(total())', output: '400\n360.0\n0' },
          task: 'Write is_strong(password) that returns True when a password has at least 8 characters, a digit and a capital letter. Test it on five passwords.',
          quiz: [
            { q: 'What does a function return if it has no return statement?', options: ['0', 'None', 'An error'], answer: 1, explain: 'Every function returns something; without return it is None.',
              explainWrong: { 0: '0 is a number you would have to return explicitly.', 2: 'It is allowed and common.' } },
            { q: 'Why is def add(x, items=[]) a bug?', options: ['Lists cannot be arguments', 'The same default list is reused and grows across calls', 'Defaults must be numbers'], answer: 1, explain: 'The default is created once when the function is defined. Use items=None instead.',
              explainWrong: { 0: 'Lists are fine as arguments; the problem is the shared default.', 2: 'Defaults can be any value, but mutable ones are shared.' } }
          ]
        },
        {
          id: 'py05l2', title: 'Scope, lambdas and modules',
          body: '<p><b>Scope</b>: names created inside a function are local to it. A function can read global names, but should get what it needs through parameters.</p><p>A <b>lambda</b> is a tiny unnamed function for one expression: <code>lambda x: x * 2</code>. Use it for <code>key=</code> in <code>sorted</code>, <code>min</code>, <code>max</code>.</p><p>A <b>module</b> is any .py file. <code>import math</code>, <code>from pathlib import Path</code>. Put <code>if __name__ == "__main__":</code> at the bottom so the file can be both imported and run.</p>',
          example: { code: 'import math\nfrom statistics import mean\n\nwords = ["kiwi", "banana", "fig"]\nprint(sorted(words, key=len))\nprint(max(words, key=lambda w: w.count("a")))\nprint(math.sqrt(81), mean([2, 4, 9]))', output: '[\'fig\', \'kiwi\', \'banana\']\nbanana\n9.0 5' },
          task: 'Move the functions you wrote last lesson into helpers.py, import them from main.py and add an if __name__ == "__main__" block that tests them.',
          quiz: [
            { q: 'What is if __name__ == "__main__": for?', options: ['It makes the code faster', 'Code under it runs only when the file is run directly, not when imported', 'It is required in every file'], answer: 1, explain: 'When imported, __name__ is the module name, so the block is skipped.',
              explainWrong: { 0: 'It has nothing to do with speed.', 2: 'It is optional but very useful.' } },
            { q: 'sorted(["bb", "a", "ccc"], key=len) gives…', options: ['["a", "bb", "ccc"]', '["ccc", "bb", "a"]', '["a", "ccc", "bb"]'], answer: 0, explain: 'key=len sorts by length, shortest first.',
              explainWrong: { 1: 'That needs reverse=True.', 2: 'That is not ordered by length.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 6 */
    {
      id: 'py06', title: 'Files, errors and data formats', phase: 'p2', core: true,
      summary: 'Read and write text, CSV and JSON files with pathlib and with-blocks; handle errors with try/except; raise your own exceptions.',
      useCases: [
        { title: 'Turning a CSV export into a summary', where: 'Finance, M-Pesa or bank statements, school results',
          why: 'Most organisations live on spreadsheets. csv.DictReader reads each row as a dict.',
          code: 'import csv\nfrom collections import defaultdict\n\ntotals = defaultdict(float)\nwith open("expenses.csv", newline="") as f:\n    for row in csv.DictReader(f):\n        totals[row["category"]] += float(row["amount"])\nprint(dict(totals))' },
        { title: 'Saving app settings as JSON', where: 'Desktop tools, bots, games',
          why: 'JSON is readable by humans and every language, and maps straight to dicts.',
          code: 'import json\nfrom pathlib import Path\n\npath = Path("settings.json")\nsettings = json.loads(path.read_text()) if path.exists() else {"theme": "dark"}\nsettings["volume"] = 7\npath.write_text(json.dumps(settings, indent=2))' }
      ],
      lessons: [
        {
          id: 'py06l1', title: 'Reading and writing files',
          body: '<p>Always open files in a <code>with</code> block so they close even if an error happens: <code>with open("notes.txt", "w", encoding="utf-8") as f:</code>. Modes: <code>"r"</code> read, <code>"w"</code> write (overwrites), <code>"a"</code> append.</p><p><code>pathlib.Path</code> is the modern way to handle paths: <code>Path("data") / "file.txt"</code>, <code>.exists()</code>, <code>.read_text()</code>, <code>.glob("*.csv")</code>.</p><p>Use the <code>csv</code> module for spreadsheets and <code>json</code> for structured data: <code>json.dumps</code>/<code>json.loads</code> for strings, <code>json.dump</code>/<code>json.load</code> for files.</p>',
          example: { code: 'import json\n\ndata = {"name": "Ada", "skills": ["python", "maths"]}\ntext = json.dumps(data)\nprint(text)\nback = json.loads(text)\nprint(back["skills"][0])', output: '{"name": "Ada", "skills": ["python", "maths"]}\npython' },
          task: 'Write a script that appends a line "date, minutes studied, topic" to study_log.csv each time it runs, then prints the total minutes so far.',
          quiz: [
            { q: 'Why use with open(...) as f?', options: ['It is faster', 'The file is closed automatically, even after an error', 'It is the only way to read files'], answer: 1, explain: 'with guarantees the clean-up step.',
              explainWrong: { 0: 'Speed is the same.', 2: 'You can call open and close yourself, but it is easy to forget close.' } },
            { q: 'Which mode adds to the end of an existing file?', options: ['"w"', '"a"', '"r"'], answer: 1, explain: '"a" means append.',
              explainWrong: { 0: '"w" empties the file first.', 2: '"r" only reads.' } }
          ]
        },
        {
          id: 'py06l2', title: 'Handling errors',
          body: '<p>When something fails Python raises an <b>exception</b>. Catch the ones you expect:</p><pre><code>try:\n    n = int(text)\nexcept ValueError:\n    n = 0\nelse:\n    print("parsed")\nfinally:\n    print("always runs")</code></pre><ul><li>Catch specific exceptions (<code>ValueError</code>, <code>KeyError</code>, <code>FileNotFoundError</code>), never a bare <code>except:</code> that hides bugs.</li><li><code>raise ValueError("age must be positive")</code> stops bad data early.</li><li>Create your own: <code>class InsufficientFunds(Exception): pass</code>.</li></ul>',
          example: { code: 'def parse_age(text):\n    try:\n        age = int(text)\n    except ValueError:\n        return None\n    if age < 0:\n        raise ValueError("age must be positive")\n    return age\n\nprint(parse_age("21"), parse_age("abc"))\ntry:\n    parse_age("-4")\nexcept ValueError as e:\n    print("error:", e)', output: '21 None\nerror: age must be positive' },
          task: 'Make your study-log script survive a missing file, a blank line and a line with letters where the minutes should be. Print a warning for each bad line instead of crashing.',
          quiz: [
            { q: 'Why avoid a bare except:?', options: ['It is slower', 'It catches everything, including bugs and Ctrl+C, and hides them', 'Python does not allow it'], answer: 1, explain: 'Catch only what you expect and can handle.',
              explainWrong: { 0: 'Speed is not the issue.', 2: 'It is allowed, which is why it is a trap.' } },
            { q: 'When does a finally block run?', options: ['Only when there was an error', 'Only when there was no error', 'Always'], answer: 2, explain: 'finally is for clean-up that must always happen.',
              explainWrong: { 0: 'That is except.', 1: 'That is else.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 7 */
    {
      id: 'py07', title: 'Object-oriented programming', phase: 'p2', core: true,
      summary: 'Classes and objects, __init__ and self, methods, properties, dunder methods, inheritance and composition, dataclasses.',
      useCases: [
        { title: 'Modelling a bank account', where: 'Fintech, SACCO and wallet apps',
          why: 'A class keeps the balance and the rules that change it together, so nobody edits the balance by accident.',
          code: 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("deposit must be positive")\n        self._balance += amount\n\n    @property\n    def balance(self):\n        return self._balance' },
        { title: 'Data records with dataclasses', where: 'APIs, configs, game entities',
          why: 'dataclass writes __init__, __repr__ and __eq__ for you, so a record is one short class.',
          code: 'from dataclasses import dataclass, field\n\n@dataclass\nclass Order:\n    id: int\n    items: list = field(default_factory=list)\n    paid: bool = False' }
      ],
      lessons: [
        {
          id: 'py07l1', title: 'Classes, objects and methods',
          body: '<p>A <b>class</b> is a blueprint; an <b>object</b> is one thing made from it. <code>__init__</code> sets up a new object; <code>self</code> is the object itself.</p><ul><li>Methods are functions inside the class that use <code>self</code>.</li><li><code>@property</code> lets you read a computed value like an attribute.</li><li><b>Dunder methods</b> plug into Python: <code>__repr__</code> (how it prints), <code>__eq__</code> (==), <code>__len__</code>, <code>__lt__</code> (sorting).</li><li><code>@dataclass</code> generates the boilerplate for simple record classes.</li></ul>',
          example: { code: 'from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    pages: int\n\n    def read_time(self, pages_per_hour=40):\n        return round(self.pages / pages_per_hour, 1)\n\nb = Book("Python Basics", 300)\nprint(b)\nprint(b.read_time())\nprint(b == Book("Python Basics", 300))', output: 'Book(title=\'Python Basics\', pages=300)\n7.5\nTrue' },
          task: 'Write a Student class with a name and a list of scores, an add_score method that rejects scores outside 0 to 100, and an average property.',
          quiz: [
            { q: 'What is self?', options: ['A keyword that makes methods private', 'The object the method was called on', 'The class itself'], answer: 1, explain: 'b.read_time() passes b as self.',
              explainWrong: { 0: 'Python has no private keyword; self is just the first parameter.', 2: 'The class is passed as cls in a classmethod, not self.' } },
            { q: 'What does @dataclass give you for free?', options: ['__init__, __repr__ and __eq__', 'A database table', 'Faster code'], answer: 0, explain: 'It writes the boilerplate methods from the field list.',
              explainWrong: { 1: 'It has nothing to do with databases.', 2: 'Speed is the same.' } }
          ]
        },
        {
          id: 'py07l2', title: 'Inheritance and composition',
          body: '<p><b>Inheritance</b>: <code>class Savings(Account):</code> gets all of Account and can add or override methods. Call the parent with <code>super().__init__(...)</code>.</p><p><b>Composition</b>: an object holds other objects (<code>Library</code> has a list of <code>Book</code>s). Prefer composition unless the child really "is a" kind of the parent.</p><p><b>Polymorphism</b>: different classes with the same method name can be used the same way, e.g. every <code>Shape</code> has <code>area()</code>.</p>',
          example: { code: 'class Shape:\n    def area(self):\n        raise NotImplementedError\n\nclass Rect(Shape):\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n    def area(self):\n        return self.w * self.h\n\nclass Square(Rect):\n    def __init__(self, side):\n        super().__init__(side, side)\n\nshapes = [Rect(2, 3), Square(4)]\nprint([s.area() for s in shapes])\nprint(isinstance(shapes[1], Rect))', output: '[6, 16]\nTrue' },
          task: 'Model a Library that holds Books (composition) and an EBook that inherits from Book and adds a file size. Add a method that lists everything over 200 pages.',
          quiz: [
            { q: 'What does super().__init__(...) do?', options: ['Creates a new parent object', 'Runs the parent class\'s __init__ on this object', 'Deletes the parent'], answer: 1, explain: 'It lets the parent set up its part of the object.',
              explainWrong: { 0: 'No second object is created.', 2: 'Nothing is deleted.' } },
            { q: 'A Car has an Engine. Which design fits?', options: ['class Car(Engine)', 'Composition: Car holds an Engine object', 'class Engine(Car)'], answer: 1, explain: '"Has a" means composition. Inheritance is for "is a".',
              explainWrong: { 0: 'A car is not a kind of engine.', 2: 'An engine is not a kind of car.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 8 */
    {
      id: 'py08', title: 'The standard library', phase: 'p3', core: true,
      summary: 'Batteries included: datetime, collections, itertools, re, random, os and sys, argparse, logging. Know what exists before you install anything.',
      useCases: [
        { title: 'Finding phone numbers and emails in text', where: 'CRM imports, data cleaning, compliance',
          why: 're pulls structured pieces out of messy text.',
          code: 'import re\ntext = "Call 0712 345678 or mail info@shop.co.ke"\nphones = re.findall(r"07\\d{2} ?\\d{6}", text)\nemails = re.findall(r"[\\w.]+@[\\w.]+", text)' },
        { title: 'Due dates and reminders', where: 'Loans, subscriptions, study planners',
          why: 'datetime does calendar maths correctly, including month lengths and leap years.',
          code: 'from datetime import date, timedelta\ndue = date(2026, 12, 2) + timedelta(days=30)\nprint(due.isoformat(), (due - date(2026, 12, 2)).days)' }
      ],
      lessons: [
        {
          id: 'py08l1', title: 'datetime, collections and itertools',
          body: '<ul><li><code>datetime</code>: <code>date.today()</code>, <code>timedelta(days=7)</code>, <code>strftime("%d %b %Y")</code>, <code>fromisoformat</code>. Use <code>zoneinfo.ZoneInfo("Africa/Nairobi")</code> for time zones.</li><li><code>collections</code>: <code>Counter</code> (counting), <code>defaultdict</code> (dict with a default), <code>deque</code> (fast queue), <code>namedtuple</code>.</li><li><code>itertools</code>: <code>chain</code>, <code>groupby</code>, <code>combinations</code>, <code>permutations</code>, <code>islice</code>, <code>accumulate</code>.</li></ul>',
          example: { code: 'from collections import Counter, deque\nfrom itertools import combinations, accumulate\nfrom datetime import date, timedelta\n\nprint(Counter("mississippi").most_common(2))\nprint(list(combinations("ABC", 2)))\nprint(list(accumulate([5, 10, 20])))\nq = deque([1, 2, 3]); q.appendleft(0); q.pop()\nprint(list(q))\nprint(date(2026, 2, 27) + timedelta(days=2))', output: '[(\'i\', 4), (\'s\', 4)]\n[(\'A\', \'B\'), (\'A\', \'C\'), (\'B\', \'C\')]\n[5, 15, 35]\n[0, 1, 2]\n2026-03-01' },
          task: 'Read a list of dates you studied and print your longest run of consecutive days, using datetime and timedelta.',
          quiz: [
            { q: 'Which tool counts how often each item appears?', options: ['collections.Counter', 'itertools.chain', 'datetime.timedelta'], answer: 0, explain: 'Counter("hello") gives counts for each letter.',
              explainWrong: { 1: 'chain joins iterables.', 2: 'timedelta is a length of time.' } },
            { q: 'date(2026, 2, 27) + timedelta(days=2) is…', options: ['2026-02-29', '2026-03-01', 'An error'], answer: 1, explain: '2026 is not a leap year, so February has 28 days.',
              explainWrong: { 0: 'There is no 29 February in 2026.', 2: 'datetime handles month ends for you.' } }
          ]
        },
        {
          id: 'py08l2', title: 're, argparse and logging',
          body: '<ul><li><code>re</code>: <code>re.search</code>, <code>re.findall</code>, <code>re.sub</code>. Write patterns as raw strings: <code>r"\\d+"</code>. <code>\\d</code> digit, <code>\\w</code> word character, <code>+</code> one or more, <code>?</code> optional, groups with <code>( )</code>.</li><li><code>argparse</code> turns a script into a proper command-line tool with <code>--help</code>.</li><li><code>logging</code> instead of print for programs that run unattended: levels <code>DEBUG</code>, <code>INFO</code>, <code>WARNING</code>, <code>ERROR</code>, and timestamps.</li></ul>',
          example: { code: 'import re\n\nlog = "2026-12-01 ERROR disk full; 2026-12-02 INFO ok; 2026-12-02 ERROR timeout"\nerrors = re.findall(r"(\\d{4}-\\d{2}-\\d{2}) ERROR (\\w+)", log)\nprint(errors)\nprint(re.sub(r"\\d", "#", "PIN 4821"))', output: '[(\'2026-12-01\', \'disk\'), (\'2026-12-02\', \'timeout\')]\nPIN ####' },
          task: 'Turn one of your scripts into a CLI with argparse: a positional file name, an optional --limit number and a --verbose flag that switches logging to DEBUG.',
          quiz: [
            { q: 'Why write regex patterns as r"..."?', options: ['They run faster', 'Backslashes are kept as-is, so \\d reaches the regex engine unchanged', 'It is required by re'], answer: 1, explain: 'Raw strings stop Python from treating backslashes as escapes.',
              explainWrong: { 0: 'Speed is the same.', 2: 'It is not required, just much safer.' } },
            { q: 'Why use logging instead of print in a scheduled script?', options: ['Levels, timestamps and output to a file, without changing the code', 'print does not work in scripts', 'logging is shorter to type'], answer: 0, explain: 'You can turn detail up or down and keep a record.',
              explainWrong: { 1: 'print works, it is just limited.', 2: 'It is usually longer to set up.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 9 */
    {
      id: 'py09', title: 'Testing and debugging', phase: 'p3', core: true,
      summary: 'assert, unittest and pytest, test-driven habits, reading tracebacks, the debugger, and type hints with a checker.',
      useCases: [
        { title: 'Tests that protect a payment calculation', where: 'Every company that ships software',
          why: 'A test suite lets you change code without fear. CI runs it on every push.',
          code: '# test_pricing.py  (run with: pytest)\nfrom pricing import with_vat\n\ndef test_with_vat():\n    assert with_vat(100) == 116.0\n\ndef test_zero():\n    assert with_vat(0) == 0' },
        { title: 'Catching type bugs before running', where: 'Large codebases, teams',
          why: 'Type hints plus mypy find "passed a str where an int was expected" without running anything.',
          code: 'def average(scores: list[float]) -> float:\n    return sum(scores) / len(scores) if scores else 0.0\n\n# mypy flags: average("90")' }
      ],
      lessons: [
        {
          id: 'py09l1', title: 'Writing tests',
          body: '<p>A test calls your code with known input and checks the output. With <b>pytest</b>, any function named <code>test_...</code> in a file named <code>test_*.py</code> is a test, and a plain <code>assert</code> is the check.</p><ul><li>Test the normal case, the edge cases (empty, zero, huge) and the error cases (<code>with pytest.raises(ValueError):</code>).</li><li>Keep functions <b>pure</b> where you can (same input, same output, no printing or files) so they are easy to test.</li><li><b>Red, green, refactor</b>: write a failing test, make it pass, then tidy up.</li></ul>',
          example: { code: 'import unittest\n\ndef slugify(title):\n    return "-".join(title.lower().split())\n\nclass TestSlug(unittest.TestCase):\n    def test_basic(self):\n        self.assertEqual(slugify("Learn Python Fast"), "learn-python-fast")\n    def test_spaces(self):\n        self.assertEqual(slugify("  a   b "), "a-b")\n\nresult = unittest.main(argv=["x"], exit=False, verbosity=0).result\nprint("ran", result.testsRun, "failures", len(result.failures))', output: 'ran 2 failures 0', stderr: true },
          task: 'Install pytest (pip install pytest) and write five tests for is_strong(password) from area 5, including one that is meant to fail first.',
          quiz: [
            { q: 'Which functions does pytest run?', options: ['Every function in the project', 'Functions named test_... in files named test_*.py', 'Only functions with a docstring'], answer: 1, explain: 'pytest discovers tests by name.',
              explainWrong: { 0: 'Only test functions are run.', 2: 'Docstrings do not matter for discovery.' } },
            { q: 'Why are pure functions easier to test?', options: ['They are shorter', 'Same input always gives the same output, with no files or printing to set up', 'pytest only supports pure functions'], answer: 1, explain: 'No hidden state means no setup.',
              explainWrong: { 0: 'Length is not the point.', 2: 'pytest can test anything; pure code is just easier.' } }
          ]
        },
        {
          id: 'py09l2', title: 'Debugging and type hints',
          body: '<ul><li><b>Read the traceback bottom-up</b>: the last line is the error type and message, the lines above show the path to it.</li><li>Use <code>breakpoint()</code> to stop inside running code; <code>n</code> next line, <code>s</code> step in, <code>p name</code> print, <code>c</code> continue. VS Code has the same with buttons.</li><li><b>Type hints</b>: <code>def f(x: int) -> str:</code>. Python ignores them at run time, but editors and <code>mypy</code> use them to find bugs early.</li></ul>',
          example: { code: 'def mean(nums: list[float]) -> float:\n    if not nums:\n        raise ValueError("empty list")\n    return sum(nums) / len(nums)\n\ntry:\n    mean([])\nexcept ValueError as e:\n    print(type(e).__name__, "-", e)\nprint(mean.__annotations__["return"])', output: 'ValueError - empty list\n<class \'float\'>' },
          task: 'Take a script of yours that has a bug (or add one), set a breakpoint() before it and step through until you see the wrong value.',
          quiz: [
            { q: 'Where is the actual error message in a traceback?', options: ['The first line', 'The last line', 'It is not shown'], answer: 1, explain: 'The last line has the exception type and message.',
              explainWrong: { 0: 'The first line just says a traceback follows.', 2: 'It is always shown.' } },
            { q: 'Does Python stop you passing a str to def f(x: int)?', options: ['Yes, at run time', 'No; hints are checked by tools such as mypy, not by Python itself', 'Only in Python 2'], answer: 1, explain: 'Hints are documentation that tools can verify.',
              explainWrong: { 0: 'Python does not enforce hints at run time.', 2: 'Python 2 had no type hints.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 10 */
    {
      id: 'py10', title: 'Web, APIs and databases', phase: 'p3', core: true,
      summary: 'HTTP basics, calling REST APIs with requests, building an API with Flask or FastAPI, and storing data in SQLite.',
      useCases: [
        { title: 'Pulling exchange rates from an API', where: 'Fintech, travel, e-commerce',
          why: 'Most live data reaches your code as JSON over HTTP.',
          code: 'import requests\n\nr = requests.get("https://api.frankfurter.dev/v1/latest", params={"base": "USD", "symbols": "EUR"}, timeout=10)\nr.raise_for_status()\nprint(r.json()["rates"]["EUR"])' },
        { title: 'A tiny JSON API', where: 'Mobile app backends, internal tools, microservices',
          why: 'FastAPI turns typed Python functions into documented web endpoints.',
          code: 'from fastapi import FastAPI\n\napp = FastAPI()\nTASKS = []\n\n@app.get("/tasks")\ndef list_tasks():\n    return TASKS\n\n@app.post("/tasks")\ndef add_task(title: str):\n    TASKS.append({"id": len(TASKS) + 1, "title": title})\n    return TASKS[-1]\n# run: uvicorn main:app --reload' }
      ],
      lessons: [
        {
          id: 'py10l1', title: 'HTTP and REST APIs',
          body: '<p>The web is requests and responses. A request has a <b>method</b> (GET read, POST create, PUT/PATCH update, DELETE), a <b>URL</b>, headers and maybe a JSON body. The response has a <b>status code</b> (200 OK, 201 created, 400 bad request, 401/403 not allowed, 404 not found, 500 server error) and usually JSON.</p><p>With the <code>requests</code> library: <code>requests.get(url, params=..., timeout=10)</code>, then <code>r.raise_for_status()</code> and <code>r.json()</code>. Always set a timeout and keep API keys in environment variables, never in code.</p>',
          example: { code: 'from urllib.parse import urlencode\nimport json\n\nparams = {"q": "python", "page": 2}\nprint("https://api.example.com/search?" + urlencode(params))\nresponse_text = \'{"results": [{"title": "Intro"}], "status": 200}\'\ndata = json.loads(response_text)\nprint(data["status"], data["results"][0]["title"])', output: 'https://api.example.com/search?q=python&page=2\n200 Intro' },
          task: 'Use requests to call a free public API (for example a weather or quotes API), handle a timeout and a non-200 status, and print three fields from the JSON.',
          quiz: [
            { q: 'Which status code means "not found"?', options: ['200', '404', '500'], answer: 1, explain: '4xx are client errors; 404 means the resource does not exist.',
              explainWrong: { 0: '200 means OK.', 2: '500 means the server failed.' } },
            { q: 'Where should an API key go?', options: ['In the code so it is easy to find', 'In an environment variable read with os.environ', 'In the URL you share'], answer: 1, explain: 'Keys in code end up on GitHub and get stolen.',
              explainWrong: { 0: 'Committed keys are a classic leak.', 2: 'Shared URLs leak keys too.' } }
          ]
        },
        {
          id: 'py10l2', title: 'Databases with SQLite',
          body: '<p>SQLite is a database in a single file and ships with Python (<code>import sqlite3</code>). Learn four SQL statements: <code>CREATE TABLE</code>, <code>INSERT</code>, <code>SELECT ... WHERE ... ORDER BY</code>, <code>UPDATE</code>/<code>DELETE</code>.</p><p>Always pass values with <b>placeholders</b> (<code>?</code>), never with f-strings: <code>cur.execute("SELECT * FROM users WHERE name = ?", (name,))</code>. This prevents SQL injection.</p><p>Later, an ORM such as SQLAlchemy maps tables to classes.</p>',
          example: { code: 'import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE books (title TEXT, pages INTEGER)")\ndb.executemany("INSERT INTO books VALUES (?, ?)", [("Intro", 120), ("Advanced", 480), ("Tips", 90)])\nrows = db.execute("SELECT title FROM books WHERE pages > ? ORDER BY pages", (100,)).fetchall()\nprint(rows)\nprint(db.execute("SELECT COUNT(*), SUM(pages) FROM books").fetchone())', output: '[(\'Intro\',), (\'Advanced\',)]\n(3, 690)' },
          task: 'Move your study log from CSV into a SQLite table and write queries for: minutes per topic, minutes per week, and the last 5 sessions.',
          quiz: [
            { q: 'Why use ? placeholders instead of an f-string in SQL?', options: ['It looks nicer', 'It prevents SQL injection and quoting bugs', 'f-strings do not work with sqlite3'], answer: 1, explain: 'The driver escapes values safely.',
              explainWrong: { 0: 'Safety, not looks.', 2: 'They work, which is exactly the danger.' } },
            { q: 'Where does an SQLite database live?', options: ['On a separate server', 'In a single file (or in memory)', 'In the cloud'], answer: 1, explain: 'That is why it is perfect for learning and small apps.',
              explainWrong: { 0: 'PostgreSQL and MySQL need a server; SQLite does not.', 2: 'It is local.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 11 */
    {
      id: 'py11', title: 'Data and automation', phase: 'p4', core: true,
      summary: 'Automate boring tasks, work with tables in pandas, make charts, and schedule scripts to run by themselves.',
      useCases: [
        { title: 'Monthly sales report in pandas', where: 'Retail, NGOs, finance teams',
          why: 'A few lines replace an afternoon of spreadsheet pivots, and run the same way every month.',
          code: 'import pandas as pd\n\ndf = pd.read_csv("sales.csv", parse_dates=["date"])\nmonthly = df.groupby(df["date"].dt.to_period("M"))["amount"].sum()\nmonthly.to_csv("monthly_report.csv")' },
        { title: 'A daily study reminder', where: 'Personal productivity, operations jobs',
          why: 'A script plus a scheduler (cron, Task Scheduler or the schedule library) does a job every day without you.',
          code: 'import schedule, time\n\ndef remind():\n    print("Time to study: open the Study Companion")\n\nschedule.every().day.at("09:00").do(remind)\nwhile True:\n    schedule.run_pending()\n    time.sleep(30)' }
      ],
      lessons: [
        {
          id: 'py11l1', title: 'Automating everyday tasks',
          body: '<p>Look for anything you do by hand more than three times: renaming files, merging spreadsheets, sending the same email, downloading reports.</p><ul><li>Files and folders: <code>pathlib</code>, <code>shutil</code> (copy, move, zip).</li><li>Run other programs: <code>subprocess.run([...], check=True)</code>.</li><li>Schedule: cron on Linux/macOS, Task Scheduler on Windows, or the <code>schedule</code> library inside a running script.</li><li>Make it safe: a <b>dry-run</b> flag that only prints what would change, and logging.</li></ul>',
          example: { code: 'from pathlib import PurePath\n\nfiles = ["report.pdf", "photo.JPG", "notes.txt", "scan.pdf"]\nplan = {}\nfor name in files:\n    ext = PurePath(name).suffix.lower().lstrip(".")\n    plan.setdefault(ext, []).append(name)\nfor folder, names in sorted(plan.items()):\n    print(f"would move {names} -> {folder}/")', output: 'would move [\'photo.JPG\'] -> jpg/\nwould move [\'report.pdf\', \'scan.pdf\'] -> pdf/\nwould move [\'notes.txt\'] -> txt/' },
          task: 'Write a Downloads organiser that sorts files into folders by type, with a --dry-run flag that is on by default.',
          quiz: [
            { q: 'Why add a --dry-run mode to an automation script?', options: ['It runs faster', 'You can see what would change before anything is moved or deleted', 'Schedulers require it'], answer: 1, explain: 'A safe preview catches mistakes before they cost you files.',
              explainWrong: { 0: 'Speed is not the point.', 2: 'It is a habit, not a requirement.' } },
            { q: 'Which module copies and moves files?', options: ['shutil', 're', 'json'], answer: 0, explain: 'shutil.copy, shutil.move, shutil.make_archive.',
              explainWrong: { 1: 're is for text patterns.', 2: 'json is for data.' } }
          ]
        },
        {
          id: 'py11l2', title: 'Tables with pandas',
          body: '<p><b>pandas</b> (<code>pip install pandas</code>) is the standard tool for tables. A <code>DataFrame</code> is a table; a <code>Series</code> is one column.</p><ul><li>Load: <code>pd.read_csv</code>, <code>pd.read_excel</code>. Look: <code>df.head()</code>, <code>df.info()</code>, <code>df.describe()</code>.</li><li>Select: <code>df["col"]</code>, filter: <code>df[df["amount"] &gt; 100]</code>.</li><li>Group: <code>df.groupby("category")["amount"].sum()</code>. Clean: <code>dropna</code>, <code>fillna</code>, <code>astype</code>.</li><li>Charts: <code>df.plot()</code> with matplotlib.</li></ul><p>Learn the same ideas with plain Python first (this example), then pandas makes them one line.</p>',
          example: { code: 'rows = [\n    {"cat": "food", "amount": 300},\n    {"cat": "rent", "amount": 1500},\n    {"cat": "food", "amount": 200},\n]\n# plain Python version of df.groupby("cat")["amount"].sum()\ntotals = {}\nfor r in rows:\n    totals[r["cat"]] = totals.get(r["cat"], 0) + r["amount"]\nprint(totals)\nprint(max(totals, key=totals.get))', output: '{\'food\': 500, \'rent\': 1500}\nrent' },
          task: 'Export a statement or any table you have as CSV, load it with pandas and answer: total per category, the biggest single item and the monthly trend.',
          quiz: [
            { q: 'What is a DataFrame?', options: ['A chart', 'A table of rows and named columns', 'A database server'], answer: 1, explain: 'Think of a spreadsheet you can program.',
              explainWrong: { 0: 'You can plot one, but it is the table itself.', 2: 'It lives in memory in your program.' } },
            { q: 'df[df["amount"] > 100] does what?', options: ['Keeps rows where amount is over 100', 'Deletes the amount column', 'Adds 100 to every amount'], answer: 0, explain: 'A True/False column used inside [ ] filters rows.',
              explainWrong: { 1: 'Columns are removed with drop.', 2: 'That would be df["amount"] + 100.' } }
          ]
        }
      ]
    },
    /* ------------------------------------------------------------------ 12 */
    {
      id: 'py12', title: 'Advanced Python', phase: 'p4', core: false,
      summary: 'Iterators and generators, decorators, context managers, comprehensions of every kind, async and concurrency, packaging.',
      useCases: [
        { title: 'Streaming a huge log file', where: 'DevOps, security, data engineering',
          why: 'A generator reads one line at a time, so a 20 GB file uses almost no memory.',
          code: 'def errors(path):\n    with open(path) as f:\n        for line in f:\n            if "ERROR" in line:\n                yield line.rstrip()\n\nfor e in errors("server.log"):\n    print(e)' },
        { title: 'Timing and retry decorators', where: 'Web services, scrapers, ML pipelines',
          why: 'A decorator adds behaviour (timing, caching, retries, auth checks) to many functions without editing each one.',
          code: 'import functools, time\n\ndef retry(times=3):\n    def deco(fn):\n        @functools.wraps(fn)\n        def wrapper(*a, **kw):\n            for i in range(times):\n                try:\n                    return fn(*a, **kw)\n                except ConnectionError:\n                    time.sleep(2 ** i)\n            raise ConnectionError("still failing")\n        return wrapper\n    return deco' }
      ],
      lessons: [
        {
          id: 'py12l1', title: 'Generators, decorators and context managers',
          body: '<ul><li>A <b>generator</b> function uses <code>yield</code> and produces values one at a time, on demand. Generator expressions: <code>sum(x * x for x in range(10))</code>.</li><li>A <b>decorator</b> is a function that takes a function and returns a new one: <code>@functools.lru_cache</code>, <code>@app.get</code>, <code>@pytest.fixture</code>.</li><li>A <b>context manager</b> runs set-up and clean-up around a block: <code>with open(...)</code>, or your own with <code>@contextlib.contextmanager</code>.</li></ul>',
          example: { code: 'import functools\n\ndef countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))\n\ndef shout(fn):\n    @functools.wraps(fn)\n    def wrapper(*args):\n        return fn(*args).upper() + "!"\n    return wrapper\n\n@shout\ndef greet(name):\n    return f"hello {name}"\n\nprint(greet("ada"), greet.__name__)', output: '[3, 2, 1]\nHELLO ADA! greet' },
          task: 'Write a @timer decorator that prints how long a function took, and a generator that yields the lines of a file that contain a word you pass in.',
          quiz: [
            { q: 'What does yield do?', options: ['Ends the function for good', 'Hands back one value and pauses until the next one is asked for', 'Prints a value'], answer: 1, explain: 'The function resumes where it paused.',
              explainWrong: { 0: 'That is return.', 2: 'Nothing is printed.' } },
            { q: 'Why use functools.wraps in a decorator?', options: ['It makes the wrapper keep the original function\'s name and docstring', 'It is required for decorators to run', 'It caches results'], answer: 0, explain: 'Without it, greet.__name__ would be "wrapper".',
              explainWrong: { 1: 'Decorators run without it, but lose the name.', 2: 'Caching is lru_cache.' } }
          ]
        },
        {
          id: 'py12l2', title: 'Concurrency and packaging',
          body: '<ul><li><b>asyncio</b> runs many waiting tasks (network calls) at once in one thread: <code>async def</code>, <code>await</code>, <code>asyncio.gather</code>.</li><li><b>Threads</b> (<code>concurrent.futures.ThreadPoolExecutor</code>) also suit waiting on I/O. <b>Processes</b> (<code>ProcessPoolExecutor</code>) use several CPU cores for heavy maths.</li><li><b>Packaging</b>: a <code>pyproject.toml</code>, a <code>src/</code> folder, tests, and <code>pip install -e .</code>. Tools: <code>venv</code>, <code>pip</code>, <code>ruff</code> (lint), <code>black</code> (format), <code>mypy</code>.</li></ul>',
          example: { code: 'import asyncio\n\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    return f"{name} done"\n\nasync def main():\n    results = await asyncio.gather(fetch("a", 0.02), fetch("b", 0.01))\n    print(results)\n\nasyncio.run(main())', output: '[\'a done\', \'b done\']' },
          task: 'Download 10 web pages one after another, then again with asyncio (aiohttp or httpx) or a ThreadPoolExecutor, and compare the time.',
          quiz: [
            { q: 'Which suits 100 slow network calls best?', options: ['asyncio or threads', 'ProcessPoolExecutor', 'A for loop with time.sleep'], answer: 0, explain: 'The work is waiting, so overlapping the waits gives the speed-up.',
              explainWrong: { 1: 'Processes help heavy CPU work, not waiting.', 2: 'That runs them one by one.' } },
            { q: 'In the example, what order are results in?', options: ['The order they finished: b, a', 'The order passed to gather: a, b', 'Random'], answer: 1, explain: 'gather returns results in the order you passed the tasks, whatever finished first.',
              explainWrong: { 0: 'b finished first, but gather keeps the call order.', 2: 'The order is guaranteed.' } }
          ]
        }
      ]
    }
  ];

  var glossary = [
    { id: 'variable', term: 'Variable', def: 'A name that points to a value, e.g. age = 21.' },
    { id: 'type', term: 'Type', def: 'The kind of a value: int, float, str, bool, list, dict and so on. type(x) tells you.' },
    { id: 'string', term: 'String (str)', def: 'Text in quotes. Immutable: methods return a new string.' },
    { id: 'fstring', term: 'f-string', def: 'A string starting with f that fills in {expressions}: f"{name} is {age}".' },
    { id: 'list', term: 'List', def: 'An ordered, changeable collection: [1, 2, 3].' },
    { id: 'tuple', term: 'Tuple', def: 'An ordered collection that cannot change: (3, 4).' },
    { id: 'dict', term: 'Dictionary (dict)', def: 'Maps keys to values: {"name": "Ada"}.' },
    { id: 'set', term: 'Set', def: 'Unique values with no order: {1, 2, 3}. Fast membership tests.' },
    { id: 'mutable', term: 'Mutable / immutable', def: 'Mutable objects (list, dict, set) can change in place; immutable ones (int, str, tuple) cannot.' },
    { id: 'truthy', term: 'Truthy / falsy', def: '0, "", [], {}, None and False count as False in an if; most other values count as True.' },
    { id: 'loop', term: 'Loop', def: 'Repeats code: for walks a sequence, while repeats while a condition is True.' },
    { id: 'comprehension', term: 'Comprehension', def: 'Builds a list, dict or set in one expression: [x * 2 for x in nums].' },
    { id: 'function', term: 'Function', def: 'A named, reusable block of code defined with def that can take arguments and return a value.' },
    { id: 'argument', term: 'Argument / parameter', def: 'Parameters are the names in the def line; arguments are the values passed in a call.' },
    { id: 'return', term: 'Return value', def: 'What a function sends back with return. Without return it is None.' },
    { id: 'scope', term: 'Scope', def: 'Where a name is visible. Names made inside a function are local to it.' },
    { id: 'lambda', term: 'Lambda', def: 'A one-expression unnamed function: lambda x: x * 2.' },
    { id: 'module', term: 'Module', def: 'A .py file you can import. A package is a folder of modules.' },
    { id: 'pip', term: 'pip', def: 'Python\'s package installer: pip install requests.' },
    { id: 'venv', term: 'Virtual environment', def: 'A folder with its own Python and packages for one project: python -m venv .venv.' },
    { id: 'exception', term: 'Exception', def: 'An error raised while running. Handle it with try/except or let it stop the program.' },
    { id: 'traceback', term: 'Traceback', def: 'The error report. Read it bottom-up: the last line is the error, the lines above show where.' },
    { id: 'class', term: 'Class', def: 'A blueprint for objects, bundling data (attributes) and behaviour (methods).' },
    { id: 'object', term: 'Object / instance', def: 'One thing made from a class: b = Book("Intro", 120).' },
    { id: 'self', term: 'self', def: 'The first parameter of a method: the object the method was called on.' },
    { id: 'inheritance', term: 'Inheritance', def: 'A class that extends another and reuses its code: class Square(Rect).' },
    { id: 'dunder', term: 'Dunder method', def: 'A method with double underscores such as __init__ or __repr__ that Python calls for you.' },
    { id: 'dataclass', term: 'Dataclass', def: 'A class decorated with @dataclass that gets __init__, __repr__ and __eq__ written for it.' },
    { id: 'json', term: 'JSON', def: 'A text format for data shared by every language. Loads into dicts and lists.' },
    { id: 'csv', term: 'CSV', def: 'Comma-separated values: a plain-text table. Read with the csv module or pandas.' },
    { id: 'api', term: 'API', def: 'A way for programs to talk to each other; on the web usually JSON over HTTP.' },
    { id: 'http', term: 'HTTP status code', def: 'A number in every web response: 200 OK, 404 not found, 500 server error.' },
    { id: 'sql', term: 'SQL', def: 'The language for asking databases: SELECT, INSERT, UPDATE, DELETE.' },
    { id: 'injection', term: 'SQL injection', def: 'An attack where input changes your SQL. Prevent it with ? placeholders.' },
    { id: 'test', term: 'Unit test', def: 'Code that calls a small piece of your program with known input and checks the result.' },
    { id: 'pure', term: 'Pure function', def: 'Same input always gives the same output, with no side effects such as printing or writing files.' },
    { id: 'typehint', term: 'Type hint', def: 'An annotation such as x: int that tools like mypy check. Python itself ignores it at run time.' },
    { id: 'generator', term: 'Generator', def: 'A function that uses yield to produce values one at a time, on demand.' },
    { id: 'decorator', term: 'Decorator', def: 'A function that wraps another to add behaviour, applied with @name above a def.' },
    { id: 'contextmanager', term: 'Context manager', def: 'Something used with "with" that sets up and cleans up around a block.' },
    { id: 'async', term: 'async / await', def: 'Lets one thread overlap many waiting tasks such as network calls.' },
    { id: 'dataframe', term: 'DataFrame', def: 'A pandas table of rows and named columns.' },
    { id: 'refactor', term: 'Refactor', def: 'Change the structure of code without changing what it does, with tests as a safety net.' },
    { id: 'git', term: 'Git', def: 'Version control: saves snapshots (commits) of your project so you can go back and collaborate.' },
    { id: 'repl', term: 'REPL', def: 'Read-Eval-Print Loop: the interactive Python prompt.' }
  ];

  return { id: 'python', name: 'Python', icon: '🐍', status: 'active', fence: 'python', schedule: schedule, areas: areas, glossary: glossary };
});
