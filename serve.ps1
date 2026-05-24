param([int]$Port = 3000)
$root = $PSScriptRoot
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving on http://localhost:$Port"
$mimeMap = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.ico'  = 'image/x-icon'
  '.json' = 'application/json'
}
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $res = $ctx.Response
  try {
    $localPath = $req.Url.LocalPath
    $localPath = $ctx.Request.Url.LocalPath
    if ($localPath -eq '/' -or $localPath -eq '') { $localPath = '/index.html' }
    $rel = $localPath.TrimStart('/') -replace '/', [IO.Path]::DirectorySeparatorChar
    $file = Join-Path $root $rel
    Write-Host "GET $localPath -> $file"
    if (Test-Path $file -PathType Leaf) {
      $ext = [IO.Path]::GetExtension($file).ToLower()
      $res.ContentType = if ($mimeMap[$ext]) { $mimeMap[$ext] } else { 'application/octet-stream' }
      $res.StatusCode = 200
      $bytes = [IO.File]::ReadAllBytes($file)
      $res.Close($bytes, $true)
    } else {
      $res.StatusCode = 404
      $bytes = [Text.Encoding]::UTF8.GetBytes("404 Not Found: $localPath")
      $res.Close($bytes, $true)
    }
  } catch {
    Write-Host "Error serving request: $_"
    try { $res.Abort() } catch {}
  }
}
