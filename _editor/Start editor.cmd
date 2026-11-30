@echo off
title Hera Medical Center - editor
start "" http://localhost:4322/__edit
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
pause
