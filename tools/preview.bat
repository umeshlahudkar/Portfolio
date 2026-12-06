@echo off
rem Starts a small local web server and opens the portfolio, so embedded YouTube videos can play.
rem Close this window to stop the server.
cd /d "%~dp0.."
start "" http://localhost:8000/index.html
where python >nul 2>nul && (python -m http.server 8000 --bind 127.0.0.1) || (py -m http.server 8000 --bind 127.0.0.1)
pause
