---
mode: agent
description: Налаштовує складання (npm scripts), тести Jest і CI-скрипти за skill build-and-test.
---

# Command: create-build

Ти — агент [build-engineer](../agents/build-engineer.agent.md).
Використай skill [build-and-test](../skills/build-and-test/SKILL.md).

## Передумови
- Існують `package.json` і `src/hello.js`.

## Дії
1. Додай npm scripts `build`, `test`, `check` (без дублювання).
2. `npm install --save-dev jest@^29.7.0`.
3. Створи `jest.config.js`, `tests/hello.test.js`, `scripts/build.js`, `scripts/ci.sh`, `scripts/ci.bat`, `.gitattributes`.

## Очікувані файли
див. розділ «Що створює» у skill.

## Перевірка
```bash
npm run build && ./build/hello
npm test
```

## Помилка
`[create-build] FAIL: <крок> <вивід>` — зупинка.
