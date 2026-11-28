@echo off
title Push SIG Garam ke GitHub
cd /d "%~dp0"
echo ========================================================
echo   MENGIRIM (PUSH) SIG KELAUTAN & GARAM KE GITHUB
echo   https://github.com/zamronikhoir09-cyber/sig-pengolahan-laut-garam.git
echo ========================================================
echo.

set "PATH=C:\Users\HP\AppData\Local\Programs\MinGit\cmd;%PATH%"

echo Menjalankan git push ke branch main...
git push -u origin main

echo.
if %ERRORLEVEL% EQU 0 (
    echo [SUKSES] Berhasil melakukan push ke GitHub!
) else (
    echo [INFO] Jika diminta login, silakan masukkan Personal Access Token (PAT) GitHub Anda.
)
echo.
pause
