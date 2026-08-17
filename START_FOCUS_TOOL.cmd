@echo off
cd /d "%~dp0"
if not exist node_modules call npm install
start "Focus Tool Server - keep this window open" cmd /k "npm run dev -- --host 127.0.0.1"
timeout /t 4 /nobreak >nul
start "" http://127.0.0.1:5173/
exit
