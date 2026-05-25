@echo off
REM Rajeswari Silks E-Commerce Setup for Windows

echo.
echo ====================================
echo   Rajeswari Silks E-Commerce Setup
echo ====================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Error: Node.js is not installed. Please install it first.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
echo.

REM Install backend dependencies
echo Installing backend dependencies...
cd backend
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo Error: Failed to install backend dependencies
    pause
    exit /b 1
)

echo [OK] Backend dependencies installed
cd ..

echo.
echo ====================================
echo   Setup Complete!
echo ====================================
echo.
echo To start the application:
echo   1. Backend: cd backend ^&^& npm start
echo   2. Frontend: Open frontend/index.html in your browser
echo.
echo Or use: cd frontend ^&^& python -m http.server 8000
echo.
pause
