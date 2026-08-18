param(
    [int]$Port = 3000,
    [string]$Root = $PSScriptRoot
)

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $Port)
$listener.Server.SetSocketOption([System.Net.Sockets.SocketOptionLevel]::Socket, [System.Net.Sockets.SocketOptionName]::ReuseAddress, $true)
$listener.Start()
Write-Output "ApexReels AI High-Performance Web Server running on port $Port"
Write-Output "Serving: $Root"

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".txt"  = "text/plain; charset=utf-8"
}

while ($true) {
    try {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::UTF8)

        $requestLine = $reader.ReadLine()
        if (-not [string]::IsNullOrWhiteSpace($requestLine)) {
            # Read all remaining headers until blank line
            while ($true) {
                $headerLine = $reader.ReadLine()
                if ([string]::IsNullOrEmpty($headerLine)) { break }
            }

            $parts = $requestLine.Split(' ')
            $urlPath = if ($parts.Length -ge 2) { $parts[1].Split('?')[0] } else { "/index.html" }
            if ($urlPath -eq "/" -or [string]::IsNullOrWhiteSpace($urlPath)) {
                $urlPath = "/index.html"
            }

            $sanitized = $urlPath.TrimStart('/').Replace('/', '\')
            $targetFile = Join-Path $Root $sanitized

            if (Test-Path $targetFile -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($targetFile).ToLower()
                $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
                $fileBytes = [System.IO.File]::ReadAllBytes($targetFile)

                $headers = "HTTP/1.1 200 OK`r`n" +
                           "Content-Type: $contentType`r`n" +
                           "Content-Length: $($fileBytes.Length)`r`n" +
                           "Access-Control-Allow-Origin: *`r`n" +
                           "Cache-Control: no-cache`r`n" +
                           "Connection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($headers)

                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($fileBytes, 0, $fileBytes.Length)
            } else {
                $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                $headers = "HTTP/1.1 404 Not Found`r`n" +
                           "Content-Type: text/plain; charset=utf-8`r`n" +
                           "Content-Length: $($notFound.Length)`r`n" +
                           "Connection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($headers)
                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($notFound, 0, $notFound.Length)
            }
        }
        $stream.Flush()
        $client.Close()
    } catch {
        # Continue loop on error
    }
}
