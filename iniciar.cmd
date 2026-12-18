@echo off
cd /d "%~dp0"
title Estructura de Datos, paso a paso
where node >nul 2>nul || (echo Falta Node.js. & pause & exit /b 1)
where javac >nul 2>nul || echo Aviso: falta el JDK. Puedes leer las lecciones, pero no probar los ejercicios.
if not defined SIN_NAVEGADOR start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:4700"
node servidor.js
pause
