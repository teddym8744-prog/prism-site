@echo off
setlocal
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js with npm was not found.
  echo Install the current Node.js LTS release, then run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing Prism dependencies for the first run...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed.
    pause
    exit /b 1
  )
)
echo Starting Prism. Keep this window open while browsing.
call npm start
pause