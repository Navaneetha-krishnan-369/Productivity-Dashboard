@echo off
echo Starting Civic App Development Environment...
echo.

echo Starting Backend Server...
start "Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Admin Frontend...
start "Admin Frontend" cmd /k "cd frontend-admin && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting User Frontend...
start "User Frontend" cmd /k "cd frontend-user && npm run dev"

echo.
echo All services are starting...
echo.
echo User App: http://localhost:5173
echo Admin Dashboard: http://localhost:5174
echo Backend API: http://localhost:5000
echo.
echo Press any key to exit...
pause >nul

