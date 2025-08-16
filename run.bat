@echo off
echo ========================================
echo Portfolio Optimizer - Run Script
echo ========================================

echo.
echo Choose an option:
echo 1. Run with Docker Compose (Recommended)
echo 2. Run Backend only
echo 3. Run Frontend only
echo 4. Run both Backend and Frontend locally
echo 5. Run tests
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    echo.
    echo Starting with Docker Compose...
    docker-compose up --build
) else if "%choice%"=="2" (
    echo.
    echo Starting Backend...
    cd backend
    uvicorn app.main:app --reload --port 8000
) else if "%choice%"=="3" (
    echo.
    echo Starting Frontend...
    cd frontend
    npm run dev
) else if "%choice%"=="4" (
    echo.
    echo Starting Backend and Frontend...
    echo Opening Backend in new window...
    start cmd /k "cd backend && uvicorn app.main:app --reload --port 8000"
    timeout /t 3
    echo Starting Frontend...
    cd frontend
    npm run dev
) else if "%choice%"=="5" (
    echo.
    echo Running tests...
    cd backend
    pytest -v
) else (
    echo Invalid choice. Please run the script again.
    pause
)

pause
