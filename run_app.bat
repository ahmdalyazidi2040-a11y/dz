@echo off
title Smart Fashion Designer - Launcher
color 0E

echo ========================================================
echo   Starting Smart Fashion Designer Platform...
echo   PLEASE WAIT until you see "Ready in ..."
echo ========================================================
echo.

cd /d "%~dp0"

echo [1/2] Installing/Verifying dependencies...
call npm install
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to install dependencies.
    pause
    exit /b
)

echo.
echo [2/2] Starting local server...
echo.
echo NOTE: Once the server starts, open your browser to:
echo http://localhost:3000
echo.

call npm run dev

pause
