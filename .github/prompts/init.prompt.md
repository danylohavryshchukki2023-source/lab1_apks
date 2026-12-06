---
mode: agent
description: Оркестратор. Послідовно запускає git-init, create-project, create-build, create-actions, check.
---

# Command: init (orchestrator)

Ти — агент [build-engineer](../agents/build-engineer.agent.md). Виконай повний сценарій.

## Передумови (перевір перед стартом)
1. `git --version` — встановлено.
2. `node --version` ≥ 18, `npm --version` — встановлено.
3. Поточний каталог — корінь репозиторію (або порожній каталог для нового).
Якщо щось відсутнє — виведи `[init] PRECONDITION FAILED: <що саме>` і зупинись.

## Послідовність
| Крок | Command | Вхід від попереднього кроку | Умова переходу далі |
|---|---|---|---|
| 1 | [git-init](git-init.prompt.md) | — | репозиторій існує, `.gitignore` валідний |
| 2 | [create-project](create-project.prompt.md) | шлях до репозиторію | `node src/main.js` → `Hello, World!` |
| 3 | [create-build](create-build.prompt.md) | `package.json`, `src/hello.js` | `npm run build` і `npm test` — код 0 |
| 4 | [create-actions](create-actions.prompt.md) | `scripts/ci.sh`, `scripts/ci.bat` | `ci.yml` створено, три ОС |
| 5 | [check](check.prompt.md) | увесь проєкт | `CHECK PASSED` |

## Правила
- Виконуй кроки **строго по порядку**. Якщо крок завершився помилкою — **не виконуй наступні**,
  виведи `[init] STOPPED at step N (<command>): <причина>`.
- Повторний запуск `init` не повинен руйнувати чи дублювати вже створене (кожна command ідемпотентна).
- Не роби `git commit` / `git push` — запропонуй користувачу перелік змін і рекомендовані коміти.

## Підсумковий звіт
```
[init] REPORT
1 git-init        PASS
2 create-project  PASS
3 create-build    PASS (tests: 2 passed)
4 create-actions  PASS
5 check           PASS
Створені/змінені файли: ...
Рекомендовані коміти: ...
```
