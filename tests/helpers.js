'use strict';
const path = require('path');
const root = path.join(__dirname, '..');
/** The tracks as the browser sees them: python.js + python-examples.js + python-projects.js merged, plus javascript.js. */
function loadTracks() {
  const r = (f) => require(path.join(root, 'js', 'tracks', f));
  return {
    python: Object.assign({}, r('python.js'), r('python-examples.js'), r('python-projects.js')),
    javascript: r('javascript.js')
  };
}
module.exports = { root, loadTracks, Logic: require(path.join(root, 'js', 'logic.js')), SRS: require(path.join(root, 'js', 'srs.js')) };
