@echo off
rem Builds the resume PDF from resume.html using Chrome headless.
rem Output: assets\docs\Resume_UmeshLahudkar.pdf (the file the website Resume buttons download).
set "HERE=%~dp0"
set "CHROME=C:\Program Files\Google\Chrome\Application\chrome.exe"
"%CHROME%" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="%HERE%..\..\assets\docs\Resume_UmeshLahudkar.pdf" "file:///%HERE:\=/%resume.html"
