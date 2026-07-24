@echo off
REM ============================================================
REM  Starts the Next.js dev server for local development.
REM  Double-click this file, or run it from a terminal.
REM  Adds Node.js to PATH for this window (it isn't on the
REM  system PATH on this machine), then runs `npm run dev`.
REM ============================================================
setlocal
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies for the first time...
  call npm install
)

echo.
echo Starting dev server at http://localhost:3000
echo Press Ctrl+C in this window to stop it.
echo.
call npm run dev
pause
