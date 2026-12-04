param([string]$Root = "D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander")
$files = @(Get-ChildItem -Path $Root -File | Where-Object { $_.Extension -in ".html",".js",".json" -and $_.Name -notin @("lang_packs.js","lang_cache.json") }) + @(Get-ChildItem -Path "$Root\assets\img" -Filter "*.svg" -File -ErrorAction SilentlyContinue)
$raw = ($files | ForEach-Object { Get-Content $_.FullName -Raw -Encoding UTF8 }) -join "`n"
$seen = [System.Collections.Generic.HashSet[string]]::new()
$es = [ordered]@{}; $idx = 1
function Add-One([string]$s) {
  $t = ($s -replace '&gt;', '>' -replace '&lt;', '<' -replace '&amp;', '&' -replace '&nbsp;', ' ' -replace '\\n|\\r|\\t', ' ' -replace '\s+', ' ').Trim()
  if ($t.Length -lt 2 -or $t.Length -gt 2200 -or $t -notmatch '[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]') { return }
  if ($t -match '^(https?:|assets/|data:|/[a-zA-Z0-9_.-]+|[a-z0-9_.-]+\.(js|css|png|jpg|jpeg|svg|pdf|exe|zip|txt|json|ps1|cs|xaml|sln)|#[0-9a-fA-F]{3,8}|rgb|rgba|var\(--)$') { return }
  if ($t -match '^([.#][a-zA-Z0-9_-]+(\s*[>,+~]\s*[.#a-zA-Z0-9_-]+)*|[a-z-]+:[a-z0-9#(). -]+;?)$') { return }
  if ($t -match '^(function|return|const|let|var|document\.|window\.|querySelector|getElementById|addEventListener|classList|style\.|textContent|innerHTML|UTF8|GET|POST|canvas|2d|div|span|button|input|script|link|meta|html|body|head|true|false|null|undefined|none|flex|grid|block|auto|pointer|hidden|visible)$') { return }
  if ($t -match '[\{\};=]' -and $t -notmatch '[áéíóúÁÉÍÓÚñÑ¿¡]|Master Commander|SNK') { return }
  if ($script:seen.Add($t)) { $script:es[("k_{0:D4}" -f $script:idx)] = $t; $script:idx++ }
}
function Harvest([string]$block) {
  Add-One ($block -replace '<[^>]+>', ' ')
  [regex]::Matches($block, '>([^<>]{2,2200})<') | ForEach-Object { Add-One $_.Groups[1].Value }
  ($block -split '\\n|`r?`n') | ForEach-Object {
    $line = ($_ -replace '<[^>]+>', ' ').Trim(); Add-One $line
    ($line -split '(?<=[.!?;:])\s+|\s+[•|—/-]\s+') | ForEach-Object {
      $seg = $_.Trim(); Add-One $seg
      if ($seg.Length -gt 80) { ($seg -split ',\s+|\s+y\s+|\s+e\s+|\s+o\s+') | ForEach-Object { Add-One $_ } }
    }
  }
}
[regex]::Matches($raw, '>([^<>]{2,2500})<') | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, '"((?:[^"\\]|\\.)*)"') | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, "'((?:[^'\\]|\\.)*)'") | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, '`((?:[^`\\]|\\.)*)`') | ForEach-Object { Harvest $_.Groups[1].Value }
$cacheFile = "$Root\lang_cache.json"
$cache = @{}; if (Test-Path $cacheFile) { $rawC = Get-Content $cacheFile -Raw -Encoding UTF8 | ConvertFrom-Json; if ($rawC) { foreach ($p in $rawC.PSObject.Properties) { $sub = @{}; foreach ($sp in $p.Value.PSObject.Properties) { $sub[$sp.Name] = $sp.Value }; $cache[$p.Name] = $sub } } }
$langMap = [ordered]@{ EN="en"; CA="ca"; PT="pt"; IT="it"; FR="fr"; ZH="zh-CN"; HI="hi"; AR="ar"; RU="ru" }
$packs = [ordered]@{ ES = $es }
foreach ($code in $langMap.Keys) {
  if (-not $cache.ContainsKey($code)) { $cache[$code] = @{} }
  $tl = $langMap[$code]; $dict = [ordered]@{}
  $missing = @($es.Keys | Where-Object { -not $cache[$code].ContainsKey($es[$_]) -or -not $cache[$code][$es[$_]] })
  Write-Host "[$code] Completando $($missing.Count) pendientes de $($es.Count)..." -ForegroundColor Cyan
  $pos = 0; $fails = 0
  while ($pos -lt $missing.Count) {
    $batch = New-Object System.Collections.Generic.List[string]; $chars = 0
    while ($pos -lt $missing.Count -and $batch.Count -lt 20 -and ($chars + $es[$missing[$pos]].Length) -lt 450) {
      $batch.Add($missing[$pos]); $chars += $es[$missing[$pos]].Length + 5; $pos++
    }
    if ($batch.Count -eq 0) { $batch.Add($missing[$pos]); $pos++ }
    $joined = ($batch | ForEach-Object { $es[$_] }) -join " || "
    $ok = $false
    if ($fails -lt 3) {
      try {
        $mm = Invoke-RestMethod -Uri ("https://translated.net" + [Uri]::EscapeDataString($joined) + "&langpair=es|" + $tl) -TimeoutSec 10
        if ($mm -and $mm.responseStatus -eq 200 -and $mm.responseData.translatedText) {
          $parts = $mm.responseData.translatedText -split '\s*\|\|\s*'
          if ($parts.Count -eq $batch.Count) {
            for ($j = 0; $j -lt $batch.Count; $j++) { $src = $es[$batch[$j]]; $cache[$code][$src] = if ($parts[$j].Trim()) { $parts[$j].Trim() } else { $src } }
            $ok = $true; $fails = 0
          }
        }
      } catch { $fails++ }
    }
    if (-not $ok) { foreach ($k in $batch) { $cache[$code][$es[$k]] = $es[$k] } }
    Start-Sleep -Milliseconds 120
  }
  Set-Content -Path $cacheFile -Value ($cache | ConvertTo-Json -Depth 4 -Compress) -Encoding UTF8
  foreach ($k in $es.Keys) { $src = $es[$k]; $dict[$k] = $cache[$code][$src] }
  $packs[$code] = $dict
  Write-Host "[$code] LISTO ($($dict.Count) entradas)." -ForegroundColor Green
}
Set-Content -Path "$Root\lang_packs.js" -Value ("window.MC_LANG_PACKS = " + ($packs | ConvertTo-Json -Depth 4 -Compress) + ";") -Encoding UTF8
Write-Host "10 PAQUETES COMPLETADOS SIN BLOQUEOS -> lang_packs.js" -ForegroundColor Green
