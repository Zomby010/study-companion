'use strict';
/* Runs every Python example, every lesson's worked example, and compiles every real-world snippet. Needs python3 on PATH. */
const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const { loadTracks } = require('./helpers');
const py = loadTracks().python;

let PY = null;
for (const cmd of ['python3', 'python']) { try { execFileSync(cmd, ['--version'], { stdio: 'ignore' }); PY = cmd; break; } catch (e) { /* try next */ } }
const opts = { skip: PY ? false : 'python3 not found' };
function run(code) { return execFileSync(PY, ['-I', '-c', code], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 20000 }); }

for (const e of py.examples) {
  test(`example ${e.id} "${e.title}" prints its expected output`, opts, () => assert.strictEqual(run(e.code).replace(/\n$/, ''), e.output));
}
for (const a of py.areas) for (const l of a.lessons) {
  test(`lesson ${l.id} worked example prints its expected output`, opts, () => assert.strictEqual(run(l.example.code).replace(/\n$/, ''), l.example.output));
}
test('every real-world use case is valid Python syntax', opts, () => {
  for (const a of py.areas) for (const u of a.useCases) {
    const src = 'import ast, sys\nast.parse(sys.stdin.read())';
    execFileSync(PY, ['-I', '-c', src], { input: u.code, encoding: 'utf8' });
  }
});
