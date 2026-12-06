#!/usr/bin/env node
'use strict';
// Складання: копіює src/ у build/app/ і створює лаунчери build/hello (Linux/macOS)
// та build/hello.cmd (Windows). Повторний запуск лише перезаписує вміст build/.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const build = path.join(root, 'build');
const app = path.join(build, 'app');

fs.mkdirSync(app, { recursive: true });
for (const f of fs.readdirSync(path.join(root, 'src'))) {
  if (f.endsWith('.js')) fs.copyFileSync(path.join(root, 'src', f), path.join(app, f));
}

const sh = '#!/usr/bin/env sh\nexec node "$(dirname "$0")/app/main.js" "$@"\n';
fs.writeFileSync(path.join(build, 'hello'), sh);
fs.chmodSync(path.join(build, 'hello'), 0o755);

const cmd = '@echo off\r\nnode "%~dp0app\\main.js" %*\r\n';
fs.writeFileSync(path.join(build, 'hello.cmd'), cmd);

console.log('[build] OK: build/hello, build/hello.cmd, build/app/*.js');
