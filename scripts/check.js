// Astra Console static checks (no dependencies)
const fs = require('node:fs');
const path = require('node:path');

const required = [
  'index.html', 'README.md', 'LICENSE',
  'assets/style.css', 'assets/app.js', 'assets/data.js',
  'assets/config.js', 'assets/analytics.js',
];

let failed = 0;
function ok(msg) { console.log('  ✓ ' + msg); }
function bad(msg) { console.error('  ✗ ' + msg); failed++; }

console.log('Required files');
for (const f of required) {
  if (fs.existsSync(f)) ok(f); else bad('missing ' + f);
}

console.log('HTML structure');
const html = fs.readFileSync('index.html', 'utf8');
const markers = [
  ['benchBody', 'id="benchBody"'],
  ['compareGrid', 'id="compareGrid"'],
  ['charts', 'id="charts"'],
  ['liveBox', 'id="liveBox"'],
  ['langBtn', 'id="langBtn"'],
  ['csvBtn', 'id="csvBtn"'],
  ['config script', 'assets/config.js'],
  ['analytics script', 'assets/analytics.js'],
];
for (const [name, m] of markers) {
  if (html.includes(m)) ok(name); else bad(name + ' marker not found');
}

console.log('Data');
const data = fs.readFileSync('assets/data.js', 'utf8');
const m = data.match(/version:\s*"([^"]+)"/);
if (m) ok('version ' + m[1]); else bad('version missing');
if (/benchmarks:\s*\[/.test(data)) ok('benchmarks array'); else bad('benchmarks array missing');
if (/models:\s*\[/.test(data)) ok('models array'); else bad('models array missing');
if (/categoryEn/.test(data)) ok('i18n fields'); else bad('i18n fields missing');

console.log('Analytics safety');
const cfg = fs.readFileSync('assets/config.js', 'utf8');
if (/goatcounter:\s*""/.test(cfg)) ok('GoatCounter disabled by default'); else bad('expected empty goatcounter by default');
const ana = fs.readFileSync('assets/analytics.js', 'utf8');
if (ana.includes("if (!cfg.goatcounter) return;")) ok('no-op when unconfigured'); else bad('missing early return');

console.log('README links');
const readme = fs.readFileSync('README.md', 'utf8');
for (const link of ['assets/screenshot-overview.jpg', 'MIT']) {
  if (readme.includes(link)) ok(link); else bad('README missing ' + link);
}

if (failed) {
  console.error('\n' + failed + ' check(s) failed');
  process.exit(1);
}
console.log('\nAll checks passed');
