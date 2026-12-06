# Використання

## Агент
```text
VS Code → Copilot Chat → агент: build-engineer → /init
```

## Локальна перевірка
```bash
node --version        # >= 18
npm ci
npm run build
./build/hello         # Hello, World!
npm test
npm run check
bash scripts/ci.sh    # повний CI-сценарій (Linux/macOS)
scripts\ci.bat        # повний CI-сценарій (Windows)
git status --ignored --short   # build/ і node_modules/ мають бути з позначкою !!
```

## Навмисно зламана перевірка
```bash
sed -i 's/, macos-latest//' .github/workflows/ci.yml
npm run check         # FAIL | macos-latest, exit code 1
git checkout -- .github/workflows/ci.yml
```
