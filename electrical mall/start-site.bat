@echo off
setlocal
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js and npm are required to start this site.
  echo Install Node.js from https://nodejs.org and then run this file again.
  pause
  exit /b 1
)

start "Electrical Mall Server" /d "%~dp0" cmd /k npm start
timeout /t 2 /nobreak >nul
start "" "http://localhost:3000"

endlocal
