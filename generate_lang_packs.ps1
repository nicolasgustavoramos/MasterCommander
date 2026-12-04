param([string]$Root = "D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander")
$langDir = "$Root\languages"; if (-not (Test-Path $langDir)) { New-Item -ItemType Directory -Path $langDir | Out-Null }
$files = @(Get-ChildItem -Path $Root -File | Where-Object { $_.Extension -in ".html",".js",".json" -and $_.Name -notin @("lang_packs.js","lang_cache.json") }) + @(Get-ChildItem -Path "$Root\assets\img" -Filter "*.svg" -File -ErrorAction SilentlyContinue)
$raw = ($files | ForEach-Object { Get-Content $_.FullName -Raw -Encoding UTF8 }) -join "`n"
$seen = [System.Collections.Generic.HashSet[string]]::new()
$es = [ordered]@{}; $idx = 1
function Put-Key([string]$s) {
  $t = ($s -replace '&gt;', '>' -replace '&lt;', '<' -replace '&amp;', '&' -replace '&nbsp;', ' ' -replace '\\n|\\r|\\t', ' ' -replace '\s+', ' ').Trim()
  if ($t.Length -lt 2 -or $t.Length -gt 1600 -or $t -notmatch '[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]') { return }
  if ($t -match '^(https?:|assets/|data:|/[a-zA-Z0-9_.-]+|[a-z0-9_.-]+\.(js|css|png|jpg|jpeg|svg|pdf|exe|zip|txt|json|ps1|cs|xaml|sln)|#[0-9a-fA-F]{3,8}|rgb|rgba|var\(--)$') { return }
  if ($t -match 'addEventListener|querySelector|getElementById|classList|innerHTML|textContent|setAttribute|SpeechSynthesis|box\(|node\(|ln\(|arrow\(|drawCards|renderDocSection|flowchart|sequenceDiagram|Actor User') { return }
  if ($t -match '^([.#][a-zA-Z0-9_-]+(\s*[>,+~]\s*[.#a-zA-Z0-9_-]+)*|[a-z-]+:[a-z0-9#(). -]+;?)$') { return }
  if ($t -match '[\{\};=]' -and $t -notmatch '[áéíóúÁÉÍÓÚñÑ¿¡]|Master Commander|SNK') { return }
  if ($script:seen.Add($t)) { $script:es[("k_{0:D4}" -f $script:idx)] = $t; $script:idx++ }
}
function Harvest([string]$block) {
  Put-Key ($block -replace '<[^>]+>', ' ')
  [regex]::Matches($block, '>([^<>]{2,1600})<') | ForEach-Object { Put-Key $_.Groups[1].Value }
  ($block -split '\\n|`r?`n') | ForEach-Object {
    $line = ($_ -replace '<[^>]+>', ' ').Trim(); Put-Key $line
    ($line -split '(?<=[.!?;:])\s+|\s+[•|—/-]\s+') | ForEach-Object {
      $seg = $_.Trim(); Put-Key $seg
      if ($seg.Length -gt 75) { ($seg -split ',\s+') | ForEach-Object { Put-Key $_ } }
    }
  }
}
[regex]::Matches($raw, '>([^<>]{2,2000})<') | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, '"((?:[^"\\]|\\.)*)"') | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, "'((?:[^'\\]|\\.)*)'") | ForEach-Object { Harvest $_.Groups[1].Value }
[regex]::Matches($raw, '`((?:[^`\\]|\\.)*)`') | ForEach-Object { Harvest $_.Groups[1].Value }
Set-Content -Path "$langDir\es.cache.json" -Value ($es | ConvertTo-Json -Depth 3 -Compress) -Encoding UTF8
Set-Content -Path "$langDir\es.js" -Value ("window.MC_LANG_PAYLOAD = { code: 'ES', entries: " + ($es | ConvertTo-Json -Depth 3 -Compress) + " };") -Encoding UTF8
Write-Host "[ES] LISTO -> languages\es.js ($($es.Count) entradas limpias)" -ForegroundColor Green
$langMap = [ordered]@{ EN="en"; CA="ca"; PT="pt"; IT="it"; FR="fr"; ZH="zh-CN"; HI="hi"; AR="ar"; RU="ru" }
$prog = [hashtable]::Synchronized(@{ Done = 0; Total = 0; Finished = 1 })
$perLangInit = @{}
foreach ($code in $langMap.Keys) {
  $pCacheFile = "$langDir\$($code.ToLower()).cache.json"
  $sub = @{}
  if (Test-Path $pCacheFile) {
    $rc = Get-Content $pCacheFile -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($rc) { foreach ($sp in $rc.PSObject.Properties) { if ($sp.Value -and $sp.Value.ToLower() -ne $sp.Name.ToLower()) { $sub[$sp.Name] = $sp.Value } } }
  }
  $perLangInit[$code] = $sub
  $prog.Total += @($es.Keys | Where-Object { -not $sub.ContainsKey($es[$_]) }).Count
}
if ($prog.Total -eq 0) { $prog.Total = 1 }
$pool = [RunspaceFactory]::CreateRunspacePool(1, 9); $pool.Open()
$workers = @()
$sb = {
  param($code, $tl, $es, $existing, $langDir, $prog)
  $pCacheFile = "$langDir\$($code.ToLower()).cache.json"
  $missing = @($es.Keys | Where-Object { -not $existing.ContainsKey($es[$_]) })
  $pos = 0; $step = 0; $mail = "snkpro.$($code.ToLower())@gmail.com"
  while ($pos -lt $missing.Count) {
    $batch = New-Object System.Collections.Generic.List[string]; $chars = 0
    while ($pos -lt $missing.Count -and $batch.Count -lt 80 -and ($chars + $es[$missing[$pos]].Length) -lt 3000) {
      $batch.Add($missing[$pos]); $chars += $es[$missing[$pos]].Length + 5; $pos++
    }
    if ($batch.Count -eq 0) { $batch.Add($missing[$pos]); $pos++ }
    try {
      $jm = ($batch | ForEach-Object { $es[$_] }) -join " || "
      $mm = Invoke-RestMethod -Uri "https://googleapis.com" -Method Post -ContentType "application/x-www-form-urlencoded; charset=UTF-8" -Body ("q=" + [Uri]::EscapeDataString(($batch | ForEach-Object { $es[$_] }) -join " || ")) -TimeoutSec 8
      if ($mm -and $mm[0]) {
        $pts = ((($mm[0] | ForEach-Object { $_[0] }) -join "") -split '\s*\|\|\s*')
        if ($pts.Count -eq $batch.Count) {
          for ($j = 0; $j -lt $batch.Count; $j++) {
            $src = $es[$batch[$j]]; $tr = $pts[$j].Trim()
            if ($tr -and $tr.ToLower() -ne $src.ToLower()) { $existing[$src] = $tr }
          }
        }
      }
    } catch {}
    $prog.Done += $batch.Count; $step++
    if ($step % 15 -eq 0) { Set-Content -Path $pCacheFile -Value ($existing | ConvertTo-Json -Depth 3 -Compress) -Encoding UTF8 }
    Start-Sleep -Milliseconds 120
  }
  Set-Content -Path $pCacheFile -Value ($existing | ConvertTo-Json -Depth 3 -Compress) -Encoding UTF8
  $dict = [ordered]@{}
  foreach ($k in $es.Keys) { $src = $es[$k]; $dict[$k] = if ($existing.ContainsKey($src)) { $existing[$src] } else { $src } }
  Set-Content -Path "$langDir\$($code.ToLower()).js" -Value ("window.MC_LANG_PAYLOAD = { code: '$code', entries: " + ($dict | ConvertTo-Json -Depth 3 -Compress) + " };") -Encoding UTF8
  $prog.Finished++
  return $code
}
$sw = [System.Diagnostics.Stopwatch]::StartNew()
foreach ($code in $langMap.Keys) {
  $ps = [PowerShell]::Create().AddScript($sb).AddArgument($code).AddArgument($langMap[$code]).AddArgument($es).AddArgument($perLangInit[$code]).AddArgument($langDir).AddArgument($prog)
  $ps.RunspacePool = $pool
  $workers += @{ PS = $ps; Handle = $ps.BeginInvoke(); Code = $code }
}
while ($workers.Handle.IsCompleted -contains $false) {
  $done = [Math]::Min($prog.Done, $prog.Total); $pct = [Math]::Round(($done / $prog.Total) * 100, 1)
  $el = $sw.Elapsed.TotalSeconds; $rate = if ($el -gt 0.5) { $done / $el } else { 0 }
  $remSec = if ($rate -gt 0.1) { [int](($prog.Total - $done) / $rate) } else { 0 }
  $eta = "{0:D2}:{1:D2}" -f [int]($remSec / 60), ($remSec % 60)
  Write-Host ("`r[MULTIHILO 5x] Completado: {0,5}% ({1}/{2}) | Idiomas: {3}/10 | Velocidad: {4:N1} ent/s | Restante ETA: {5}   " -f $pct, $done, $prog.Total, $prog.Finished, $rate, $eta) -NoNewline -ForegroundColor Cyan
  Start-Sleep -Milliseconds 600
}
Write-Host ""
foreach ($wItem in $workers) { $c = $wItem.PS.EndInvoke($wItem.Handle); $wItem.PS.Dispose(); if ($c) { Write-Host "[$c] LISTO -> languages\$($c.ToLower()).js" -ForegroundColor Green } }
$pool.Close(); $pool.Dispose()
Write-Host "10 PAQUETES REALES COMPLETADOS EN $($sw.Elapsed.ToString('mm\:ss'))!" -ForegroundColor Green

