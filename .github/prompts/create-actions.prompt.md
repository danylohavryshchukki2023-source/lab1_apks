---
mode: agent
description: Створює CI workflow .github/workflows/ci.yml за skill github-actions.
---

# Command: create-actions

Ти — агент [build-engineer](../agents/build-engineer.agent.md).
Використай skill [github-actions](../skills/github-actions/SKILL.md).

## Передумови
- Існують `scripts/ci.sh` і `scripts/ci.bat`.

## Дії
Створи або доповни `.github/workflows/ci.yml` (matrix з 3 ОС, лише виклик CI-скриптів, артефакт `build/`).

## Очікувані файли
`.github/workflows/ci.yml`.

## Перевірка
```bash
npm run check
```

## Помилка
`[create-actions] FAIL: <причина>` — зупинка.
