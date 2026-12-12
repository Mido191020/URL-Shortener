const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('URLcontroller blocks dangerous protocols and avoids Host header injection', () => {
  const src = fs.readFileSync(
    path.join(__dirname, '..', 'Controllers', 'URLcontroller.js'),
    'utf8'
  );
  assert.match(src, /parsed\.protocol !== 'http:' && parsed\.protocol !== 'https:'/);
  assert.doesNotMatch(src, /req\.get\('host'\)/);
});

test('result.pug resolves relative shortUrl to window.location.origin for clipboard copy', () => {
  const pug = fs.readFileSync(
    path.join(__dirname, '..', 'views', 'result.pug'),
    'utf8'
  );
  assert.match(pug, /window\.location\.origin \+ input\.value/);
});
