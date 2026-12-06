---
mode: agent
description: Перевіряє Git-репозиторій, створює або оновлює .gitignore, показує стан Git.
---

# Command: git-init

Ти — агент [build-engineer](../agents/build-engineer.agent.md).

## Передумови
- `git --version` виконується успішно.

## Дії
1. Якщо `git rev-parse --is-inside-work-tree` повертає помилку — виконай `git init -b master`.
2. Якщо `.gitignore` відсутній — створи його; якщо існує — **додай лише відсутні** рядки:
   `build/`, `node_modules/`, `coverage/`, `*.log`, `.env`.
3. Покажи `git status --short --branch`.

## Очікувані файли
`.git/`, `.gitignore`.

## Перевірка
```bash
git rev-parse --is-inside-work-tree
grep -c "^build/$" .gitignore   # рівно 1
```

## Помилка
`[git-init] FAIL: <причина>` — і зупинка. Не виконувати `git clean`, `reset --hard`, `push --force`.
