'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { loadTracks, Logic: L, SRS: R } = require('./helpers');
const t = loadTracks().python;
const D = (s) => new Date(s + 'T10:00:00');

test('week keys follow ISO weeks', () => {
  assert.strictEqual(L.weekKey('2026-12-02'), '2026-W49');
  assert.strictEqual(L.weekKey('2027-01-01'), '2026-W53');
  assert.strictEqual(L.weekKey('2027-01-04'), '2027-W01');
});

test('a lesson is complete only when ticked and its quiz is passed', () => {
  const S = L.defaults(), l = t.areas[0].lessons[0];
  L.markLesson(S, l.id, true, D('2026-12-02'));
  assert.strictEqual(L.lessonComplete(S, l.id), false);
  const wrong = L.scoreQuiz(l.quiz, l.quiz.map((q) => (q.answer + 1) % q.options.length));
  assert.strictEqual(wrong.passed, false);
  L.recordQuiz(S, l.id, wrong, D('2026-12-02'));
  assert.strictEqual(L.lessonComplete(S, l.id), false);
  L.recordQuiz(S, l.id, L.scoreQuiz(l.quiz, l.quiz.map((q) => q.answer)), D('2026-12-02'));
  assert.strictEqual(L.lessonComplete(S, l.id), true);
  assert.strictEqual(S.lessons[l.id].tries, 2);
});

test('projects finish when every "done when" item is ticked', () => {
  const S = L.defaults(), p = t.projects[0];
  p.done.forEach((_, i) => L.toggleProjectCheck(S, p.id, i, true, D('2026-12-02')));
  assert.ok(L.projectProgress(S, p).complete);
  L.toggleProjectCheck(S, p.id, 0, false);
  assert.ok(!L.projectProgress(S, p).complete);
});

test('next step starts with the first lesson, then due practice cards come first', () => {
  const S = L.defaults();
  const n = L.nextStep(S, t, D('2026-12-02'), 0);
  assert.strictEqual(n.href, '#lesson/' + t.areas[0].lessons[0].id);
  assert.strictEqual(L.nextStep(S, t, D('2026-12-02'), 3).href, '#practice');
  assert.strictEqual(L.currentPhase(S, t), 'p1');
});

test('finishing phase 1 lessons and one project moves you to phase 2', () => {
  const S = L.defaults(), ph = t.phases[0];
  for (const a of t.areas.filter((x) => ph.areas.includes(x.id))) for (const l of a.lessons) {
    L.markLesson(S, l.id, true); L.recordQuiz(S, l.id, { pct: 1 });
  }
  assert.strictEqual(L.currentPhase(S, t), 'p1');
  const p = t.projects.find((x) => x.phase === 'p1');
  p.done.forEach((_, i) => L.toggleProjectCheck(S, p.id, i, true));
  assert.strictEqual(L.currentPhase(S, t), 'p2');
});

test('readiness lists five criteria and is not ready on a fresh start', () => {
  const r = L.readiness(L.defaults(), t);
  assert.strictEqual(r.items.length, 5);
  assert.strictEqual(r.ok, false);
});

test('streak and weekly stats from the study log', () => {
  const S = L.defaults();
  S.log = [
    { date: '2026-11-30', minutes: 60, topic: 'Basics', confidence: 3 },
    { date: '2026-12-01', minutes: 45, topic: 'Basics', confidence: 4 },
    { date: '2026-12-02', minutes: 30, topic: 'Loops' }
  ];
  assert.strictEqual(L.streak(S, D('2026-12-02')), 3);
  assert.strictEqual(L.streak(S, D('2026-12-03')), 3, 'not lost before you study today');
  assert.strictEqual(L.streak(S, D('2026-12-04')), 0);
  const w = L.weeklyStats(S, '2026-W49');
  assert.strictEqual(w.minutes, 135); assert.strictEqual(w.days, 3); assert.strictEqual(w.confidence, 3.5);
  assert.deepStrictEqual(w.topics, { Basics: 105, Loops: 30 });
});

test('plan covers every lesson and project, and the CSV has the reminder columns', () => {
  const plan = L.buildPlan(t, 60);
  const lessons = L.allLessons(t).length;
  assert.strictEqual(plan.filter((p) => p.focus.startsWith('Lesson:')).length, lessons);
  for (const p of t.projects) assert.ok(plan.some((x) => x.project === p.title), p.id);
  assert.ok(L.buildPlan(t, 120).length < plan.length, 'more minutes a day, fewer project days');
  const csv = L.planCsv(plan).split('\n');
  assert.strictEqual(csv[0], 'Day,Week,Topic,Focus,Project,Resource Name,Resource URL');
  assert.strictEqual(L.planDay('2026-12-01', D('2026-12-02')), 2);
  assert.strictEqual(L.planDay('', D('2026-12-02')), 0);
});

test('validation refuses broken imports and migrate keeps data', () => {
  assert.strictEqual(L.validateState(null).ok, false);
  assert.strictEqual(L.validateState({ v: 99 }).ok, false);
  assert.strictEqual(L.validateState({ v: 1, log: [{ date: 'x', minutes: 5 }] }).ok, false);
  const S = L.migrate({ v: 1, lessons: { py01l1: { done: true } }, settings: { track: 'javascript' } });
  assert.strictEqual(S.settings.track, 'javascript'); assert.strictEqual(S.settings.minutesPerDay, 60); assert.ok(S.lessons.py01l1.done);
});

test('spaced review boxes: right moves up, wrong goes back to box 1', () => {
  const S = L.defaults();
  assert.ok(R.add(S, 'x:pyx01', D('2026-12-02'), true));
  assert.deepStrictEqual(R.dueToday(S, D('2026-12-02')), ['x:pyx01']);
  assert.strictEqual(R.answer(S, 'x:pyx01', true, D('2026-12-02')).due, '2026-12-05');
  assert.strictEqual(R.answer(S, 'x:pyx01', false, D('2026-12-05')).due, '2026-12-06');
  assert.strictEqual(R.parseId('g:python:dict').kind, 'glossary');
  assert.strictEqual(R.parseId('nope'), null);
});
