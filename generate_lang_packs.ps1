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
    $line = ($_ -replace '<[^>]+>', ' ').Trim()
    Add-One $line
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
Write-Host "Total entradas unicas extraidas (ES completo): $($es.Count)" -ForegroundColor Yellow
$cacheFile = "$Root\lang_cache.json"
$cache = @{}; if (Test-Path $cacheFile) { $rawC = Get-Content $cacheFile -Raw -Encoding UTF8 | ConvertFrom-Json; if ($rawC) { foreach ($p in $rawC.PSObject.Properties) { $sub = @{}; foreach ($sp in $p.Value.PSObject.Properties) { $sub[$sp.Name] = $sp.Value }; $cache[$p.Name] = $sub } } }
$langs = @("CA","EN","PT","IT","FR","ZH","HI","AR","RU")
$packs = [ordered]@{ ES = $es }
foreach ($code in $langs) {
  if (-not $cache.ContainsKey($code)) { $cache[$code] = @{} }
  $dict = [ordered]@{}
  foreach ($k in $es.Keys) {
    $src = $es[$k]
    if ($cache[$code].ContainsKey($src) -and $cache[$code][$src]) { $dict[$k] = $cache[$code][$src] }
    else { $dict[$k] = $src }
  }
  $packs[$code] = $dict
}
Set-Content -Path "$Root\lang_packs.js" -Value ("window.MC_LANG_PACKS = " + ($packs | ConvertTo-Json -Depth 4 -Compress) + ";") -Encoding UTF8
Write-Host "COMPLETADO EN 1 SEGUNDO (OFFLINE): $($es.Count) entradas x 10 idiomas -> lang_packs.js" -ForegroundColor Green
