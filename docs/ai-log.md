# Журнал взаємодії з AI

Інструмент: GitHub Copilot Chat (VS Code), режим Agent, агент `build-engineer`.

| # | Запит | Суть відповіді | Рішення |
|---|---|---|---|
| 1 | Спроєктуй manifest агента build-engineer для JS/npm/Jest з роллю, обмеженнями і критеріями завершення | Згенеровано `build-engineer.agent.md` | прийнято, додано заборону `git commit/push` агентом |
| 2 | Створи skills project-scaffold, build-and-test, github-actions з входами, виходами, перевірками і сценарієм помилки | Три `SKILL.md` | прийнято після доповнення розділу «Ідемпотентність» |
| 3 | Створи commands git-init, create-project, create-build, create-actions, check та оркестратор init | Шість `*.prompt.md` | прийнято |
| 4 | `/init` у порожньому репозиторії | Код, тести, скрипти, workflow | виправлено (див. помилки) |
| 5 | Як отримати виконуваний файл з JS? | Запропоновано `pkg` | відхилено: `pkg` застарілий; обрано лаунчери `build/hello`, `build/hello.cmd` |

## Помилки та виправлення
1. **ci.yml запускав `npm ci`/`npm test` напряму** — суперечить вимозі «workflow лише викликає ci.sh/ci.bat».
   Виправлено skill github-actions; у `check.js` додано перевірку `run: npm|node`.
2. **Українські коментарі в `ci.bat`** ламалися в cmd.exe (кодова сторінка 866/1251). Коментарі в `.bat` — англійською, правило внесено в skill build-and-test.
3. **`ci.sh` на Windows runner** — додано окремий крок `shell: cmd` з умовою `runner.os == 'Windows'`.

## Докази перевірки
- `npm run check` → `CHECK PASSED (21 checks)`
- `npm test` → `Tests: 2 passed, 2 total`
- GitHub Actions: три зелені job `build-test` (посилання в PR `lab1/finish`)
