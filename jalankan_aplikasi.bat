@echo off
title SIG KELAUTAN & GARAM KABUPATEN PAMEKASAN - Launcher
color 0B
echo ===================================================================
echo   SIG KELAUTAN, PESISIR & POTENSI GARAM KABUPATEN PAMEKASAN
echo   Sistem Informasi Geografis Sumber Daya Laut & Tambak Garam
echo   Kabupaten Pamekasan, Provinsi Jawa Timur, Indonesia
echo ===================================================================
echo.
echo Menjalankan Web Server lokal pada port 8085...
start "" powershell -ExecutionPolicy Bypass -NoExit -File .\server.ps1 -Port 8085
timeout /t 2 >nul
echo Membuka aplikasi di peramban web...
start http://localhost:8085/
echo.
echo Aplikasi telah berhasil dijalankan!
echo Jangan tutup jendela server PowerShell yang sedang berjalan.
exit
