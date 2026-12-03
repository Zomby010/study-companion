/* Study Companion rules as pure functions: state, progress, next step, capstone readiness, planner, weekly stats.
   No DOM, no network. Exported for Node tests (module.exports) and as window.Logic in the browser.
   Every function that needs "today" takes `now` so tests can fix the date. */
(function (root, factory) {
  'use strict';
  var L = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = L;
  else root.Logic = L;
})(this, function () {
  'use strict';

  var VERSION = 1;
  var PASS = 0.6; // a quiz is passed at 60% or more

  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function num(x, d) { var v = Number(x); return isFinite(v) ? v : d; }

  /* ---------- dates (local calendar days, YYYY-MM-DD) ---------- */
  function day(now) {
    var d = now || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseDay(s) { var p = String(s).split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function addDays(s, k) { var t = parseDay(s); t.setUTCDate(t.getUTCDate() + k); return t.toISOString().slice(0, 10); }
  function daysBetween(a, b) { return Math.round((parseDay(b) - parseDay(a)) / 86400000); }
  function isDay(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(parseDay(s)); }
  /** ISO week key such as "2026-W49" for a YYYY-MM-DD day. */
  function weekKey(s) {
    var d = parseDay(s), wd = (d.getUTCDay() + 6) % 7; // Monday = 0
    d.setUTCDate(d.getUTCDate() - wd + 3);            // Thursday of this week decides the year
    var y = d.getUTCFullYear(), jan4 = new Date(Date.UTC(y, 0, 4));
    var w = 1 + Math.round(((d - jan4) / 86400000 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7);
    return y + '-W' + String(w).padStart(2, '0');
  }

  /* ---------- state ---------- */
  function defaults() {
    return {
      v: VERSION,
      settings: { track: 'python', startDate: '', minutesPerDay: 60, reminderTime: '09:00', level: 'beginner' },
      lessons: {},    // lessonId -> { done, doneAt, best, tries }
      examples: {},   // exampleId -> { tried: 'YYYY-MM-DD' }
      projects: {},   // projectId -> { checks: [index...], startedAt, doneAt }
      capstones: {},  // capstoneId -> { checks: { 'milestone-task': true }, startedAt }
      log: [],        // { id, date, minutes, topic, notes, confidence }
      reviews: {},    // weekKey -> { well, hard, change }
      review: {}      // spaced review deck (srs.js)
    };
  }
  /** Check an imported or saved object. Returns { ok, errors }. */
  function validateState(d) {
    var e = [];
    if (!isObj(d)) return { ok: false, errors: ['The data is not an object.'] };
    if (typeof d.v !== 'number' || d.v < 1 || d.v > VERSION) e.push('Unknown data version: ' + d.v + '.');
    ['settings', 'lessons', 'examples', 'projects', 'capstones', 'reviews', 'review'].forEach(function (k) { if (k in d && !isObj(d[k])) e.push('"' + k + '" must be an object.'); });
    if ('log' in d && !Array.isArray(d.log)) e.push('"log" must be a list.');
    else (d.log || []).forEach(function (r, i) {
      if (!isObj(r) || !isDay(r.date) || !(num(r.minutes, -1) >= 0)) e.push('Study log entry ' + (i + 1) + ' needs a date (YYYY-MM-DD) and minutes of 0 or more.');
    });
    return { ok: e.length === 0, errors: e };
  }
  /** Fill in anything missing, keep everything that is there. */
  function migrate(d) {
    var S = defaults();
    Object.keys(d || {}).forEach(function (k) { S[k] = d[k]; });
    S.settings = Object.assign(defaults().settings, isObj(d && d.settings) ? d.settings : {});
    S.v = VERSION;
    return S;
  }

  /* ---------- tracks ---------- */
  function trackList(TRACKS) { return Object.keys(TRACKS || {}).map(function (k) { return TRACKS[k]; }); }
  function track(TRACKS, id) { return (TRACKS && TRACKS[id]) || (TRACKS && TRACKS.python) || null; }
  function allLessons(t) { var out = []; (t.areas || []).forEach(function (a) { a.lessons.forEach(function (l) { out.push(Object.assign({ area: a.id }, l)); }); }); return out; }
  function findLesson(t, id) { return allLessons(t).filter(function (l) { return l.id === id; })[0] || null; }
  function findArea(t, id) { return (t.areas || []).filter(function (a) { return a.id === id; })[0] || null; }

  /* ---------- lessons and quizzes ---------- */
  /** Score a quiz. answers: array of chosen option indexes. Returns { right, total, pct, passed }. */
  function scoreQuiz(quiz, answers) {
    var right = 0;
    quiz.forEach(function (q, i) { if (answers[i] === q.answer) right++; });
    var pct = quiz.length ? right / quiz.length : 0;
    return { right: right, total: quiz.length, pct: pct, passed: pct >= PASS };
  }
  function recordQuiz(S, lessonId, result, now) {
    var r = S.lessons[lessonId] || (S.lessons[lessonId] = {});
    r.tries = (r.tries || 0) + 1;
    r.best = Math.max(r.best || 0, result.pct);
    r.lastQuizAt = day(now);
    return r;
  }
  function markLesson(S, lessonId, done, now) {
    var r = S.lessons[lessonId] || (S.lessons[lessonId] = {});
    r.done = !!done; r.doneAt = done ? day(now) : '';
    return r;
  }
  /** Complete = marked done AND quiz passed. */
  function lessonComplete(S, lessonId) { var r = S.lessons[lessonId]; return !!(r && r.done && (r.best || 0) >= PASS); }
  function areaProgress(S, area) {
    var total = area.lessons.length, done = area.lessons.filter(function (l) { return lessonComplete(S, l.id); }).length;
    return { done: done, total: total, pct: total ? done / total : 0 };
  }

  /* ---------- projects ---------- */
  function projectProgress(S, p) {
    var c = (S.projects[p.id] && S.projects[p.id].checks) || [];
    var done = p.done.filter(function (_, i) { return c.indexOf(i) >= 0; }).length;
    return { done: done, total: p.done.length, complete: done === p.done.length };
  }
  function toggleProjectCheck(S, pid, i, on, now) {
    var r = S.projects[pid] || (S.projects[pid] = { checks: [] });
    if (!r.startedAt) r.startedAt = day(now);
    r.checks = (r.checks || []).filter(function (x) { return x !== i; });
    if (on) r.checks.push(i);
    r.checks.sort(function (a, b) { return a - b; });
    return r;
  }
  function capstoneProgress(S, c) {
    var checks = (S.capstones[c.id] && S.capstones[c.id].checks) || {}, total = 0, done = 0;
    c.milestones.forEach(function (m, mi) { m.tasks.forEach(function (_, ti) { total++; if (checks[mi + '-' + ti]) done++; }); });
    return { done: done, total: total, complete: total > 0 && done === total };
  }

  /* ---------- phases ---------- */
  function phaseProgress(S, t, phaseId) {
    var ph = (t.phases || []).filter(function (p) { return p.id === phaseId; })[0];
    if (!ph) return null;
    var lessons = 0, lessonsDone = 0;
    ph.areas.forEach(function (aid) { var a = findArea(t, aid); if (a) { var p = areaProgress(S, a); lessons += p.total; lessonsDone += p.done; } });
    var projs = (t.projects || []).filter(function (p) { return p.phase === phaseId; });
    var projDone = projs.filter(function (p) { return projectProgress(S, p).complete; }).length;
    return { lessons: lessons, lessonsDone: lessonsDone, projects: projs.length, projectsDone: projDone,
      complete: lessons > 0 && lessonsDone === lessons && projDone >= 1 };
  }
  /** The first phase that is not complete (or 'cap' when all are). */
  function currentPhase(S, t) {
    var ph = (t.phases || []).filter(function (p) { return !phaseProgress(S, t, p.id).complete; })[0];
    return ph ? ph.id : 'cap';
  }

  /* ---------- study log ---------- */
  function totalMinutes(S) { return (S.log || []).reduce(function (s, r) { return s + num(r.minutes, 0); }, 0); }
  function studyDays(S) { var set = {}; (S.log || []).forEach(function (r) { if (num(r.minutes, 0) > 0) set[r.date] = 1; }); return Object.keys(set).sort(); }
  /** Consecutive study days ending today (or yesterday, so the streak is not lost before you study today). */
  function streak(S, now) {
    var days = studyDays(S), set = {}, t = day(now), n = 0;
    days.forEach(function (d) { set[d] = 1; });
    var d = set[t] ? t : addDays(t, -1);
    while (set[d]) { n++; d = addDays(d, -1); }
    return n;
  }
  function weeklyStats(S, week) {
    var rows = (S.log || []).filter(function (r) { return isDay(r.date) && weekKey(r.date) === week; });
    var minutes = rows.reduce(function (s, r) { return s + num(r.minutes, 0); }, 0);
    var conf = rows.filter(function (r) { return num(r.confidence, 0) > 0; });
    var days = {}; rows.forEach(function (r) { days[r.date] = 1; });
    var topics = {}; rows.forEach(function (r) { var k = (r.topic || 'other').trim() || 'other'; topics[k] = (topics[k] || 0) + num(r.minutes, 0); });
    var lessonsDone = Object.keys(S.lessons || {}).filter(function (id) { var l = S.lessons[id]; return l.done && isDay(l.doneAt) && weekKey(l.doneAt) === week; }).length;
    return { week: week, sessions: rows.length, minutes: minutes, days: Object.keys(days).length,
      confidence: conf.length ? conf.reduce(function (s, r) { return s + num(r.confidence, 0); }, 0) / conf.length : null,
      topics: topics, lessonsDone: lessonsDone };
  }
  function weeksWithData(S) {
    var set = {};
    (S.log || []).forEach(function (r) { if (isDay(r.date)) set[weekKey(r.date)] = 1; });
    Object.keys(S.reviews || {}).forEach(function (w) { set[w] = 1; });
    return Object.keys(set).sort().reverse();
  }
  function reviewsWritten(S) { return Object.keys(S.reviews || {}).filter(function (w) { var r = S.reviews[w]; return r && String(r.change || '').trim(); }).length; }

  /* ---------- capstone readiness gate (soft: it advises, it never blocks) ---------- */
  var GATE = { examples: 20, hours: 40, reviews: 4 };
  function readiness(S, t) {
    var core = allLessons(t).filter(function (l) { var a = findArea(t, l.area); return a && a.core; });
    var coreDone = core.filter(function (l) { return lessonComplete(S, l.id); }).length;
    var tried = Object.keys(S.examples || {}).filter(function (id) { return S.examples[id] && S.examples[id].tried; }).length;
    var phases = (t.phases || []).map(function (p) { var pp = phaseProgress(S, t, p.id); return pp.projectsDone >= 1; });
    var phaseOk = phases.filter(Boolean).length;
    var hours = totalMinutes(S) / 60;
    var items = [
      { id: 'core', label: 'Core lessons complete (marked and quiz passed)', have: coreDone, need: core.length },
      { id: 'examples', label: 'Study examples tried', have: tried, need: Math.min(GATE.examples, (t.examples || []).length) },
      { id: 'phases', label: 'Phases with at least one finished project', have: phaseOk, need: phases.length },
      { id: 'hours', label: 'Hours of study logged', have: Math.floor(hours * 10) / 10, need: GATE.hours },
      { id: 'reviews', label: 'Weekly reviews with "one thing to change"', have: reviewsWritten(S), need: GATE.reviews }
    ];
    items.forEach(function (i) { i.ok = i.have >= i.need; });
    return { items: items, ok: items.every(function (i) { return i.ok; }) };
  }

  /* ---------- planner ---------- */
  /** A day-by-day plan: one lesson a day, an examples day per area, project days per phase, then a capstone. */
  function buildPlan(t, minutesPerDay) {
    var mpd = Math.max(15, num(minutesPerDay, 60)), out = [];
    function push(o) { out.push(Object.assign({ day: out.length + 1 }, o)); }
    (t.phases || []).forEach(function (ph) {
      ph.areas.forEach(function (aid) {
        var a = findArea(t, aid); if (!a) return;
        a.lessons.forEach(function (l) { push({ phase: ph.id, week: ph.title, topic: a.title, focus: 'Lesson: ' + l.title + '. Run the worked example, pass the quiz, do the task.', project: '', link: '#lesson/' + l.id }); });
        var ex = (t.examples || []).filter(function (e) { return e.area === aid; });
        if (ex.length) push({ phase: ph.id, week: ph.title, topic: a.title, focus: 'Practice: type and run ' + ex.length + ' example' + (ex.length === 1 ? '' : 's') + ' (' + ex.map(function (e) { return e.title; }).join(', ') + '). Read the real-world use cases.', project: '', link: '#examples/' + aid });
      });
      (t.projects || []).filter(function (p) { return p.phase === ph.id; }).forEach(function (p) {
        var days = Math.max(1, Math.ceil(p.hours * 60 / mpd));
        for (var i = 1; i <= days; i++) push({ phase: ph.id, week: ph.title, topic: 'Project', focus: p.title + ' (day ' + i + ' of ' + days + '): ' + p.brief, project: p.title, link: '#projects/' + p.id });
      });
      push({ phase: ph.id, week: ph.title, topic: 'Review', focus: 'Phase review: clear your Practice cards, write a weekly review and redo any quiz under 100%.', project: '', link: '#practice' });
    });
    if ((t.capstones || []).length) push({ phase: 'cap', week: 'Capstone', topic: 'Capstone', focus: 'Check your readiness and choose a capstone. Plan milestone 1.', project: '', link: '#capstones' });
    return out;
  }
  /** 1-based plan day for `now`, or 0 before the start, or > plan length after the end. */
  function planDay(startDate, now) { return isDay(startDate) ? daysBetween(startDate, day(now)) + 1 : 0; }
  function csvCell(s) { s = String(s == null ? '' : s); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  /** CSV with the columns used by python/study_reminder.py (and the earlier main.py reminder): Day, Week, Topic, Focus, Project, Resource Name, Resource URL. */
  function planCsv(plan, baseUrl) {
    var rows = [['Day', 'Week', 'Topic', 'Focus', 'Project', 'Resource Name', 'Resource URL']];
    plan.forEach(function (p) { rows.push([p.day, p.week, p.topic, p.focus, p.project, 'Study Companion', (baseUrl || 'http://localhost:3001/') + p.link]); });
    return rows.map(function (r) { return r.map(csvCell).join(','); }).join('\n') + '\n';
  }

  /* ---------- next step ---------- */
  function nextStep(S, t, now, dueCount) {
    if (t.status !== 'active') return { text: 'The ' + t.name + ' track is planned. Its key study areas are listed; lessons and examples come next.', href: '#course', why: 'Keep going with an active track meanwhile.' };
    if (dueCount > 0) return { text: 'Review ' + dueCount + ' practice card' + (dueCount === 1 ? '' : 's') + ' that are due.', href: '#practice', why: 'Reviewing on time is what moves knowledge into long-term memory.' };
    var lessons = allLessons(t);
    var started = lessons.filter(function (l) { var r = S.lessons[l.id]; return r && (r.done || r.tries) && !lessonComplete(S, l.id); })[0];
    if (started) return { text: 'Finish "' + started.title + '": ' + (S.lessons[started.id].done ? 'pass its quiz (60% or more).' : 'mark it done.'), href: '#lesson/' + started.id, why: 'Close open loops before starting something new.' };
    var ph = currentPhase(S, t), phase = (t.phases || []).filter(function (p) { return p.id === ph; })[0];
    if (phase) {
      var nextL = lessons.filter(function (l) { return phase.areas.indexOf(l.area) >= 0 && !lessonComplete(S, l.id); })[0];
      if (nextL) return { text: 'Next lesson: "' + nextL.title + '".', href: '#lesson/' + nextL.id, why: 'You are in ' + phase.title + '.' };
      var ex = (t.examples || []).filter(function (e) { return phase.areas.indexOf(e.area) >= 0 && !(S.examples[e.id] && S.examples[e.id].tried); })[0];
      if (ex) return { text: 'Try example "' + ex.title + '": predict the output, then run it.', href: '#examples/' + ex.area, why: 'Examples turn reading into doing.' };
      var pj = (t.projects || []).filter(function (p) { return p.phase === ph && !projectProgress(S, p).complete; })[0];
      if (pj) return { text: 'Build the project "' + pj.title + '".', href: '#projects/' + pj.id, why: 'Finish one project to complete ' + phase.title + '.' };
    }
    if (!readiness(S, t).ok) return { text: 'Check what is left before a capstone.', href: '#capstones', why: 'The readiness list shows what to strengthen.' };
    return { text: 'Work on your capstone.', href: '#capstones', why: 'You are ready for large-scale practice.' };
  }

  return { VERSION: VERSION, PASS: PASS, GATE: GATE, day: day, addDays: addDays, daysBetween: daysBetween, isDay: isDay, weekKey: weekKey,
    defaults: defaults, validateState: validateState, migrate: migrate,
    trackList: trackList, track: track, allLessons: allLessons, findLesson: findLesson, findArea: findArea,
    scoreQuiz: scoreQuiz, recordQuiz: recordQuiz, markLesson: markLesson, lessonComplete: lessonComplete, areaProgress: areaProgress,
    projectProgress: projectProgress, toggleProjectCheck: toggleProjectCheck, capstoneProgress: capstoneProgress,
    phaseProgress: phaseProgress, currentPhase: currentPhase,
    totalMinutes: totalMinutes, streak: streak, weeklyStats: weeklyStats, weeksWithData: weeksWithData, reviewsWritten: reviewsWritten,
    readiness: readiness, buildPlan: buildPlan, planDay: planDay, planCsv: planCsv, nextStep: nextStep };
});
