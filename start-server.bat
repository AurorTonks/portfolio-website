@echo off
echo.
echo ========================================
echo   Starting Portfolio Website Server
echo ========================================
echo.
echo Server will start on: http://localhost:8080
echo.
echo Press Ctrl+C to stop the server
echo.
echo Opening browser in 3 seconds...
echo.

cd /d "%~dp0"

timeout /t 3 /nobreak >nul
start http://localhost:8080

python -m http.server 8080
