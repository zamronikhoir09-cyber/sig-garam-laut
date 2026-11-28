# MARINE & SALT MANAGEMENT GIS - Local Web Server
# Berbasis PowerShell System.Net.HttpListener (Robust Server)

param(
    [int]$Port = 8085,
    [string]$RootDirectory = $PSScriptRoot
)

if (-not $RootDirectory) {
    $RootDirectory = "C:\Users\HP\Downloads\pak aang"
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)

$mimeTypes = @{
    ".html"    = "text/html; charset=utf-8"
    ".htm"     = "text/html; charset=utf-8"
    ".css"     = "text/css; charset=utf-8"
    ".js"      = "application/javascript; charset=utf-8"
    ".json"    = "application/json; charset=utf-8"
    ".geojson" = "application/geo+json; charset=utf-8"
    ".svg"     = "image/svg+xml"
    ".png"     = "image/png"
    ".jpg"     = "image/jpeg"
    ".jpeg"    = "image/jpeg"
    ".ico"     = "image/x-icon"
}

try {
    $listener.Start()
    Write-Host "==========================================================" -ForegroundColor Cyan
    Write-Host "  SIG KELAUTAN & GARAM PAMEKASAN - Web Server Berjalan" -ForegroundColor Green
    Write-Host "  URL: $prefix" -ForegroundColor Yellow
    Write-Host "  Root Folder: $RootDirectory" -ForegroundColor Gray
    Write-Host "  Tekan Ctrl+C untuk menghentikan server" -ForegroundColor DarkGray
    Write-Host "==========================================================" -ForegroundColor Cyan

    while ($listener.IsListening) {
        try {
            $context = $listener.GetContext()
            $request = $context.Request
            $response = $context.Response

            $urlPath = $request.Url.LocalPath
            if ($urlPath -eq "/" -or $urlPath -eq "") {
                $urlPath = "/index.html"
            }

            # Bersihkan path dari relative traversal
            $safePath = $urlPath.TrimStart('/').Replace('/', '\')
            $filePath = Join-Path $RootDirectory $safePath

            if (Test-Path $filePath -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                $mime = "application/octet-stream"
                if ($mimeTypes.ContainsKey($ext)) {
                    $mime = $mimeTypes[$ext]
                }

                $response.ContentType = $mime
                # Enable CORS & no-cache for development
                $response.AddHeader("Access-Control-Allow-Origin", "*")
                $response.AddHeader("Cache-Control", "no-cache, no-store, must-revalidate")

                $bytes = [System.IO.File]::ReadAllBytes($filePath)
                $response.ContentLength64 = $bytes.Length
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
                $response.StatusCode = 200
            } else {
                $response.StatusCode = 404
                $notFoundBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $urlPath")
                $response.ContentType = "text/plain; charset=utf-8"
                $response.ContentLength64 = $notFoundBytes.Length
                $response.OutputStream.Write($notFoundBytes, 0, $notFoundBytes.Length)
            }

            $response.OutputStream.Close()
        } catch {
            # Abaikan error per request (seperti client disconnect) agar server tetap hidup
            if ($context -and $context.Response) {
                try { $context.Response.Close() } catch {}
            }
        }
    }
} catch {
    Write-Error "Server fatal error: $_"
} finally {
    if ($listener.IsListening) {
        $listener.Stop()
    }
    $listener.Close()
}
