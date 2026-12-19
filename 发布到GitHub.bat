@echo off
chcp 65001 >nul
cd /d F:\WorkTemp\kowton-portfolio-film
echo Publishing portfolio to GitHub...
"C:\Users\Kowton\.workbuddy\binaries\node\versions\22.23.4-6\node.exe" push-via-api.js
echo.
pause
