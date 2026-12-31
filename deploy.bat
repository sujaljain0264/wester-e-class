@echo off
set PATH=C:\Program Files\nodejs;%PATH%
cd /d "%~dp0"
echo Installing Vercel CLI...
npm install vercel@latest --global
echo Logging in to Vercel...
vercel login
echo.
echo To deploy, run:
echo   vercel
echo   vercel --prod