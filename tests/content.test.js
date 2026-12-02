'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { loadTracks } = require('./helpers');
const TRACKS = loadTracks();

for (const t of Object.values(TRACKS)) {
  test(`${t.id}: every track lists key study areas and phases that point at real areas`, () => {
    assert.ok(t.areas.length >= 10, 'at least 10 key study areas');
    const ids = new Set(t.areas.map((a) => a.id));
    assert.strictEqual(ids.size, t.areas.length, 'area ids are unique');
    for (const p of t.phases) for (const a of p.areas) assert.ok(ids.has(a), `${p.id} -> ${a}`);
    const inPhase = new Set(t.phases.flatMap((p) => p.areas));
    for (const a of t.areas) assert.ok(inPhase.has(a.id), `${a.id} belongs to a phase`);
  });
}

const active = Object.values(TRACKS).filter((t) => t.status === 'active');
test('at least one active track (Python)', () => assert.ok(active.some((t) => t.id === 'python')));

for (const t of active) {
  test(`${t.id}: lessons have a body, a worked example, a task and a valid quiz`, () => {
    const seen = new Set();
    for (const a of t.areas) {
      assert.ok(a.lessons.length >= 2, `${a.id} has at least 2 lessons`);
      for (const l of a.lessons) {
        assert.match(l.id, /^[a-z0-9]+$/); assert.ok(!seen.has(l.id), `duplicate ${l.id}`); seen.add(l.id);
        assert.ok(l.body && l.task && l.example && l.example.code && typeof l.example.output === 'string', l.id);
        assert.ok(l.quiz.length >= 2, `${l.id} quiz`);
        for (const q of l.quiz) {
          assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${l.id}: ${q.q}`);
          assert.ok(q.explain, `${l.id} explain`);
          for (const k of Object.keys(q.explainWrong || {})) assert.notStrictEqual(+k, q.answer, `${l.id}: explainWrong for the right answer`);
        }
      }
    }
  });
  test(`${t.id}: at least 20 study examples, unique ids, valid areas and levels`, () => {
    assert.ok(t.examples.length >= 20, `${t.examples.length} examples`);
    const ids = new Set(t.examples.map((e) => e.id));
    assert.strictEqual(ids.size, t.examples.length);
    const areas = new Set(t.areas.map((a) => a.id));
    for (const e of t.examples) {
      assert.ok(areas.has(e.area), `${e.id} area`);
      assert.ok([1, 2, 3].includes(e.level), `${e.id} level`);
      assert.ok(e.title && e.concept && e.code && typeof e.output === 'string' && e.explain && e.tryThis, e.id);
    }
    for (const lvl of [1, 2, 3]) assert.ok(t.examples.some((e) => e.level === lvl), `has level ${lvl}`);
  });
  test(`${t.id}: every study area has real-world use cases`, () => {
    for (const a of t.areas) {
      assert.ok(a.useCases.length >= 2, `${a.id} use cases`);
      for (const u of a.useCases) assert.ok(u.title && u.where && u.why && u.code, `${a.id}: ${u.title}`);
    }
  });
  test(`${t.id}: every phase has projects, and capstones have milestones and a rubric`, () => {
    for (const p of t.phases) assert.ok(t.projects.filter((x) => x.phase === p.id).length >= 2, `${p.id} projects`);
    const areas = new Set(t.areas.map((a) => a.id));
    for (const p of t.projects) {
      assert.ok(p.steps.length && p.done.length && p.stretch.length && p.hours > 0, p.id);
      for (const a of p.areas) assert.ok(areas.has(a), `${p.id} -> ${a}`);
    }
    assert.ok(t.capstones.length >= 3);
    for (const c of t.capstones) { assert.ok(c.milestones.length >= 4 && c.rubric.length, c.id); for (const m of c.milestones) assert.ok(m.tasks.length, `${c.id} ${m.title}`); }
  });
  test(`${t.id}: glossary ids are unique`, () => {
    const ids = t.glossary.map((g) => g.id);
    assert.strictEqual(new Set(ids).size, ids.length);
    for (const g of t.glossary) assert.match(g.id, /^[a-z0-9-]+$/);
  });
}
