// Offline smoke checks: data initialization, release metadata and key markup.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = f => fs.readFileSync(f, 'utf8');
const pkg = JSON.parse(read('package.json'));
const project = JSON.parse(read('govegan-kodeWeave.json'));
assert.equal(project.version, pkg.version);
assert.ok(read('sw.js').includes(`v${pkg.version}-release`));
for (const file of ['index.html', 'test.html']) {
  const html = read(file);
  assert.ok(html.includes(`name="app-version" content="${pkg.version}"`));
  assert.ok(html.includes('https://michaelsboost.com/isitvegan/'));
  assert.ok(html.includes('gv-check-visual'));
  assert.ok(html.includes('PDTA_pig_wounds_thai_slaughterhouse'));
  assert.ok(!html.includes('navigate(\'ingredients\')'));
}
// Normalize hosted image paths used by the standalone kodeWeave preview.
const normalizeImages = code => code.replaceAll('https://michaelsboost.com/govegan/imgs/', 'imgs/');
assert.ok(normalizeImages(project.javascript).includes(normalizeImages(read('src/script.js'))), 'kodeWeave source differs beyond hosted image paths');
function load(file) {
  let factory;
  const context = {window: {}, document: {addEventListener(event, callback) { if (event === "alpine:init") callback(); }}, Alpine: {data(name, callback) { factory = callback; }}, console, URL, TextEncoder, btoa};
  vm.runInNewContext(read(file), context, {filename:file, timeout:20000});
  return {data: context.window.GoVeganData, app: factory()};
}
const source = load('src/script.js');
const dist = load('dist/script.js');
assert.ok(source.data.animals.length > 0 && source.data.recipes.length > 0);
assert.equal(JSON.stringify(source.data), JSON.stringify(dist.data));
console.log('PASS: metadata, scanner and photograph references, source/export sync, source/distribution data parity');

for (const {app, data} of [source, dist]) {
  assert.equal(app.meatEntries.length, 63);
  app.meatType = 'processed';
  assert.ok(app.filteredMeatEntries.length > 0 && app.filteredMeatEntries.every(item => item.type === 'processed'));
  app.selectHomeVideo(-1);
  assert.equal(app.homeVideoIndex, app.homeVideos.length - 1);
  app.shiftHomeVideo(1);
  assert.equal(app.homeVideoIndex, 0);
  app.counterStartedAt = Date.now() - 1000;
  app.updateHomeCounter();
  assert.ok(app.animalsKilledSinceOpen >= Math.floor(app.impactPer('second')));
  Object.assign(app, data);
  app.globalSearchQuery = 'pig';
  app.performUnifiedSearch();
  assert.ok(app.globalSearchResults.length > 0);
  assert.ok(app.globalSearchResults.every(item => item._type !== 'ingredient'));
}
console.log('PASS: meat catalog filtering, film wraparound, counter calculation and global search');
