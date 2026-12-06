---
name: build-and-test
description: Налаштування складання на npm scripts, лаунчерів hello / hello.cmd, юніт-тесту Jest BasicAddition і CI-скриптів ci.sh / ci.bat.
---

# Skill: build-and-test

## Коли застосовувати
- Після `project-scaffold`, коли існують `package.json` і `src/hello.js`.
- Викликається командою `create-build` (крок 3 оркестратора `init`).

## Вхідні дані
| Параметр | Значення |
|---|---|
| `package.json` | створений на попередньому кроці |
| `src/hello.js` | експортує `add`, `greet` |
| `TEST_NAME` | `BasicAddition` |

## Що створює
- npm scripts у `package.json`: `build` (`node scripts/build.js`), `test` (`jest`), `check` (`node scripts/check.js`);
- `devDependencies.jest ^29.7.0`, `package-lock.json` (через `npm install`);
- `jest.config.js` (testEnvironment node, roots tests/);
- `tests/hello.test.js` — `describe('HelloTest')` з тестами `BasicAddition` і `Greeting`;
- `scripts/build.js` — копіює `src/` у `build/app/`, створює `build/hello` (chmod 755) і `build/hello.cmd`;
- `scripts/ci.sh` (Linux/macOS) і `scripts/ci.bat` (Windows): install → build → run → test → check;
- `.gitattributes` — LF для `*.sh`, CRLF для `*.bat/*.cmd`.

## Ідемпотентність
- npm scripts додаються лише якщо відсутні; наявні не дублюються.
- `build/` повністю відтворюється при кожному `npm run build`.

## Перевірки
```bash
npm ci
npm run build && ./build/hello      # Hello, World!
npm test                            # HelloTest › BasicAddition ✓
git check-ignore -q build/          # build/ ігнорується
```

## Приклад
Вхід: проєкт після `create-project`.
Результат: `Tests: 2 passed, 2 total`, `build/hello` виводить `Hello, World!`.

## Типовий сценарій помилки
- Тест падає (`expect(add(2,3)).toBe(5)` не виконується) → зупинитись,
  показати вивід Jest, не змінювати тест, щоб «пройти» його.
- Коментарі не-ASCII у `.bat` ламаються в cmd.exe → коментарі в `.bat` лише англійською.
