'use strict';
// Writes COVERAGE.md: which stations have a correction diagram, and which IDs still need one.
// Run: node coverage.cjs   (add --check to fail if COVERAGE.md is stale)
const fs = require('node:fs');
const { QUESTIONS, AREAS, CORRECTIONS } = require('./questions.js');
const name = (id) => AREAS.find((a) => a.id === id).name;
const covered = (q) => q.type !== 'text' || Boolean(CORRECTIONS[q.id]);
const text = QUESTIONS.filter((q) => q.type === 'text');
const done = text.filter(covered);
let out = `# Correction-diagram coverage\n\n`;
out += `- Visual and new-format stations (${QUESTIONS.length - text.length}): all have a built-in correction (marker, region or order view).\n`;
out += `- Text stations: **${done.length} of ${text.length}** have a correction diagram. ${text.length - done.length} are uncovered.\n`;
out += `- Complete pools (every playable station has a correction): `;
const complete = [];
for (const { id } of AREAS) for (let l = 1; l <= 4; l++) {
  const pool = QUESTIONS.filter((q) => q.area === id && q.level === l);
  if (pool.every(covered)) complete.push(`${name(id)} LV.${l}`);
}
out += `${complete.join(', ') || 'none'}.\n`;
const thorax2 = QUESTIONS.filter((q) => q.area === 'thorax' && q.level === 2);
out += `- Thorax LV.2: **${thorax2.filter(covered).length} of ${thorax2.length}** stations covered (${thorax2.filter((q) => q.type === 'text' && covered(q)).length} text diagrams and ${thorax2.filter((q) => q.type !== 'text').length} built-in visual corrections).\n\n`;
out += `Not drawn yet means “no accurate shared diagram has been authored”, not “uncertain anatomy”. Add an entry to \`CORRECTIONS\` in questions.js to cover an ID.\n\n## Uncovered text question IDs by pool\n\n`;
for (const { id } of AREAS) for (let l = 1; l <= 4; l++) {
  const missing = text.filter((q) => q.area === id && q.level === l && !covered(q)).map((q) => q.id);
  if (missing.length) out += `- **${name(id)} LV.${l}** (${missing.length}): ${missing.join(', ')}\n`;
}
if (process.argv.includes('--check')) {
  if (!fs.existsSync('COVERAGE.md') || fs.readFileSync('COVERAGE.md', 'utf8') !== out) { console.error('COVERAGE.md is stale. Run node coverage.cjs.'); process.exit(1); }
  console.log('COVERAGE.md is current.');
} else { fs.writeFileSync('COVERAGE.md', out); console.log(out.split('\n').slice(0, 5).join('\n')); }
