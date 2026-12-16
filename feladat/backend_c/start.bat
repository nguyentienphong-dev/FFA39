@echo off
cd /d "%~dp0Gombabolt.API"
echo Starting Gombabolt API at http://localhost:4000/api/gombak
dotnet run --launch-profile http
if errorlevel 1 pause
