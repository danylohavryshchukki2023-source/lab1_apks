# Архітектура агента build-engineer

## Яку проблему вирішує
Агент автоматизує створення, складання, тестування та CI кросплатформного Hello World на JavaScript
так, щоб результат був відтворюваним: запуск `/init` у гілці `develop` дає вміст гілки `feature/hello-world-js`.

## Компоненти та відповідність файлів
Використано формат VS Code + GitHub Copilot: custom agent (`*.agent.md`), prompt files (`*.prompt.md`) як commands,
agent skills (`.github/skills/<name>/SKILL.md`).

| Роль | Файл |
|---|---|
| Agent manifest | `.github/agents/build-engineer.agent.md` |
| Skill створення проєкту | `.github/skills/project-scaffold/SKILL.md` |
| Skill складання і тестів | `.github/skills/build-and-test/SKILL.md` |
| Skill GitHub Actions | `.github/skills/github-actions/SKILL.md` |
| Commands | `.github/prompts/{git-init,create-project,create-build,create-actions,check}.prompt.md` |
| Orchestrator | `.github/prompts/init.prompt.md` |
| CI workflow | `.github/workflows/ci.yml` |
| Система складання | `package.json` (npm scripts), `scripts/build.js` замість `CMakeLists.txt` |

## Дані між етапами
| Command | Skill | Вхід | Результат |
|---|---|---|---|
| git-init | — | каталог | `.git`, `.gitignore` |
| create-project | project-scaffold | LANGUAGE, PROJECT_NAME | `src/*.js`, `package.json`, `README.md` |
| create-build | build-and-test | `package.json`, `src/hello.js` | npm scripts, `jest.config.js`, `tests/`, `scripts/ci.*` |
| create-actions | github-actions | `scripts/ci.sh`, `scripts/ci.bat` | `.github/workflows/ci.yml` |
| check | усі (читання) | увесь проєкт | таблиця PASS/FAIL, код завершення |
| init | — | — | послідовний запуск 1–5, звіт |

## Обробка помилок
Кожна command після дій виконує перевірки свого skill. Оркестратор переходить до наступного кроку лише при успіху;
інакше друкує `[init] STOPPED at step N (<command>): <причина>` і не виконує решту кроків.
`check` повертає код 1 при будь-якому FAIL, тому той самий результат зупиняє і `scripts/ci.sh` / `ci.bat` у GitHub Actions.
