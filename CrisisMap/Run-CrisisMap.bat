@echo off
title CrisisMap Server ^& Client Launcher

echo =======================================
echo          Starting CrisisMap
echo =======================================
echo.

:: Navigate to the server directory
cd /d "%~dp0server"

:: Check if node_modules exists, install if missing
if not exist "node_modules\" (
    echo Installing server dependencies...
    call npm install
)

:: Start the server in a new window so it runs in the background
echo Starting Node server on port 5000...
start "CrisisMap Server" cmd /c "node server.js"

:: Wait for a few seconds to ensure the server is fully up
timeout /t 3 /nobreak > NUL

:: Open the frontend
echo Opening CrisisMap Client...
cd /d "%~dp0client"
start index.html

echo.
echo =======================================
echo Done! 
echo The server is running in a separate window.
echo The client has been opened in your default browser.
echo =======================================
timeout /t 5 > NUL
