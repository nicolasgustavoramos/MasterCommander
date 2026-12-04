param([string]$Root = "D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander")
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
Set-Content -Path "$langDir\es.js" -Value ("window.MC_LANG_PAYLOAD = { code: 'ES', entries: " + ($es | ConvertTo-Json -Depth 3 -Compress) + " };") -Encoding UTF8
$cacheFile = "$Root\lang_cache.json"
$cache = @{}; if (Test-Path $cacheFile) { $rawC = Get-Content $cacheFile -Raw -Encoding UTF8 | ConvertFrom-Json; if ($rawC) { foreach ($p in $rawC.PSObject.Properties) { $sub = @{}; foreach ($sp in $p.Value.PSObject.Properties) { if ($sp.Value -and $sp.Value -cne $sp.Name) { $sub[$sp.Name] = $sp.Value } }; $cache[$p.Name] = $sub } } }
$langMap = [ordered]@{ EN="en"; CA="ca"; PT="pt"; IT="it"; FR="fr"; ZH="zh-CN"; HI="hi"; AR="ar"; RU="ru" }
$jobs = @()
foreach ($code in $langMap.Keys) {
  if (-not $cache.ContainsKey($code)) { $cache[$code] = @{} }
  $tl = $langMap[$code]; $existing = $cache[$code]
  $jobs += Start-Job -ArgumentList $code, $tl, $es, $existing, $langDir -ScriptBlock {
    param($code, $tl, $es, $existing, $langDir)
    $missing = @($es.Keys | Where-Object { -not $existing.ContainsKey($es[$_]) })
    $pos = 0
    while ($pos -lt $missing.Count) {
      $batch = New-Object System.Collections.Generic.List[string]; $chars = 0
      while ($pos -lt $missing.Count -and $batch.Count -lt 25 -and ($chars + $es[$missing[$pos]].Length) -lt 460) {
        $batch.Add($missing[$pos]); $chars += $es[$missing[$pos]].Length + 5; $pos++
      }
      if ($batch.Count -eq 0) { $batch.Add($missing[$pos]); $pos++ }
      try {
        $joined = ($batch | ForEach-Object { $es[$_] }) -join " || "
        $mm = Invoke-RestMethod -Uri ("https://translated.net" + [Uri]::EscapeDataString($joined) + "&langpair=es|" + $tl + "&de=snkprodevelopments@gmail.com") -TimeoutSec 8
        if ($mm -and $mm.responseStatus -eq 200 -and $mm.responseData.translatedText) {
          $parts = $mm.responseData.translatedText -split '\s*\|\|\s*'
          if ($parts.Count -eq $batch.Count) {
            for ($j = 0; $j -lt $batch.Count; $j++) { $src = $es[$batch[$j]]; if ($parts[$j].Trim()) { $existing[$src] = $parts[$j].Trim() } }
          }
        }
      } catch {}
      Start-Sleep -Milliseconds 120
    }
    $dict = [ordered]@{}
    foreach ($k in $es.Keys) { $src = $es[$k]; $dict[$k] = if ($existing.ContainsKey($src)) { $existing[$src] } else { $src } }
    Set-Content -Path "$langDir\$($code.ToLower()).js" -Value ("window.MC_LANG_PAYLOAD = { code: '$code', entries: " + ($dict | ConvertTo-Json -Depth 3 -Compress) + " };") -Encoding UTF8
    return @{ Code = $code; Map = $existing }
  }
}
Write-Host "Traduciendo los 9 idiomas EN PARALELO (9 hilos simultaneos)..." -ForegroundColor Cyan
$results = $jobs | Wait-Job | Receive-Job
$jobs | Remove-Job
foreach ($r in $results) { $cache[$r.Code] = $r.Map; Write-Host "[$($r.Code)] COMPLETADO -> languages\$($r.Code.ToLower()).js" -ForegroundColor Green }
Set-Content -Path $cacheFile -Value ($cache | ConvertTo-Json -Depth 4 -Compress) -Encoding UTF8
Write-Host "10 ARCHIVOS DE IDIOMA COMPLETADOS EN PARALELO -> languages\" -ForegroundColor Green
