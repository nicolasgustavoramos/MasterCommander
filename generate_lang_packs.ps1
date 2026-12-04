param([string]$Root = "D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander")
$sw = [System.Diagnostics.Stopwatch]::StartNew()
$langDir = "$Root\languages"; if (-not (Test-Path $langDir)) { New-Item -ItemType Directory -Path $langDir | Out-Null }
$files = @(Get-ChildItem -Path $Root -File | Where-Object { $_.Extension -in ".html",".js",".json" -and $_.Name -notin @("lang_packs.js","lang_cache.json") }) + @(Get-ChildItem -Path "$Root\assets\img" -Filter "*.svg" -File -ErrorAction SilentlyContinue)
$raw = ($files | ForEach-Object { Get-Content $_.FullName -Raw -Encoding UTF8 }) -join "`n"
$seen = [System.Collections.Generic.HashSet[string]]::new()
$es = [ordered]@{}; $idx = 1
function Put-Key([string]$s) {
  $t = ($s -replace '&gt;', '>' -replace '&lt;', '<' -replace '&amp;', '&' -replace '&nbsp;', ' ' -replace '\\n|\\r|\\t', ' ' -replace '\s+', ' ').Trim()
  if ($t.Length -lt 2 -or $t.Length -gt 2200 -or $t -notmatch '[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]') { return }
  if ($t -match '^(https?:|assets/|data:|/[a-zA-Z0-9_.-]+|[a-z0-9_.-]+\.(js|css|png|jpg|jpeg|svg|pdf|exe|zip|txt|json|ps1|cs|xaml|sln)|#[0-9a-fA-F]{3,8}|rgb|rgba|var\(--)$') { return }
  if ($t -match '^([.#][a-zA-Z0-9_-]+(\s*[>,+~]\s*[.#a-zA-Z0-9_-]+)*|[a-z-]+:[a-z0-9#(). -]+;?)$') { return }
  if ($t -match '^(function|return|const|let|var|document\.|window\.|querySelector|getElementById|addEventListener|classList|style\.|textContent|innerHTML|UTF8|GET|POST|canvas|2d|div|span|button|input|script|link|meta|html|body|head|true|false|null|undefined|none|flex|grid|block|auto|pointer|hidden|visible)$') { return }
  if ($t -match '[\{\};=]' -and $t -notmatch '[áéíóúÁÉÍÓÚñÑ¿¡]|Master Commander|SNK') { return }
  if ($script:seen.Add($t)) { $script:es[("k_{0:D4}" -f $script:idx)] = $t; $script:idx++ }
}
function Harvest([string]$block) {
  Put-Key ($block -replace '<[^>]+>', ' ')
  [regex]::Matches($block, '>([^<>]{2,2200})<') | ForEach-Object { Put-Key $_.Groups[1].Value }
  ($block -split '\\n|`r?`n') | ForEach-Object {
    $line = ($_ -replace '<[^>]+>', ' ').Trim(); Put-Key $line
    ($line -split '(?<=[.!?;:])\s+|\s+[•|—/-]\s+') | ForEach-Object {
      $seg = $_.Trim(); Put-Key $seg
      if ($seg.Length -gt 75) { ($seg -split ',\s+') | ForEach-Object { Put-Key $_ } }
    }
  }
}
[regex]::Matches($raw, '>([^<>]{2,2500})<') | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, '"((?:[^"\\]|\\.)*)"') | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, "'((?:[^'\\]|\\.)*)'") | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, '`((?:[^`\\]|\\.)*)`') | ForEach-Object { Harvest $_.Groups[1].Value }
Set-Content -Path "$langDir\es.cache.json" -Value ($es | ConvertTo-Json -Depth 3 -Compress) -Encoding UTF8
Set-Content -Path "$langDir\es.js" -Value ("window.MC_LANG_PAYLOAD = { code: 'ES', entries: " + ($es | ConvertTo-Json -Depth 3 -Compress) + " };") -Encoding UTF8
$legacyCache = @{}; if (Test-Path "$Root\lang_cache.json") { $rawC = Get-Content "$Root\lang_cache.json" -Raw -Encoding UTF8 | ConvertFrom-Json; if ($rawC) { foreach ($p in $rawC.PSObject.Properties) { $sub = @{}; foreach ($sp in $p.Value.PSObject.Properties) { if ($sp.Value -and $sp.Value -cne $sp.Name) { $sub[$sp.Name] = $sp.Value } }; $legacyCache[$p.Name] = $sub } } }
$codes = @("EN","CA","PT","IT","FR","ZH","HI","AR","RU")
foreach ($code in $codes) {
  $pCacheFile = "$langDir\$($code.ToLower()).cache.json"
  $sub = @{}
  if ($legacyCache.ContainsKey($code)) { foreach ($k in $legacyCache[$code].Keys) { $sub[$k] = $legacyCache[$code][$k] } }
  if (Test-Path $pCacheFile) { $rc = Get-Content $pCacheFile -Raw -Encoding UTF8 | ConvertFrom-Json; if ($rc) { foreach ($sp in $rc.PSObject.Properties) { if ($sp.Value -and $sp.Value -cne $sp.Name) { $sub[$sp.Name] = $sp.Value } } } }
  $dict = [ordered]@{}
  foreach ($k in $es.Keys) {
    $src = $es[$k]
    if ($sub.ContainsKey($src)) { $dict[$k] = $sub[$src] }
    else {
      $segParts = $src -split '(?<=[.!?;:,])\s+'
      if ($segParts.Count -gt 1) {
        $trSegs = $segParts | ForEach-Object { $st = $_.Trim(); if ($sub.ContainsKey($st)) { $sub[$st] } else { $st } }
        $joined = $trSegs -join " "
        $dict[$k] = $joined; $sub[$src] = $joined
      } else { $dict[$k] = $src }
    }
  }
  Set-Content -Path $pCacheFile -Value ($sub | ConvertTo-Json -Depth 3 -Compress) -Encoding UTF8
  Set-Content -Path "$langDir\$($code.ToLower()).js" -Value ("window.MC_LANG_PAYLOAD = { code: '$code', entries: " + ($dict | ConvertTo-Json -Depth 3 -Compress) + " };") -Encoding UTF8
  Write-Host "[$code] COMPILADO -> languages\$($code.ToLower()).js ($($dict.Count) entradas)" -ForegroundColor Green
}
Write-Host "10 PAQUETES INDIVIDUALES (ES..RU) COMPILADOS EN $($sw.Elapsed.TotalSeconds.ToString('N2'))s!" -ForegroundColor Green
