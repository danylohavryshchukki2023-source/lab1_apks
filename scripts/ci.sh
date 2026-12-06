#!/usr/bin/env bash
# CI-скрипт для Linux/macOS: встановлення залежностей, складання, тести, запуск hello.
set -euo pipefail
cd "$(dirname "$0")/.."

echo "== Node $(node --version), npm $(npm --version)"

echo "== Install dependencies"
if [ -f package-lock.json ]; then npm ci; else npm install; fi

echo "== Build"
npm run build

echo "== Run executable"
OUT="$(./build/hello)"
echo "$OUT"
[ "$OUT" = "Hello, World!" ] || { echo "Unexpected output: $OUT"; exit 1; }

echo "== Unit tests"
npm test

echo "== Structure check"
npm run check

echo "== CI PASSED"
