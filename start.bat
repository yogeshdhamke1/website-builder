@echo off
echo Starting Website Builder...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if MySQL is running
echo Checking MySQL connection...
mysql -u root -e "SELECT 1;" >nul 2>&1
if %errorlevel% neq 0 (
    echo Warning: MySQL connection failed. Make sure XAMPP MySQL is running.
    echo Starting XAMPP MySQL...
    start "" "C:\xampp74\xampp-control.exe"
    echo Please start MySQL in XAMPP Control Panel and press any key to continue...
    pause
)

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo Installing root dependencies...
    npm install
)

if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    npm install
    cd ..
)

if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    npm install
    cd ..
)

REM Setup database
echo Setting up database...
cd backend
npm run db:generate
npm run db:push
cd ..

REM Start the application
echo.
echo Starting Website Builder...
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:5000
echo.
echo Press Ctrl+C to stop the servers
echo.

npm run dev

pause