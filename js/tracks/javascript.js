/* JavaScript track: PLANNED. The key study areas are listed so the app can show the roadmap now.
   To activate it, fill this file with the same shape as the Python track and set status: 'active':
     areas[].lessons[]  { id, title, body, example: { code, output }, task, quiz[] }   (ids like js01l1)
     areas[].useCases[] { title, where, why, code }
     examples[]         { id: 'jsx01', area, level, title, concept, code, output, explain, tryThis }  (at least 20)
     phases[], projects[], capstones[], glossary[], schedule[]
   tests/content.test.js checks every active track the same way, and tests/examples.test.js runs JS examples with node. */
(function (root, factory) {
  'use strict';
  var T = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else { root.TRACKS = root.TRACKS || {}; root.TRACKS.javascript = T; }
})(this, function () {
  'use strict';

  function area(id, title, phase, summary) { return { id: id, title: title, phase: phase, core: true, summary: summary, lessons: [], useCases: [] }; }

  var areas = [
    area('js01', 'Setup, the browser and Node.js', 'p1', 'Run JavaScript in the browser console and with Node.js; dev tools; how a web page loads scripts.'),
    area('js02', 'Basics: values, types and strings', 'p1', 'let and const, numbers, strings and template literals, booleans, null and undefined, == vs ===.'),
    area('js03', 'Control flow and loops', 'p1', 'if/else, switch, for, for...of, while, truthiness, the ternary operator.'),
    area('js04', 'Arrays and objects', 'p1', 'Array methods (map, filter, reduce, find), objects, destructuring, spread, JSON.'),
    area('js05', 'Functions and scope', 'p2', 'Function declarations and arrow functions, closures, default and rest parameters, this.'),
    area('js06', 'The DOM and events', 'p2', 'Select and change elements, handle clicks and forms, build UI from data.'),
    area('js07', 'Classes, modules and errors', 'p2', 'class syntax, ES modules (import/export), try/catch, custom errors.'),
    area('js08', 'Asynchronous JavaScript', 'p3', 'The event loop, callbacks, promises, async/await, fetch and APIs.'),
    area('js09', 'Testing and tooling', 'p3', 'npm, node --test or Jest, linting with ESLint, formatting, debugging in dev tools.'),
    area('js10', 'Storage and web APIs', 'p3', 'localStorage, IndexedDB, the File and Clipboard APIs, service workers and offline apps.'),
    area('js11', 'Frameworks: React basics', 'p4', 'Components, props, state, effects, and when a framework is worth it.'),
    area('js12', 'Node.js backends', 'p4', 'HTTP servers with Express or Fastify, REST APIs, databases, and deploying.')
  ];

  var phases = [
    { id: 'p1', title: 'Phase 1: Foundations', weeks: 'Weeks 1 to 3', areas: ['js01', 'js02', 'js03', 'js04'], goal: 'Write small programs in the console and in Node.' },
    { id: 'p2', title: 'Phase 2: The browser', weeks: 'Weeks 4 to 6', areas: ['js05', 'js06', 'js07'], goal: 'Build interactive pages with the DOM.' },
    { id: 'p3', title: 'Phase 3: Data and async', weeks: 'Weeks 7 to 10', areas: ['js08', 'js09', 'js10'], goal: 'Call APIs, test your code and store data in the browser.' },
    { id: 'p4', title: 'Phase 4: Full stack', weeks: 'Weeks 11 to 14', areas: ['js11', 'js12'], goal: 'Build a front end and a back end and connect them.' }
  ];

  return { id: 'javascript', name: 'JavaScript', icon: '🟨', status: 'planned', fence: 'javascript',
    schedule: [], areas: areas, examples: [], phases: phases, projects: [], capstones: [], glossary: [] };
});
