@echo off
rem CI script for Windows: install dependencies, build, run tests, run hello.
setlocal
cd /d "%~dp0.."

echo == Node & node --version
echo == Install dependencies
if exist package-lock.json (call npm ci) else (call npm install)
if errorlevel 1 exit /b 1

echo == Build
call npm run build
if errorlevel 1 exit /b 1

echo == Run executable
for /f "delims=" %%i in ('build\hello.cmd') do set OUT=%%i
echo %OUT%
if not "%OUT%"=="Hello, World!" (echo Unexpected output: %OUT% & exit /b 1)

echo == Unit tests
call npm test
if errorlevel 1 exit /b 1

echo == Structure check
call npm run check
if errorlevel 1 exit /b 1

echo == CI PASSED
exit /b 0
