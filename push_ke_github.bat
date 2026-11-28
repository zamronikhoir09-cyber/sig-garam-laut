@echo off
title Push SIG Kelautan & Garam ke GitHub
cd /d "%~dp0"
color 0B

echo ===================================================================
echo   SINKRONISASI SIG KELAUTAN & GARAM KE GITHUB REPOSITORY
echo   Target: https://github.com/zamronikhoir09-cyber/sig-pengolahan-laut-garam.git
echo ===================================================================
echo.

set "PATH=C:\Users\HP\AppData\Local\Programs\MinGit\cmd;C:\Users\HP\AppData\Local\Programs\MinGit\mingw64\bin;C:\Users\HP\AppData\Local\Programs\MinGit\mingw64\libexec\git-core;%PATH%"

git config --global credential.helper "C:/Users/HP/AppData/Local/Programs/MinGit/mingw64/bin/git-credential-manager.exe"

echo [1/3] Menyiapkan branch dan komit terbaru...
git branch -M main
git remote set-url origin https://github.com/zamronikhoir09-cyber/sig-pengolahan-laut-garam.git

echo.
echo [2/3] Mengirim berkas dan foto ke GitHub...
echo (Jika jendela login browser muncul, klik "Sign in with your browser" / "Authorize")
echo.

git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ===================================================================
    echo   [SUKSES] SEMUA BERKAS & FOTO BERHASIL TERKIRIM KE GITHUB!
    echo   Lihat di: https://github.com/zamronikhoir09-cyber/sig-pengolahan-laut-garam
    echo ===================================================================
    goto end
)

echo.
echo ===================================================================
echo   [PERHATIAN] Push otomatis belum berhasil karena butuh login GitHub.
echo ===================================================================
echo.
echo Jika browser tidak terbuka, Anda bisa memasukkan Personal Access Token (PAT):
echo 1. Buat token di: https://github.com/settings/tokens (pilih repo checklist)
echo 2. Masukkan token di bawah ini, atau tekan ENTER untuk keluar.
echo.
set /p USER_TOKEN="Masukkan Token GitHub (ghp_...): "

if defined USER_TOKEN (
    echo.
    echo Mencoba push menggunakan Token...
    git push https://%USER_TOKEN%@github.com/zamronikhoir09-cyber/sig-pengolahan-laut-garam.git main
    if %ERRORLEVEL% EQU 0 (
        echo.
        echo [SUKSES] Berhasil push dengan Token ke GitHub!
        echo URL: https://github.com/zamronikhoir09-cyber/sig-pengolahan-laut-garam
    ) else (
        echo.
        echo [GAGAL] Token tidak valid atau tidak memiliki izin akses write ke repository.
    )
)

:end
echo.
pause
