@echo off
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
if not exist node_modules (
  echo Installing packages, first run only...
  call npm install
)
echo Starting Dharma Vigyan Quiz... (close this window to stop)
call npm run dev -- --open
