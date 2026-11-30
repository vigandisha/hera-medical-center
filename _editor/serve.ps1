# Hera Medical Center - local preview + editor server (no installs, no admin rights needed).
#   Site:    http://localhost:4322/
#   Editor:  http://localhost:4322/__edit
# Only listens on this computer (localhost). Stop with Ctrl+C.
param([int]$Port = 4322)

Add-Type -AssemblyName System.Web
$Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$EditorDir = $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding $false
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='application/javascript; charset=utf-8';
  '.json'='application/json'; '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.webp'='image/webp';
  '.svg'='image/svg+xml'; '.gif'='image/gif'; '.ico'='image/x-icon'; '.mp4'='video/mp4'; '.woff'='font/woff'; '.woff2'='font/woff2' }

function Send-Text($res, [int]$code, [string]$text, [string]$type = 'text/plain; charset=utf-8') {
  $res.StatusCode = $code; $res.ContentType = $type
  $b = $utf8.GetBytes($text); $res.ContentLength64 = $b.Length
  $res.OutputStream.Write($b, 0, $b.Length)
}
function Read-Body($req) {
  $ms = New-Object System.IO.MemoryStream
  $req.InputStream.CopyTo($ms); return ,$ms.ToArray()
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host ""
Write-Host "  Hera Medical Center"
Write-Host "  Site:   http://localhost:$Port/"
Write-Host "  Editor: http://localhost:$Port/__edit"
Write-Host "  Keep this window open while you work. Press Ctrl+C to stop."
Write-Host ""

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request; $res = $ctx.Response
    try {
      $rel = [Uri]::UnescapeDataString($req.Url.AbsolutePath).TrimStart('/')
      $query = [System.Web.HttpUtility]::ParseQueryString($req.Url.Query)

      # ---------- Editor endpoints ----------
      if ($req.HttpMethod -eq 'POST') {
        # Custom header = browsers on other sites cannot send this without a CORS preflight we never allow.
        if ($req.Headers['X-Hera-Editor'] -ne '1') { Send-Text $res 403 'Forbidden'; continue }
        if ($rel -eq '__save') {
          $file = $query['file']
          if (-not ($file -match '^[a-z0-9-]+\.html$' -or $file -eq 'assets/js/clinic.js')) { Send-Text $res 400 'Bad file name'; continue }
          $target = Join-Path $Root $file
          if (-not (Test-Path $target -PathType Leaf)) { Send-Text $res 404 'No such file'; continue }
          $text = $utf8.GetString((Read-Body $req))
          if ($text.Length -lt 20) { Send-Text $res 400 'Refusing to save an empty file'; continue }
          # Refuse to overwrite a file that changed after the editor opened it (another tab, or edits made outside the editor).
          $current = (Get-Item $target).LastWriteTimeUtc.Ticks.ToString()
          if ($query['version'] -ne $current) {
            Write-Host ("  BLOCKED stale save of " + $file + " (changed since it was opened)")
            Send-Text $res 409 'This file changed after you opened it. Reload the page in the editor and redo your edit.'; continue
          }
          [System.IO.File]::WriteAllText($target, $text, $utf8)
          Write-Host ("  saved  " + $file + "  " + (Get-Date -Format 'HH:mm:ss'))
          Send-Text $res 200 ((Get-Item $target).LastWriteTimeUtc.Ticks.ToString()); continue
        }
        if ($rel -eq '__upload') {
          $name = [IO.Path]::GetFileName([string]$query['name']).ToLower()
          $ext = [IO.Path]::GetExtension($name)
          if (@('.jpg','.jpeg','.png','.webp','.gif') -notcontains $ext) { Send-Text $res 400 'Only JPG, PNG, WEBP or GIF images'; continue }
          $base = ([IO.Path]::GetFileNameWithoutExtension($name) -replace '[^a-z0-9-]+','-').Trim('-')
          if (-not $base) { $base = 'image' }
          $dir = Join-Path $Root 'assets\img\uploads'
          if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }
          $fname = ([DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds().ToString()) + '-' + $base + $ext
          [System.IO.File]::WriteAllBytes((Join-Path $dir $fname), (Read-Body $req))
          Write-Host ("  upload assets/img/uploads/" + $fname)
          Send-Text $res 200 ('assets/img/uploads/' + $fname); continue
        }
        Send-Text $res 404 'Not found'; continue
      }

      if ($rel -eq '__edit' -or $rel -eq '__edit/') { $path = Join-Path $EditorDir 'editor.html' }
      else {
        if ($rel -eq '') { $rel = 'index.html' }
        $path = [IO.Path]::GetFullPath((Join-Path $Root $rel))
        if (-not $path.StartsWith($Root)) { Send-Text $res 403 'Forbidden'; continue }
        if (Test-Path $path -PathType Container) { $path = Join-Path $path 'index.html' }
        if (-not (Test-Path $path -PathType Leaf) -and (Test-Path "$path.html" -PathType Leaf)) { $path = "$path.html" }
      }
      if (-not (Test-Path $path -PathType Leaf)) { Send-Text $res 404 '404 Not Found'; continue }

      $res.AddHeader('Cache-Control', 'no-store')
      $res.AddHeader('X-Hera-Version', (Get-Item $path).LastWriteTimeUtc.Ticks.ToString())
      $ext =[IO.Path]::GetExtension($path).ToLower()

      # Page opened inside the editor: switch its scripts off so the editor sees the page exactly as written.
      if ($ext -eq '.html' -and $query['__edit'] -eq '1') {
        $html = [System.IO.File]::ReadAllText($path, $utf8)
        $html = $html -replace '<script(\s|>)', '<script type="text/hera-off"$1'
        Send-Text $res 200 $html 'text/html; charset=utf-8'; continue
      }

      $res.ContentType = $(if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' })
      $res.AddHeader('Accept-Ranges', 'bytes')
      $fs = [IO.File]::OpenRead($path)
      try {
        $len = $fs.Length; $start = 0; $end = $len - 1
        if ($req.Headers['Range'] -match 'bytes=(\d*)-(\d*)') {
          if ($matches[1]) { $start = [long]$matches[1] }
          if ($matches[2]) { $end = [Math]::Min([long]$matches[2], $len - 1) }
          $res.StatusCode = 206
          $res.AddHeader('Content-Range', "bytes $start-$end/$len")
        }
        $res.ContentLength64 = $end - $start + 1
        [void]$fs.Seek($start, 'Begin')
        $buf = New-Object byte[] 65536; $left = $end - $start + 1
        while ($left -gt 0) {
          $n = $fs.Read($buf, 0, [Math]::Min($buf.Length, $left)); if ($n -le 0) { break }
          $res.OutputStream.Write($buf, 0, $n); $left -= $n
        }
      } finally { $fs.Close() }
    } catch {
      try { Send-Text $res 500 ("Server error: " + $_.Exception.Message) } catch { }
    } finally { try { $res.Close() } catch { } }
  }
} finally { $listener.Stop() }
