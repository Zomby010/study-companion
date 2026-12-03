/* Spaced review: practice cards in 5 boxes (1, 3, 7, 14, 30 days). Pure functions, no DOM.
   Card ids: "q:<lessonId>:<questionIndex>" quiz question, "x:<exampleId>" predict-the-output, "g:<trackId>:<termId>" glossary term.
   Adapted from the Trading Companion's spaced review. Dates are local calendar days (YYYY-MM-DD). */
(function (root, factory) {
  'use strict';
  var S = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
  else root.SRS = S;
})(this, function () {
  'use strict';

  var GAPS = [1, 3, 7, 14, 30];
  var MAX_PER_SITTING = 10;

  function day(now) { var d = now || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(d, k) { var p = d.split('-'), t = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + k)); return t.toISOString().slice(0, 10); }
  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function deck(S) { if (!isObj(S.review)) S.review = {}; return S.review; }
  function clampBox(b) { b = Math.round(+b); return b >= 1 && b <= GAPS.length ? b : 1; }

  function parseId(id) {
    var m = /^q:([a-z0-9]+):(\d+)$/.exec(id);
    if (m) return { kind: 'quiz', lesson: m[1], q: +m[2] };
    m = /^x:([a-z0-9]+)$/.exec(id);
    if (m) return { kind: 'example', id: m[1] };
    m = /^g:([a-z]+):([a-z0-9-]+)$/.exec(id);
    return m ? { kind: 'glossary', track: m[1], id: m[2] } : null;
  }
  function add(S, id, now, dueToday) {
    var d = deck(S), t = day(now);
    if (d[id] || !parseId(id)) return false;
    d[id] = { box: 1, due: dueToday ? t : addDays(t, GAPS[0]), lastSeen: '', added: t };
    return true;
  }
  /** Right moves the card up one box; wrong sends it back to box 1. */
  function answer(S, id, correct, now) {
    if (!parseId(id)) return null;
    var d = deck(S), t = day(now), c = d[id];
    var box = c ? clampBox(c.box) : 1;
    box = correct ? Math.min(GAPS.length, box + 1) : 1;
    d[id] = { box: box, due: addDays(t, GAPS[box - 1]), lastSeen: t, added: c && c.added ? c.added : t };
    return d[id];
  }
  function dueToday(S, now, max) {
    var d = deck(S), t = day(now);
    return Object.keys(d).filter(function (id) { return parseId(id) && isObj(d[id]) && typeof d[id].due === 'string' && d[id].due <= t; })
      .sort(function (a, b) { var x = d[a].due, y = d[b].due; return x < y ? -1 : x > y ? 1 : (a < b ? -1 : a > b ? 1 : 0); })
      .slice(0, max == null ? MAX_PER_SITTING : max);
  }
  function dueCount(S, now) { return dueToday(S, now, Infinity).length; }
  function nextDue(S, now) {
    var d = deck(S), t = day(now), best = '';
    Object.keys(d).forEach(function (id) { var x = d[id] && d[id].due; if (typeof x === 'string' && x > t && (!best || x < best)) best = x; });
    return best;
  }

  return { GAPS: GAPS, MAX_PER_SITTING: MAX_PER_SITTING, day: day, addDays: addDays, parseId: parseId, add: add, answer: answer, dueToday: dueToday, dueCount: dueCount, nextDue: nextDue };
});
