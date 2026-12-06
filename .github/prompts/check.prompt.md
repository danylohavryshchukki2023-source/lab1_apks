---
mode: agent
description: Перевіряє структуру агента, проєкту, складання, тести та YAML workflow. Нічого не змінює.
---

# Command: check

Ти — агент [build-engineer](../agents/build-engineer.agent.md). **Режим лише читання** — не змінюй жодного файлу.

## Передумови
- Встановлено залежності (`npm ci`).

## Дії
1. `npm run check` — 21 перевірка структури (`scripts/check.js`).
2. `npm run build && ./build/hello` (Windows: `build\hello.cmd`).
3. `npm test`.

## Очікуваний результат
Таблиця `Перевірка | Статус | Деталі`, рядок `CHECK PASSED (21 checks)`, код 0.

## Помилка
Будь-який FAIL → `CHECK FAILED (N of 21)`, код 1. Не виправляй автоматично — покажи, що саме не так.
