#!/usr/bin/env node
'use strict';
// Команда check: перевіряє структуру агента і проєкту. Нічого не змінює.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const rd = (p) => (fs.existsSync(path.join(root, p)) ? fs.readFileSync(path.join(root, p), 'utf8') : null);
const ex = (p) => fs.existsSync(path.join(root, p));
const results = [];
const add = (name, ok, details = '') => results.push({ name, ok: !!ok, details });

// 1-2. Manifest
const manifest = rd('.github/agents/build-engineer.agent.md');
add('Agent manifest exists', manifest);
add('Manifest: role, restrictions, completion criteria',
  manifest && /##\s*1\. Роль/.test(manifest) && /Заборонені дії/.test(manifest) && /Критерії успішного завершення/.test(manifest));

// 3-5. Skills
for (const s of ['project-scaffold', 'build-and-test', 'github-actions']) {
  const t = rd(`.github/skills/${s}/SKILL.md`) || '';
  const need = ['Коли застосовувати', 'Вхідні дані', 'Що створює', 'Перевірки', 'Типовий сценарій помилки'];
  const miss = need.filter((h) => !t.includes(h));
  add(`Skill ${s}: purpose/inputs/outputs/checks/error`, t && miss.length === 0, miss.join(','));
}

// 6-11. Commands
const cmds = ['git-init', 'create-project', 'create-build', 'create-actions', 'check', 'init'];
for (const c of cmds) {
  const t = rd(`.github/prompts/${c}.prompt.md`);
  add(`Command ${c}`, t && /description:/.test(t));
}

// 12. Order in init
const init = rd('.github/prompts/init.prompt.md') || '';
const pos = cmds.slice(0, 5).map((c) => init.indexOf(`[${c}](`));
const ordered = pos.every((p, i) => p > 0 && (i === 0 || p > pos[i - 1]));
add('init calls commands in correct order', ordered, pos.join(','));

// 13-15. Sources, test, scripts
add('Sources: src/main.js, src/hello.js', ex('src/main.js') && ex('src/hello.js'));
const test = rd('tests/hello.test.js') || '';
add('Test BasicAddition present', /test\(\s*'BasicAddition'/.test(test));
let pkg = {};
try { pkg = JSON.parse(rd('package.json')); } catch (e) { /* empty */ }
const sc = pkg.scripts || {};
add('package.json scripts build/test/check', sc.build && sc.test && sc.check);

// 16. CI scripts
add('CI scripts ci.sh / ci.bat', ex('scripts/ci.sh') && ex('scripts/ci.bat'));

// 17-18. .gitignore
const gi = (rd('.gitignore') || '').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
add('.gitignore: build/, node_modules/', gi.includes('build/') && gi.includes('node_modules/'));
const dups = gi.filter((l, i) => gi.indexOf(l) !== i);
add('.gitignore: no duplicate lines', dups.length === 0, dups.join(','));

// 19. Workflow
const wf = rd('.github/workflows/ci.yml') || '';
const missOs = ['ubuntu-latest', 'windows-latest', 'macos-latest'].filter((o) => !wf.includes(o));
const direct = /run:\s*(npm|node|npx)\b/.test(wf);
const wfOk = missOs.length === 0 && wf.includes('actions/checkout') && wf.includes('scripts/ci.sh') && wf.includes('ci.bat') && !direct;
add('Workflow: 3 OS, checkout, only ci.sh/ci.bat', wfOk, [...missOs, direct ? 'direct npm/node run' : ''].filter(Boolean).join(','));

// 20. Git tracking
let tracked = '';
try { tracked = execSync('git ls-files', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString(); } catch (e) { tracked = ''; }
const bad = tracked.split('\n').filter((f) => /^(build|node_modules)\//.test(f));
add('Git: build/ and node_modules/ not tracked', bad.length === 0, bad.slice(0, 3).join(','));

// 21. Secrets
const secretRe = /(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;
const leaks = tracked.split('\n').filter(Boolean).filter((f) => {
  const t = rd(f);
  return t && secretRe.test(t);
});
add('No secrets in tracked files', leaks.length === 0, leaks.join(','));

// Output
const w = Math.max(...results.map((r) => r.name.length));
console.log(`${'Перевірка'.padEnd(w)} | Статус | Деталі`);
console.log('-'.repeat(w + 25));
for (const r of results) console.log(`${r.name.padEnd(w)} | ${r.ok ? 'PASS' : 'FAIL'}   | ${r.details}`);
const failed = results.filter((r) => !r.ok).length;
if (failed) {
  console.log(`\nCHECK FAILED (${failed} of ${results.length})`);
  process.exit(1);
}
console.log(`\nCHECK PASSED (${results.length} checks)`);
