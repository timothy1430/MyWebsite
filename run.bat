@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo   Personal Website (ERN Stack) - Dev Server
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not in PATH.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing root dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] Failed to install root dependencies.
    pause
    exit /b 1
  )
)

if not exist "client\node_modules" (
  echo Installing client dependencies...
  call npm.cmd --prefix client install
  if errorlevel 1 (
    echo [ERROR] Failed to install client dependencies.
    pause
    exit /b 1
  )
)

echo Starting Express API (http://localhost:5000) and React app (http://localhost:5173)...
echo Press Ctrl+C to stop.
echo.

start "" "http://localhost:5173"
call npm.cmd run dev

if errorlevel 1 (
  echo.
  echo [ERROR] Dev server exited with an error.
  pause
)
