/* Study Companion UI. Plain JavaScript, no dependencies. Data stays in this browser (localStorage). */
(function () {
  'use strict';
  var L = window.Logic, R = window.SRS, TRACKS = window.TRACKS || {};
  var KEY = 'studyCompanion.v1';

  /* ---------- state ---------- */
  var RECOVERY = null;
  function load() {
    var raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { return L.defaults(); }
    if (!raw) return L.defaults();
    var data;
    try { data = JSON.parse(raw); } catch (e) { RECOVERY = { raw: raw, errors: ['The saved data is not valid JSON.'] }; return L.defaults(); }
    var v = L.validateState(data);
    if (!v.ok) { RECOVERY = { raw: raw, errors: v.errors }; return L.defaults(); }
    return L.migrate(data);
  }
  var S = load();
  function save() {
    if (RECOVERY) return; // never overwrite data we could not read
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save (storage blocked). Export your data to keep it.'); }
  }
  function T() { return L.track(TRACKS, S.settings.track); }
  var now = function () { return new Date(); };

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function pct(x) { return Math.round(x * 100) + '%'; }
  function bar(x) { return '<div class="bar" role="img" aria-label="' + pct(x) + '"><div style="width:' + Math.round(Math.max(0, Math.min(1, x)) * 100) + '%"></div></div>'; }
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('show'); }, 2600); }
  function download(name, text, type) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'application/json' }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  var CODE_ID = 0, CODES = {};
  function code(src, lang) {
    var id = 'c' + (++CODE_ID); CODES[id] = src;
    return '<div class="codebox"><button class="copy" data-action="copy" data-code="' + id + '" aria-label="Copy code">Copy</button><pre><code class="lang-' + esc(lang || 'python') + '">' + highlight(src) + '</code></pre></div>';
  }
  /** Light syntax colouring for Python: comments, strings, keywords, numbers. Works on escaped text. */
  var KW = /\b(def|class|return|if|elif|else|for|while|in|not|and|or|import|from|as|with|try|except|finally|raise|yield|lambda|None|True|False|async|await|pass|break|continue|global|is)\b/g;
  function highlight(src) {
    return String(src).split('\n').map(function (line) {
      var out = '', i = 0, m, re = /(#.*$)|("""[\s\S]*?"""|'[^'\n]*'|"[^"\n]*")/g;
      while ((m = re.exec(line))) {
        out += plain(line.slice(i, m.index));
        out += m[1] ? '<span class="tk-c">' + esc(m[1]) + '</span>' : '<span class="tk-s">' + esc(m[2]) + '</span>';
        i = re.lastIndex;
      }
      return out + plain(line.slice(i));
    }).join('\n');
    function plain(s) { return esc(s).replace(KW, '<span class="tk-k">$1</span>').replace(/\b(\d[\d_]*(?:\.\d+)?)\b/g, '<span class="tk-n">$1</span>'); }
  }
  function lessonHref(id) { return '#lesson/' + id; }
  function phaseName(t, id) { var p = (t.phases || []).filter(function (x) { return x.id === id; })[0]; return p ? p.title : id === 'cap' ? 'Capstone' : id; }

  /* ---------- views ---------- */
  var views = {};

  views.dashboard = function () {
    var t = T(), n = L.nextStep(S, t, now(), R.dueCount(S, now()));
    var lessons = L.allLessons(t), done = lessons.filter(function (l) { return L.lessonComplete(S, l.id); }).length;
    var tried = (t.examples || []).filter(function (e) { return S.examples[e.id] && S.examples[e.id].tried; }).length;
    var projDone = (t.projects || []).filter(function (p) { return L.projectProgress(S, p).complete; }).length;
    var cur = L.currentPhase(S, t);
    var road = (t.phases || []).map(function (p) {
      var pp = L.phaseProgress(S, t, p.id);
      return '<li class="' + (pp.complete ? 'done' : p.id === cur ? 'now' : '') + '">' + esc(p.title.replace(/^Phase \d+: /, '')) + '</li>';
    }).join('') + '<li class="' + (cur === 'cap' ? 'now' : '') + '">Capstone</li>';
    var today = '';
    var pd = L.planDay(S.settings.startDate, now()), plan = L.buildPlan(t, S.settings.minutesPerDay);
    if (pd >= 1 && pd <= plan.length) { var p = plan[pd - 1]; today = '<div class="card"><h2>Today in your plan (day ' + pd + ' of ' + plan.length + ')</h2><p><b>' + esc(p.topic) + '</b>: ' + esc(p.focus) + '</p><a class="btn ghost" href="' + p.link + '">Open</a></div>'; }
    else if (!S.settings.startDate) today = '<div class="card"><h2>Plan your weeks</h2><p>Set a start date and daily minutes in the <a href="#planner">Planner</a> to see what to study each day, and to export a timetable for the Python reminder script.</p></div>';
    var tracks = L.trackList(TRACKS).map(function (tr) {
      return '<button class="chip' + (tr.id === t.id ? ' on' : '') + '" data-action="track" data-id="' + tr.id + '">' + esc(tr.icon + ' ' + tr.name) + (tr.status !== 'active' ? ' <span class="pill">planned</span>' : '') + '</button>';
    }).join('');
    return '<h1>' + esc(t.icon + ' ' + t.name) + ' study companion</h1>' +
      '<div class="row tracks" role="group" aria-label="Language track">' + tracks + '</div>' +
      '<div class="card next"><h2>Next step</h2><p class="big">' + esc(n.text) + '</p><p class="muted">' + esc(n.why) + '</p><a class="btn" href="' + n.href + '">Go</a></div>' +
      '<div class="card"><h2>Roadmap</h2><ol class="roadmap">' + road + '</ol>' +
      '<div class="kpis"><div><b>' + done + ' / ' + lessons.length + '</b><span>lessons complete</span></div>' +
      '<div><b>' + tried + ' / ' + (t.examples || []).length + '</b><span>examples tried</span></div>' +
      '<div><b>' + projDone + ' / ' + (t.projects || []).length + '</b><span>phase projects done</span></div>' +
      '<div><b>' + (Math.round(L.totalMinutes(S) / 6) / 10) + ' h</b><span>study logged</span></div>' +
      '<div><b>' + L.streak(S, now()) + '</b><span>day streak</span></div>' +
      '<div><b>' + R.dueCount(S, now()) + '</b><span>practice cards due</span></div></div></div>' +
      today +
      (t.schedule && t.schedule.length ? '<div class="card"><h2>Suggested schedule (1 to 2 hours a day)</h2><table class="tbl"><tbody>' + t.schedule.map(function (s) { return '<tr><th>' + esc(s.when) + '</th><td>' + esc(s.what) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '');
  };

  views.course = function () {
    var t = T();
    var head = '<h1>' + esc(t.name) + ' course: key study areas</h1>';
    if (t.status !== 'active') head += '<p class="alert warn">This track is planned. The key study areas below are the roadmap; lessons, examples and projects will be added in the same format as the Python track.</p>';
    return head + (t.phases || []).map(function (ph) {
      return '<h2 class="phase-h">' + esc(ph.title) + ' <span class="muted small">' + esc(ph.weeks) + '</span></h2><p class="muted">' + esc(ph.goal) + '</p>' +
        '<div class="grid2">' + ph.areas.map(function (aid) {
          var a = L.findArea(t, aid); if (!a) return '';
          var p = L.areaProgress(S, a);
          return '<div class="card"><h3><a href="#area/' + a.id + '">' + esc(a.title) + '</a>' + (a.core ? '' : ' <span class="pill">extra</span>') + '</h3><p class="small">' + esc(a.summary) + '</p>' +
            (a.lessons.length ? bar(p.pct) + '<p class="small muted">' + p.done + ' of ' + p.total + ' lessons complete · ' + (a.useCases || []).length + ' real-world use cases · ' + (t.examples || []).filter(function (e) { return e.area === a.id; }).length + ' examples</p>' : '<p class="small muted">Coming soon</p>') + '</div>';
        }).join('') + '</div>';
    }).join('');
  };

  views.area = function (id) {
    var t = T(), a = L.findArea(t, id);
    if (!a) return views.course();
    var ex = (t.examples || []).filter(function (e) { return e.area === a.id; });
    var pj = (t.projects || []).filter(function (p) { return (p.areas || []).indexOf(a.id) >= 0; });
    return '<p><a href="#course">← Course</a></p><h1>' + esc(a.title) + '</h1><p>' + esc(a.summary) + '</p>' +
      '<div class="card"><h2>Lessons</h2><ol>' + a.lessons.map(function (l) { return '<li><a href="' + lessonHref(l.id) + '">' + esc(l.title) + '</a> ' + (L.lessonComplete(S, l.id) ? '<span class="pill open">complete</span>' : '') + '</li>'; }).join('') + '</ol></div>' +
      useCasesHtml(a) +
      (ex.length ? '<div class="card"><h2>Study examples</h2><ul>' + ex.map(function (e) { return '<li><a href="#examples/' + a.id + '">' + esc(e.title) + '</a> <span class="muted small">' + esc(e.concept) + '</span></li>'; }).join('') + '</ul></div>' : '') +
      (pj.length ? '<div class="card"><h2>Projects that use this area</h2><ul>' + pj.map(function (p) { return '<li><a href="#projects/' + p.id + '">' + esc(p.title) + '</a> <span class="muted small">' + esc(phaseName(t, p.phase)) + '</span></li>'; }).join('') + '</ul></div>' : '');
  };

  function useCasesHtml(a) {
    if (!(a.useCases || []).length) return '';
    return '<div class="card"><h2>Real-world use cases</h2>' + a.useCases.map(function (u) {
      return '<div class="usecase"><h3>' + esc(u.title) + '</h3><p class="small"><b>Where:</b> ' + esc(u.where) + '</p><p class="small">' + esc(u.why) + '</p>' + code(u.code) + '</div>';
    }).join('') + '</div>';
  }

  var QZ = {}; // lessonId -> chosen answers (this visit only)
  views.lesson = function (id) {
    var t = T(), l = L.findLesson(t, id);
    if (!l) return views.course();
    var a = L.findArea(t, l.area), all = L.allLessons(t), i = all.map(function (x) { return x.id; }).indexOf(id);
    var rec = S.lessons[id] || {}, chosen = QZ[id] || [];
    var quiz = l.quiz.map(function (q, qi) {
      var pick = chosen[qi];
      return '<div class="quiz-q"><p><b>' + (qi + 1) + '. ' + esc(q.q) + '</b></p><div class="quiz">' + q.options.map(function (o, oi) {
        var cls = pick == null ? '' : oi === q.answer ? ' right' : oi === pick ? ' wrong' : '';
        return '<button class="opt' + cls + '" data-action="quiz" data-l="' + id + '" data-q="' + qi + '" data-o="' + oi + '"' + (pick != null ? ' aria-disabled="true"' : '') + '>' + esc(o) + (cls === ' right' ? ' <span class="mark">✓</span>' : cls === ' wrong' ? ' <span class="mark">✗</span>' : '') + '</button>';
      }).join('') + '</div>' + (pick == null ? '' : '<p class="small ' + (pick === q.answer ? 'pos' : 'neg') + '">' + esc(pick === q.answer ? q.explain : ((q.explainWrong || {})[pick] || '') + ' ' + q.explain) + '</p>') + '</div>';
    }).join('');
    var answered = chosen.filter(function (x) { return x != null; }).length;
    var result = '';
    if (answered === l.quiz.length) { var sc = L.scoreQuiz(l.quiz, chosen); result = '<p class="alert ' + (sc.passed ? 'ok' : 'bad') + '">' + sc.right + ' of ' + sc.total + ' (' + pct(sc.pct) + '). ' + (sc.passed ? 'Passed.' : 'Not yet: 60% passes. Read the explanations and retake.') + ' <button class="btn ghost" data-action="retake" data-l="' + id + '">Retake</button></p>'; }
    return '<p><a href="#area/' + a.id + '">← ' + esc(a.title) + '</a></p><h1>' + esc(l.title) + '</h1>' +
      '<div class="card lesson">' + l.body + '</div>' +
      '<div class="card example"><h2>Worked example</h2><p class="small muted">Predict the output before you open it.</p>' + code(l.example.code) +
      '<details><summary>Show output</summary><pre class="output">' + esc(l.example.output) + '</pre></details></div>' +
      '<div class="card"><h2>Practice task</h2><p>' + esc(l.task) + '</p></div>' +
      '<div class="card"><h2>Quiz ' + (rec.best != null ? '<span class="muted small">best so far ' + pct(rec.best) + '</span>' : '') + '</h2>' + quiz + result + '</div>' +
      '<div class="card row"><label class="ack"><input type="checkbox" data-action="lesson-done" data-l="' + id + '"' + (rec.done ? ' checked' : '') + '> I studied this lesson and did the task</label>' +
      '<span>' + (L.lessonComplete(S, id) ? '<span class="pill open">complete</span>' : '<span class="muted small">Complete = ticked + quiz passed</span>') + '</span></div>' +
      '<div class="row">' + (i > 0 ? '<a class="btn ghost" href="' + lessonHref(all[i - 1].id) + '">← ' + esc(all[i - 1].title) + '</a>' : '<span></span>') + (i < all.length - 1 ? '<a class="btn ghost" href="' + lessonHref(all[i + 1].id) + '">' + esc(all[i + 1].title) + ' →</a>' : '') + '</div>';
  };

  var EXF = { area: '', level: '' };
  views.examples = function (areaId) {
    var t = T();
    if (areaId) EXF.area = areaId;
    var list = (t.examples || []).filter(function (e) { return (!EXF.area || e.area === EXF.area) && (!EXF.level || String(e.level) === EXF.level); });
    var lvl = { 1: 'beginner', 2: 'intermediate', 3: 'advanced' };
    var head = '<h1>' + esc(t.name) + ' study examples <span class="muted small">' + (t.examples || []).length + ' in total</span></h1>';
    if (!(t.examples || []).length) return head + '<p class="alert warn">No examples yet for this track. The format is ready: see js/tracks/javascript.js.</p>';
    return head + '<p class="muted">Type each one yourself, predict the output, then reveal it. Every example runs as-is and its output is checked by the test suite.</p>' +
      '<div class="filters"><label>Area <select data-action="exf" data-k="area"><option value="">All areas</option>' + t.areas.map(function (a) { return '<option value="' + a.id + '"' + (EXF.area === a.id ? ' selected' : '') + '>' + esc(a.title) + '</option>'; }).join('') + '</select></label>' +
      '<label>Level <select data-action="exf" data-k="level"><option value="">All levels</option>' + [1, 2, 3].map(function (n) { return '<option value="' + n + '"' + (EXF.level === String(n) ? ' selected' : '') + '>' + lvl[n] + '</option>'; }).join('') + '</select></label></div>' +
      list.map(function (e) {
        var tried = S.examples[e.id] && S.examples[e.id].tried, a = L.findArea(t, e.area);
        return '<div class="card" id="' + e.id + '"><div class="row"><h2>' + esc(e.title) + '</h2><span class="pill">' + lvl[e.level] + '</span></div>' +
          '<p class="small muted">' + esc(a ? a.title : '') + ' · ' + esc(e.concept) + '</p>' + code(e.code, t.fence) +
          '<details><summary>Show output</summary><pre class="output">' + esc(e.output) + '</pre></details>' +
          '<p class="small"><b>Why it works:</b> ' + esc(e.explain) + '</p><p class="small"><b>Try this:</b> ' + esc(e.tryThis) + '</p>' +
          '<div class="row actions"><label class="ack"><input type="checkbox" data-action="tried" data-id="' + e.id + '"' + (tried ? ' checked' : '') + '> I typed and ran it</label>' +
          '<button class="btn ghost" data-action="srs-add" data-card="x:' + e.id + '">Add to Practice</button></div></div>';
      }).join('') + (list.length ? '' : '<p class="muted">No examples match these filters.</p>');
  };

  views.realworld = function () {
    var t = T();
    var areas = t.areas.filter(function (a) { return (a.useCases || []).length; });
    return '<h1>Real-world code use cases</h1><p class="muted">Where each part of the course shows up in real jobs, with code you would actually write. Some need a library (pip install …) or a network connection.</p>' +
      (areas.length ? areas.map(function (a) { return '<h2 class="phase-h"><a href="#area/' + a.id + '">' + esc(a.title) + '</a></h2>' + useCasesHtml(a); }).join('') : '<p class="alert warn">No use cases yet for this track.</p>');
  };

  views.projects = function (pid) {
    var t = T();
    if (!(t.projects || []).length) return '<h1>Projects</h1><p class="alert warn">No projects yet for this track.</p>';
    return '<h1>Projects by learning phase</h1><p class="muted">Finish at least one project in each phase. Tick each "done when" item honestly; a project is finished when all are ticked.</p>' +
      t.phases.map(function (ph) {
        var pp = L.phaseProgress(S, t, ph.id);
        return '<h2 class="phase-h">' + esc(ph.title) + ' <span class="muted small">' + esc(ph.weeks) + ' · ' + pp.projectsDone + ' of ' + pp.projects + ' done</span></h2>' +
          t.projects.filter(function (p) { return p.phase === ph.id; }).map(function (p) { return projectCard(p, pid === p.id); }).join('');
      }).join('');
  };
  function projectCard(p, open) {
    var pr = L.projectProgress(S, p), c = (S.projects[p.id] && S.projects[p.id].checks) || [];
    return '<details class="card project" id="' + p.id + '"' + (open ? ' open' : '') + '><summary><b>' + esc(p.title) + '</b> <span class="muted small">about ' + p.hours + ' h · ' + pr.done + '/' + pr.total + '</span>' + (pr.complete ? ' <span class="pill open">done</span>' : '') + '</summary>' +
      '<p>' + esc(p.brief) + '</p><div class="grid2"><div><h3>Steps</h3><ol class="small">' + p.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
      '<div><h3>Done when</h3><ul class="checks">' + p.done.map(function (d, i) { return '<li><label><input type="checkbox" data-action="pj" data-id="' + p.id + '" data-i="' + i + '"' + (c.indexOf(i) >= 0 ? ' checked' : '') + '> ' + esc(d) + '</label></li>'; }).join('') + '</ul></div></div>' +
      '<p class="small"><b>Stretch goals:</b> ' + p.stretch.map(esc).join(' · ') + '</p></details>';
  }

  views.capstones = function () {
    var t = T();
    if (!(t.capstones || []).length) return '<h1>Capstone projects</h1><p class="alert warn">No capstones yet for this track.</p>';
    var r = L.readiness(S, t);
    return '<h1>Final large-scale practice projects</h1>' +
      '<div class="card"><h2>Readiness check ' + (r.ok ? '<span class="pill open">ready</span>' : '<span class="pill">building up</span>') + '</h2><p class="small muted">This advises, it never locks you out. Starting a capstone early is fine; these show what will make it go smoothly.</p><ul class="rules">' +
      r.items.map(function (i) { return '<li class="' + (i.ok ? 'ok' : 'warn') + '">' + (i.ok ? '✓ ' : '○ ') + esc(i.label) + ': <b>' + i.have + '</b> of ' + i.need + '</li>'; }).join('') + '</ul></div>' +
      t.capstones.map(function (c) {
        var cp = L.capstoneProgress(S, c), ch = (S.capstones[c.id] && S.capstones[c.id].checks) || {};
        return '<details class="card project" id="' + c.id + '"><summary><b>' + esc(c.title) + '</b> <span class="muted small">' + esc(c.size) + ' · ' + cp.done + '/' + cp.total + ' tasks</span></summary>' +
          '<p>' + esc(c.brief) + '</p><p class="small"><b>Skills:</b> ' + c.skills.map(esc).join(', ') + '</p><p class="small"><b>Suggested structure:</b> <code>' + esc(c.architecture) + '</code></p>' +
          bar(cp.total ? cp.done / cp.total : 0) +
          c.milestones.map(function (m, mi) { return '<h3>' + esc(m.title) + '</h3><ul class="checks">' + m.tasks.map(function (tk, ti) { var k = mi + '-' + ti; return '<li><label><input type="checkbox" data-action="cap" data-id="' + c.id + '" data-k="' + k + '"' + (ch[k] ? ' checked' : '') + '> ' + esc(tk) + '</label></li>'; }).join('') + '</ul>'; }).join('') +
          '<h3>How it will be judged</h3><ul class="small">' + c.rubric.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>';
      }).join('');
  };

  /* Practice: spaced review */
  var PR = { shown: false };
  function cardHtml(id) {
    var p = R.parseId(id), t = T();
    if (!p) return '';
    if (p.kind === 'quiz') {
      var l = L.findLesson(t, p.lesson), q = l && l.quiz[p.q];
      if (!q) return '';
      return '<p class="muted small">Quiz · ' + esc(l.title) + '</p><p><b>' + esc(q.q) + '</b></p><div class="quiz">' + q.options.map(function (o, oi) { return '<button class="opt" data-action="pr-quiz" data-card="' + id + '" data-o="' + oi + '" data-a="' + q.answer + '">' + esc(o) + '</button>'; }).join('') + '</div><p class="small muted">' + esc(q.explain) + '</p>';
    }
    if (p.kind === 'example') {
      var e = (t.examples || []).filter(function (x) { return x.id === p.id; })[0];
      if (!e) return '';
      return '<p class="muted small">Predict the output · ' + esc(e.title) + '</p>' + code(e.code, t.fence) +
        (PR.shown ? '<pre class="output">' + esc(e.output) + '</pre>' + selfGrade(id) : '<button class="btn" data-action="pr-show">Show output</button>');
    }
    var tr = TRACKS[p.track], g = tr && (tr.glossary || []).filter(function (x) { return x.id === p.id; })[0];
    if (!g) return '';
    return '<p class="muted small">Glossary</p><p class="big"><b>' + esc(g.term) + '</b>: what does it mean?</p>' +
      (PR.shown ? '<p>' + esc(g.def) + '</p>' + selfGrade(id) : '<button class="btn" data-action="pr-show">Show answer</button>');
  }
  function selfGrade(id) { return '<div class="row actions"><button class="btn" data-action="pr-grade" data-card="' + id + '" data-ok="1">I got it right</button><button class="btn ghost" data-action="pr-grade" data-card="' + id + '" data-ok="0">I got it wrong</button></div>'; }
  views.practice = function () {
    var due = R.dueToday(S, now()), total = Object.keys(S.review || {}).length;
    var head = '<h1>Practice (spaced review)</h1><p class="muted">Cards come back after 1, 3, 7, 14 and 30 days. A wrong answer sends a card back to day 1. At most ' + R.MAX_PER_SITTING + ' at a time.</p>';
    if (!due.length) {
      var nd = R.nextDue(S, now());
      return head + '<div class="card"><p>Nothing due right now. ' + (total ? total + ' cards in your deck; next one due ' + esc(nd) + '.' : 'Answer a lesson quiz, or press "Add to Practice" on an example or glossary term, to start your deck.') + '</p></div>';
    }
    return head + '<div class="card"><p class="small muted">' + R.dueCount(S, now()) + ' due</p>' + cardHtml(due[0]) + '</div>';
  };

  /* Study log and weekly review */
  views.log = function () {
    var rows = (S.log || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    return '<h1>Study log</h1><p class="muted">Log every session. Your weekly review, streak and the capstone readiness check use it.</p>' +
      '<form class="card" data-form="log"><div class="fields"><label>Date <input type="date" name="date" required value="' + L.day(now()) + '"></label>' +
      '<label>Minutes <input type="number" name="minutes" min="1" max="1440" required value="' + (S.settings.minutesPerDay || 60) + '"></label>' +
      '<label>Topic <input name="topic" list="topics" placeholder="e.g. Data structures"></label>' +
      '<label>Confidence (1 to 5) <select name="confidence"><option value="">-</option>' + [1, 2, 3, 4, 5].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<datalist id="topics">' + T().areas.map(function (a) { return '<option value="' + esc(a.title) + '">'; }).join('') + '<option value="Project"><option value="Capstone"></datalist>' +
      '<label class="wide">What I studied, and what was hard <textarea name="notes" rows="2"></textarea></label><div class="actions"><button class="btn">Add session</button></div></form>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Minutes</th><th>Topic</th><th>Confidence</th><th>Notes</th><th></th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (r) { return '<tr><td>' + esc(r.date) + '</td><td>' + esc(r.minutes) + '</td><td>' + esc(r.topic) + '</td><td>' + esc(r.confidence || '') + '</td><td>' + esc(r.notes) + '</td><td><button class="btn danger small" data-action="log-del" data-id="' + esc(r.id) + '">Delete</button></td></tr>'; }).join('') : '<tr><td colspan="6" class="muted">No sessions yet.</td></tr>') +
      '</tbody></table></div>';
  };
  views.review = function () {
    var weeks = L.weeksWithData(S), cur = L.weekKey(L.day(now()));
    if (weeks.indexOf(cur) < 0) weeks.unshift(cur);
    return '<h1>Weekly review</h1><p class="muted">Each weekend: look at the numbers, then write one thing to change next week. Change one thing at a time.</p>' +
      weeks.map(function (w) {
        var s = L.weeklyStats(S, w), r = S.reviews[w] || {};
        var topics = Object.keys(s.topics).sort(function (a, b) { return s.topics[b] - s.topics[a]; }).map(function (k) { return esc(k) + ' (' + s.topics[k] + ' min)'; }).join(', ');
        return '<div class="card"><h2>' + esc(w) + (w === cur ? ' <span class="pill open">this week</span>' : '') + '</h2>' +
          '<div class="kpis"><div><b>' + (Math.round(s.minutes / 6) / 10) + ' h</b><span>studied</span></div><div><b>' + s.days + '</b><span>days</span></div><div><b>' + s.sessions + '</b><span>sessions</span></div><div><b>' + s.lessonsDone + '</b><span>lessons ticked</span></div><div><b>' + (s.confidence == null ? '-' : s.confidence.toFixed(1)) + '</b><span>avg confidence</span></div></div>' +
          (topics ? '<p class="small"><b>Time by topic:</b> ' + topics + '</p>' : '') +
          '<div class="fields review-form" data-week="' + w + '"><label>What went well <textarea data-rf="well" rows="2">' + esc(r.well) + '</textarea></label><label>What was hard <textarea data-rf="hard" rows="2">' + esc(r.hard) + '</textarea></label><label>One thing to change next week <textarea data-rf="change" rows="2">' + esc(r.change) + '</textarea></label></div></div>';
      }).join('');
  };

  /* Planner */
  views.planner = function () {
    var t = T(), plan = L.buildPlan(t, S.settings.minutesPerDay), pd = L.planDay(S.settings.startDate, now());
    return '<h1>Planner</h1><div class="card"><div class="fields">' +
      '<label>Start date <input type="date" data-set="startDate" value="' + esc(S.settings.startDate) + '"></label>' +
      '<label>Minutes a day <input type="number" min="15" max="600" data-set="minutesPerDay" value="' + esc(S.settings.minutesPerDay) + '"></label>' +
      '<label>Reminder time <input type="time" data-set="reminderTime" value="' + esc(S.settings.reminderTime) + '"></label></div>' +
      '<p class="small muted">Plan: ' + plan.length + ' study days' + (S.settings.startDate ? ', ending ' + esc(L.addDays(S.settings.startDate, plan.length - 1)) : '') + '. Project days depend on your minutes a day.</p>' +
      '<div class="row actions"><button class="btn" data-action="export-plan"' + (plan.length ? '' : ' disabled') + '>Download timetable.csv</button></div>' +
      '<p class="small">Daily desktop reminder: put <code>timetable.csv</code> next to <code>python/study_reminder.py</code> and run <code>python study_reminder.py --start ' + esc(S.settings.startDate || 'YYYY-MM-DD') + ' --at ' + esc(S.settings.reminderTime) + '</code>. The CSV uses the same columns as your earlier main.py reminder, so that works too.</p></div>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Day</th><th>Date</th><th>Phase</th><th>Topic</th><th>Focus</th></tr></thead><tbody>' +
      plan.map(function (p) { return '<tr' + (p.day === pd ? ' class="is-today"' : '') + '><td>' + p.day + '</td><td>' + (S.settings.startDate ? esc(L.addDays(S.settings.startDate, p.day - 1)) : '') + '</td><td>' + esc(phaseName(t, p.phase).replace(/^Phase \d+: /, '')) + '</td><td>' + esc(p.topic) + '</td><td><a href="' + p.link + '">' + esc(p.focus) + '</a></td></tr>'; }).join('') +
      '</tbody></table></div>';
  };

  var GQ = '';
  views.glossary = function () {
    var t = T(), q = GQ.toLowerCase();
    var list = (t.glossary || []).filter(function (g) { return !q || (g.term + ' ' + g.def).toLowerCase().indexOf(q) >= 0; });
    return '<h1>Glossary</h1><label>Search <input type="search" data-action="gq" value="' + esc(GQ) + '" placeholder="e.g. dict"></label>' +
      '<div class="grid2">' + list.map(function (g) { return '<div class="card"><h3>' + esc(g.term) + '</h3><p class="small">' + esc(g.def) + '</p><button class="btn ghost small" data-action="srs-add" data-card="g:' + t.id + ':' + g.id + '">Add to Practice</button></div>'; }).join('') + '</div>' +
      (list.length ? '' : '<p class="muted">No match.</p>');
  };

  views.settings = function () {
    return '<h1>Settings and data</h1>' +
      '<div class="card"><h2>Language track</h2><div class="row tracks">' + L.trackList(TRACKS).map(function (tr) { return '<button class="chip' + (tr.id === S.settings.track ? ' on' : '') + '" data-action="track" data-id="' + tr.id + '">' + esc(tr.icon + ' ' + tr.name) + (tr.status !== 'active' ? ' (planned)' : '') + '</button>'; }).join('') + '</div></div>' +
      '<div class="card"><h2>Your data</h2><p class="small">Everything is saved in this browser only. Export a backup now and then, and before moving to another computer.</p>' +
      '<div class="row actions" style="justify-content:flex-start"><button class="btn" data-action="export">Export JSON</button><label class="btn ghost file-btn">Import JSON<input type="file" accept="application/json,.json" data-action="import"></label><button class="btn danger" data-action="reset">Reset everything</button></div></div>';
  };

  views.recovery = function () {
    return '<h1>Your saved data could not be read</h1><div class="card"><ul>' + RECOVERY.errors.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>' +
      '<p>Nothing has been changed. Download the raw data to keep it, then start fresh.</p><div class="row actions" style="justify-content:flex-start"><button class="btn" data-action="raw">Download raw data</button><button class="btn danger" data-action="fresh">Start fresh</button></div></div>';
  };

  /* ---------- routing ---------- */
  function render() {
    CODE_ID = 0; CODES = {};
    var h = (location.hash || '#dashboard').slice(1).split('/');
    var name = RECOVERY ? 'recovery' : views[h[0]] ? h[0] : 'dashboard';
    $('#view').innerHTML = views[name](h[1]);
    $$('nav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + (name === 'area' || name === 'lesson' ? 'course' : name)); });
    var target = h[1] && document.getElementById(h[1]);
    if (target && name !== 'lesson') target.scrollIntoView();
  }
  function route() { PR.shown = false; render(); if (!(location.hash.split('/')[1])) window.scrollTo(0, 0); $('#mainnav').classList.remove('open'); }
  window.addEventListener('hashchange', route);

  /* ---------- events ---------- */
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-action]');
    if (!t) return;
    var a = t.dataset.action;
    if (a === 'menu') { var nav = $('#mainnav'); nav.classList.toggle('open'); t.setAttribute('aria-expanded', nav.classList.contains('open')); return; }
    if (a === 'copy') { var src = CODES[t.dataset.code]; if (navigator.clipboard) navigator.clipboard.writeText(src).then(function () { toast('Copied. Better still: type it yourself.'); }, function () { toast('Copy blocked by the browser.'); }); return; }
    if (a === 'track') { S.settings.track = t.dataset.id; EXF.area = ''; save(); render(); return; }
    if (a === 'quiz') {
      if (t.getAttribute('aria-disabled') === 'true') return;
      var lid = t.dataset.l, qi = +t.dataset.q, oi = +t.dataset.o, l = L.findLesson(T(), lid);
      var ch = QZ[lid] = QZ[lid] || [];
      ch[qi] = oi;
      R.answer(S, 'q:' + lid + ':' + qi, oi === l.quiz[qi].answer, now());
      if (ch.filter(function (x) { return x != null; }).length === l.quiz.length) L.recordQuiz(S, lid, L.scoreQuiz(l.quiz, ch), now());
      save(); render(); return;
    }
    if (a === 'retake') { delete QZ[t.dataset.l]; render(); return; }
    if (a === 'srs-add') { toast(R.add(S, t.dataset.card, now(), true) ? 'Added to Practice: it is due today.' : 'Already in your Practice deck.'); save(); return; }
    if (a === 'pr-show') { PR.shown = true; render(); return; }
    if (a === 'pr-quiz') {
      var ok = t.dataset.o === t.dataset.a;
      R.answer(S, t.dataset.card, ok, now()); save();
      toast(ok ? 'Right. Back in a few days.' : 'Not quite. It comes back tomorrow.');
      PR.shown = false; render(); return;
    }
    if (a === 'pr-grade') { R.answer(S, t.dataset.card, t.dataset.ok === '1', now()); save(); PR.shown = false; render(); return; }
    if (a === 'log-del') { S.log = S.log.filter(function (r) { return r.id !== t.dataset.id; }); save(); render(); return; }
    if (a === 'export-plan') { download('timetable.csv', L.planCsv(L.buildPlan(T(), S.settings.minutesPerDay), location.protocol.indexOf('http') === 0 ? location.origin + location.pathname : ''), 'text/csv'); return; }
    if (a === 'export') { download('study-companion-backup-' + L.day(now()) + '.json', JSON.stringify(S, null, 2)); return; }
    if (a === 'reset') { if (confirm('Delete all progress in this browser? A backup is downloaded first.')) { download('study-companion-before-reset-' + L.day(now()) + '.json', JSON.stringify(S, null, 2)); S = L.defaults(); save(); render(); } return; }
    if (a === 'raw') { download('study-companion-raw.txt', RECOVERY.raw, 'text/plain'); return; }
    if (a === 'fresh') { if (confirm('Start fresh? Download the raw data first if you want to keep it.')) { RECOVERY = null; S = L.defaults(); save(); render(); } return; }
  });
  document.addEventListener('change', function (ev) {
    var t = ev.target, a = t.dataset.action;
    if (a === 'lesson-done') { L.markLesson(S, t.dataset.l, t.checked, now()); save(); render(); return; }
    if (a === 'tried') { if (t.checked) S.examples[t.dataset.id] = { tried: L.day(now()) }; else delete S.examples[t.dataset.id]; save(); return; }
    if (a === 'pj') { L.toggleProjectCheck(S, t.dataset.id, +t.dataset.i, t.checked, now()); save(); var open = t.dataset.id; render(); var d = document.getElementById(open); if (d) d.open = true; return; }
    if (a === 'cap') { var c = S.capstones[t.dataset.id] = S.capstones[t.dataset.id] || { checks: {}, startedAt: L.day(now()) }; if (t.checked) c.checks[t.dataset.k] = true; else delete c.checks[t.dataset.k]; save(); var id = t.dataset.id; render(); var e = document.getElementById(id); if (e) e.open = true; return; }
    if (a === 'exf') { EXF[t.dataset.k] = t.value; if (location.hash.indexOf('#examples/') === 0) location.hash = '#examples'; else render(); return; }
    if (t.dataset.set) { var k = t.dataset.set; S.settings[k] = k === 'minutesPerDay' ? Math.max(15, Math.min(600, +t.value || 60)) : t.value; save(); render(); return; }
    if (t.dataset.rf != null) { var w = t.closest('.review-form').dataset.week; S.reviews[w] = S.reviews[w] || {}; S.reviews[w][t.dataset.rf] = t.value; save(); return; }
    if (a === 'import') {
      var f = t.files && t.files[0]; if (!f) return;
      f.text().then(function (txt) {
        var data; try { data = JSON.parse(txt); } catch (e) { toast('That file is not valid JSON. Nothing changed.'); return; }
        var v = L.validateState(data);
        if (!v.ok) { toast('Refused: ' + v.errors[0]); return; }
        download('study-companion-before-import-' + L.day(now()) + '.json', JSON.stringify(S, null, 2));
        S = L.migrate(data); save(); render(); toast('Imported. Your previous data was downloaded first.');
      });
    }
  });
  document.addEventListener('input', function (ev) {
    if (ev.target.dataset.action === 'gq') { GQ = ev.target.value; var pos = ev.target.selectionStart; render(); var i = $('[data-action=gq]'); i.focus(); i.setSelectionRange(pos, pos); }
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target; if (f.dataset.form !== 'log') return;
    ev.preventDefault();
    var d = new FormData(f);
    S.log.push({ id: 's' + Date.now().toString(36), date: d.get('date'), minutes: +d.get('minutes'), topic: String(d.get('topic') || '').trim(), notes: String(d.get('notes') || '').trim(), confidence: d.get('confidence') ? +d.get('confidence') : null });
    save(); render(); toast('Session logged.');
  });

  render();
})();
