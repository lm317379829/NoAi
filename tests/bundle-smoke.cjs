'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const patch = fs.readFileSync('cordis.patch.yml', 'utf8');

// The loader imports each inserted row's `name` as a package specifier, so it
// must be the full scoped package name (the same string as package.json name).
const rowNames = [...patch.matchAll(/^\s*name:\s*['"]?([^'"\s#]+)['"]?\s*$/gm)]
  .map((match) => match[1]);

assert.ok(rowNames.length > 0, 'cordis.patch.yml must declare at least one insert row');
for (const name of rowNames) {
  assert.equal(name, pkg.name,
    `cordis.patch.yml row name must equal package.json name (${pkg.name}), got ${name}`);
}

console.log('bundle smoke passed: cordis patch row import name matches package name');
