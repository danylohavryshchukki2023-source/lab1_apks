# hello-js — лабораторна робота №1, варіант 3

**Виконав:** Гаврищук Данило Русланович, група КІ-408
**Дисципліна:** Автоматизоване проєктування комп'ютерних систем
**Варіант 3:** JavaScript (Node.js) · npm scripts · Jest

Кросплатформний Hello World, створений AI-агентом `build-engineer` (GitHub Copilot, режим Agent у VS Code).
Агент складається з manifest, трьох skills, п'яти commands і оркестратора `init`.

## Запуск агента
1. Відкрити репозиторій у VS Code з розширенням GitHub Copilot Chat.
2. У Copilot Chat вибрати агента **build-engineer**.
3. Ввести `/init` — оркестратор послідовно виконає `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`.

Окремі команди: `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`.

## Запуск проєкту
```bash
npm ci
npm run build
./build/hello          # Linux/macOS → Hello, World!
build\hello.cmd        # Windows     → Hello, World!
npm test               # Jest: HelloTest › BasicAddition, Greeting
npm run check          # перевірка структури (21 пункт)
```
Повна перевірка як у CI: `bash scripts/ci.sh` (Linux/macOS) або `scripts\ci.bat` (Windows).

## Документація
- [docs/architecture.md](docs/architecture.md) — архітектура агента
- [docs/usage.md](docs/usage.md) — точні команди
- [docs/ai-log.md](docs/ai-log.md) — журнал взаємодії з AI
