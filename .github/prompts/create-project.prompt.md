---
mode: agent
description: Створює початковий Hello World-проєкт за skill project-scaffold.
---

# Command: create-project

Ти — агент [build-engineer](../agents/build-engineer.agent.md).
Використай skill [project-scaffold](../skills/project-scaffold/SKILL.md)
з параметрами `LANGUAGE=JavaScript`, `PROJECT_NAME=hello-js`.

## Передумови
- Виконано `git-init`; `node --version` ≥ 18.

## Дії
Створи файли, перелічені в skill; наявні — не перезаписуй.

## Очікувані файли
`src/hello.js`, `src/main.js`, `package.json`, `README.md`.

## Перевірка
```bash
node src/main.js   # Hello, World!
```

## Помилка
`[create-project] FAIL: <причина>` — зупинка.
