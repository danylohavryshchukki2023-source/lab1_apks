---
name: github-actions
description: Створення .github/workflows/ci.yml з матрицею Windows, Linux, macOS, який лише викликає scripts/ci.sh або scripts/ci.bat і зберігає виконувані файли як артефакти.
---

# Skill: github-actions

## Коли застосовувати
- Після `build-and-test`, коли існують `scripts/ci.sh` і `scripts/ci.bat`.
- Викликається командою `create-actions` (крок 4 оркестратора `init`).

## Вхідні дані
| Параметр | Значення |
|---|---|
| `CI_OS` | `ubuntu-latest`, `windows-latest`, `macos-latest` |
| `NODE_VERSION` | `20` |
| CI-скрипти | `scripts/ci.sh`, `scripts/ci.bat` |

## Що створює
`.github/workflows/ci.yml`:
- тригери: `push` у `develop`, `master`, `main`, `feature/**`; `pull_request` у `develop`, `master`, `main`;
- `permissions: contents: read`;
- одна job `build-test` з `strategy.matrix.os` (3 ОС), `fail-fast: false`;
- кроки: `actions/checkout@v4` → `actions/setup-node@v4` (конфігурація) →
  `bash scripts/ci.sh` (Linux/macOS) або `scripts\ci.bat` (Windows, `shell: cmd`) →
  `actions/upload-artifact@v4` з `build/`.

**Workflow не містить `npm`/`node` команд напряму — лише виклик CI-скриптів.**

## Ідемпотентність
Якщо `ci.yml` існує — порівняти з вимогами і доповнити, а не створювати другий workflow.

## Перевірки
```bash
npm run check   # пункт "Workflow: 3 OS, checkout, only ci.sh/ci.bat"
```
Після push — три зелені job у вкладці Actions і артефакти `hello-<os>`.

## Приклад
Вхід: `CI_OS` з трьох ОС. Результат: 3 job `build-test (ubuntu-latest | windows-latest | macos-latest)`.

## Типовий сценарій помилки
- У матриці бракує ОС → `check` виводить `FAIL | macos-latest`, код 1.
- `ci.sh` без прав виконання на runner → запуск через `bash scripts/ci.sh`.
- Секрети у workflow заборонені; якщо знайдено `token`/`password` — зупинитись.
