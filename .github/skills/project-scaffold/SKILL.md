---
name: project-scaffold
description: Створення мінімального Hello World-проєкту на JavaScript (Node.js): структура каталогів, src/, README.md, початковий .gitignore.
---

# Skill: project-scaffold

## Коли застосовувати
- Репозиторій порожній або в ньому ще немає `src/main.js`.
- Викликається командою `create-project` (крок 2 оркестратора `init`).

## Вхідні дані
| Параметр | Приклад | Обов'язковий |
|---|---|---|
| `LANGUAGE` | `JavaScript` | так |
| `PROJECT_NAME` | `hello-js` | так |

## Що створює
- `src/hello.js` — модуль з функціями `greet(name)` і `add(a, b)` (CommonJS);
- `src/main.js` — точка входу, друкує `greet()` → `Hello, World!`;
- `package.json` — `name = PROJECT_NAME`, `engines.node >= 18`, скрипт `start`;
- `README.md` — ПІП, група, варіант, опис, запуск агента і програми;
- `.gitignore` — `build/`, `node_modules/`, `coverage/`, `*.log`, `.env`;
- каталоги `tests/`, `scripts/`, `docs/`.

## Ідемпотентність
- Існуючий файл, що відповідає вимогам, **не перезаписується**.
- У `.gitignore` додаються лише відсутні рядки (без дублікатів).

## Перевірки
```bash
test -f src/main.js && test -f src/hello.js
node src/main.js            # очікується: Hello, World!
grep -q "^build/" .gitignore && grep -q "^node_modules/" .gitignore
```

## Приклад
Вхід: `LANGUAGE=JavaScript`, `PROJECT_NAME=hello-js`.
Результат: `node src/main.js` → `Hello, World!`, код завершення 0.

## Типовий сценарій помилки
- `node: command not found` або Node < 18 → зупинитись, вивести
  `[project-scaffold] FAIL: Node.js >= 18 required`, нічого не створювати.
- `package.json` існує з іншим `name` → не перезаписувати, повідомити користувачу.
