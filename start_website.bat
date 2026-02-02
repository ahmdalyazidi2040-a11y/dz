@echo off
title Fashion App Launcher
echo Starting... do not close this window.

:: Attempt to open the browser after 10 seconds, giving the server time to start
timeout /t 10
start http://localhost:3000

:: Start the Next.js server
npm run dev

pause
