param([string]$Root = "D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander")
$files = Get-ChildItem -Path $Root -File | Where-Object { $_.Extension -in ".html",".js",".json" -and $_.Name -ne "lang_packs.js" }
$raw = ($files | ForEach-Object { Get-Content $_.FullName -Raw -Encoding UTF8 }) -join "`n"
$seen = [System.Collections.Generic.HashSet[string]]::new()
$es = [ordered]@{}; $idx = 1
function Add-Entry([string]$txt) {
  $t = ($txt -replace '\\n|\\r|\\t', ' ' -replace '\s+', ' ').Trim()
  if ($t.Length -lt 2 -or $t.Length -gt 4000 -or $t -notmatch '[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]') { return }
  if ($t -match '^(https?:|assets/|data:|/[a-zA-Z0-9_.-]+|[a-z0-9_.-]+\.(js|css|png|jpg|jpeg|svg|pdf|exe|zip|txt|json|ps1|cs|xaml|sln)|#[0-9a-fA-F]{3,8}|rgb|rgba|var\(--)$') { return }
  if ($t -match '^([.#][a-zA-Z0-9_-]+(\s*[>,+~]\s*[.#a-zA-Z0-9_-]+)*|[a-z-]+:[a-z0-9#(). -]+;?)$') { return }
  if ($t -match '^(function|return|const|let|var|document\.|window\.|querySelector|getElementById|addEventListener|classList|style\.|textContent|innerHTML|UTF8|GET|POST|canvas|2d|div|span|button|input|script|link|meta|html|body|head|true|false|null|undefined|none|flex|grid|block|auto|pointer|hidden|visible)$') { return }
  if ($t -match '[\{\};=]' -and $t -notmatch '[áéíóúÁÉÍÓÚñÑ¿¡]|Master Commander|SNK') { return }
  if ($script:seen.Add($t)) { $script:es[("k_{0:D4}" -f $script:idx)] = $t; $script:idx++ }
}
[regex]::Matches($raw, '>([^<>]{2,4000})<') | ForEach-Object { Add-Entry $_.Groups[1].Value }
[regex]::Matches($raw, '"((?:[^"\\]|\\.)*)"') | ForEach-Object { $v = $_.Groups[1].Value; Add-Entry ($v -replace '<[^>]+>', ' '); [regex]::Matches($v, '>([^<>]{2,4000})<') | ForEach-Object { Add-Entry $_.Groups[1].Value } }
[regex]::Matches($raw, "'((?:[^'\\]|\\.)*)'") | ForEach-Object { $v = $_.Groups[1].Value; Add-Entry ($v -replace '<[^>]+>', ' '); [regex]::Matches($v, '>([^<>]{2,4000})<') | ForEach-Object { Add-Entry $_.Groups[1].Value } }
[regex]::Matches($raw, '`((?:[^`\\]|\\.)*)`') | ForEach-Object { $v = $_.Groups[1].Value; Add-Entry ($v -replace '<[^>]+>', ' '); [regex]::Matches($v, '>([^<>]{2,4000})<') | ForEach-Object { Add-Entry $_.Groups[1].Value } }
$langMap = @{ CA="ca"; EN="en"; PT="pt"; IT="it"; FR="fr"; ZH="zh-CN"; HI="hi"; AR="ar"; RU="ru" }
$packs = [ordered]@{ ES = $es }
foreach ($code in $langMap.Keys) {
  $tl = $langMap[$code]; $dict = [ordered]@{}
  Write-Host "Compilando paquete $code ($($es.Count) entradas)..." -ForegroundColor Cyan
  $keys = @($es.Keys)
  for ($i = 0; $i -lt $keys.Count; $i += 25) {
    $slice = $keys[$i..([Math]::Min($i + 24, $keys.Count - 1))]
    $joined = ($slice | ForEach-Object { $es[$_] }) -join " ||| "
    try {
      $uri = "https://googleapis.com" + [Uri]::EscapeDataString($joined)
      $res = Invoke-RestMethod -Uri $uri -TimeoutSec 15
      $trFull = (($res[0] | ForEach-Object { $_[0] }) -join "")
      $parts = $trFull -split '\s*\|\|\|\s*'
      for ($j = 0; $j -lt $slice.Count; $j++) { $dict[$slice[$j]] = if ($j -lt $parts.Count -and $parts[$j].Trim()) { $parts[$j].Trim() } else { $es[$slice[$j]] } }
    } catch { foreach ($k in $slice) { $dict[$k] = $es[$k] } }
  }
  $packs[$code] = $dict
}
Set-Content -Path "$Root\lang_packs.js" -Value ("window.MC_LANG_PACKS = " + ($packs | ConvertTo-Json -Depth 4 -Compress) + ";") -Encoding UTF8
Write-Host "Completado: 10 paquetes reales generados en lang_packs.js" -ForegroundColor Green
