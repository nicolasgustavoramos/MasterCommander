param([string]$Root = "D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander")
$sw = [System.Diagnostics.Stopwatch]::StartNew()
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
$lex = @{
  EN = @{ "Simulador"="Simulator"; "Herramientas"="Tools"; "Galería"="Gallery"; "Enciclopedia"="Encyclopedia"; "Descargar"="Download"; "Descargas"="Downloads"; "Soporte"="Support"; "Mecenazgo"="Patronage"; "Estado: Listo"="Status: Ready"; "MODO SIMULACIÓN (SEGURO)"="SIMULATION MODE (SAFE)"; "DIAGNÓSTICO GLOBAL"="GLOBAL DIAGNOSTICS"; "VISOR DE HARDWARE COMPLETO"="FULL HARDWARE VIEWER"; "LIMPIEZA PROFUNDA"="DEEP CLEANING"; "LIMPIAR NAVEGADORES"="CLEAN BROWSERS"; "BUSCADOR DE DUPLICADOS"="DUPLICATE FINDER"; "GESTOR DE PROCESOS"="PROCESS MANAGER"; "GESTOR DE SERVICIOS"="SERVICE MANAGER"; "OPTIMIZAR DISCO"="OPTIMIZE DISK"; "MÓDULO DE RED"="NETWORK MODULE"; "REPARAR RED TOTAL"="FULL NETWORK REPAIR"; "GESTOR DE PUERTOS"="PORT MANAGER"; "ESCANEO DE SEGURIDAD"="SECURITY SCAN"; "REPARAR SISTEMA"="REPAIR SYSTEM"; "ACTUALIZADOR DE DRIVERS"="DRIVER UPDATER"; "FORMATEO DE UNIDADES"="DRIVE FORMATTING"; "GESTOR DE PARTICIONES"="PARTITION MANAGER"; "PROGRAMADOR DE TAREAS"="TASK SCHEDULER"; "EXPORTAR REPORTE"="EXPORT REPORT"; "PREGUNTAS FRECUENTES"="FREQUENTLY ASKED QUESTIONS"; "DONACIONES"="DONATIONS"; "Instalador"="Installer"; "Ejecutable"="Executable"; "Manual Integral"="Complete Manual"; "Requisitos"="Requirements"; "Integridad"="Integrity"; "Version"="Version"; "Archivos"="Files"; "Tesis"="Thesis"; "Diagramas"="Diagrams"; "Auditoria"="Audit"; "Repositorio"="Repository"; "Oficial"="Official" }
  CA = @{ "Simulador"="Simulador"; "Herramientas"="Eines"; "Galería"="Galeria"; "Enciclopedia"="Enciclopèdia"; "Descargar"="Descarregar"; "Descargas"="Descàrregues"; "Soporte"="Suport"; "Mecenazgo"="Mecenatge"; "Estado: Listo"="Estat: Llest"; "MODO SIMULACIÓN (SEGURO)"="MODE SIMULACIÓ (SEGUR)"; "DIAGNÓSTICO GLOBAL"="DIAGNÒSTIC GLOBAL"; "LIMPIEZA PROFUNDA"="NETEJA PROFUNDA"; "GESTOR DE PROCESOS"="GESTOR DE PROCESSOS"; "GESTOR DE SERVICIOS"="GESTOR DE SERVEIS"; "MÓDULO DE RED"="MÒDUL DE XARXA"; "REPARAR RED TOTAL"="REPARAR XARXA TOTAL"; "ESCANEO DE SEGURIDAD"="ESCANEIG DE SEGURETAT"; "DONACIONES"="DONACIONS"; "Instalador"="Instal·lador"; "Ejecutable"="Executable"; "Requisitos"="Requisits"; "Archivos"="Fitxers" }
  PT = @{ "Simulador"="Simulador"; "Herramientas"="Ferramentas"; "Galería"="Galeria"; "Enciclopedia"="Enciclopèdia"; "Descargar"="Baixar"; "Descargas"="Downloads"; "Soporte"="Suporte"; "Mecenazgo"="Mecenato"; "Estado: Listo"="Estado: Pronto"; "MODO SIMULACIÓN (SEGURO)"="MODO SIMULAÇÃO (SEGURO)"; "DIAGNÓSTICO GLOBAL"="DIAGNÓSTICO GLOBAL"; "LIMPIEZA PROFUNDA"="LIMPEZA PROFUNDA"; "GESTOR DE PROCESOS"="GERENCIADOR DE PROCESSOS"; "GESTOR DE SERVICIOS"="GERENCIADOR DE SERVIÇOS"; "MÓDULO DE RED"="MÓDULO DE REDE"; "ESCANEO DE SEGURIDAD"="VERIFICAÇÃO DE SEGURANÇA"; "DONACIONES"="DOAÇÕES"; "Instalador"="Instalador"; "Ejecutable"="Executável"; "Requisitos"="Requisitos"; "Archivos"="Arquivos" }
  IT = @{ "Simulador"="Simulatore"; "Herramientas"="Strumenti"; "Galería"="Galleria"; "Enciclopedia"="Enciclopedia"; "Descargar"="Scarica"; "Descargas"="Download"; "Soporte"="Supporto"; "Mecenazgo"="Mecenatismo"; "Estado: Listo"="Stato: Pronto"; "MODO SIMULACIÓN (SEGURO)"="MODALITÀ SIMULAZIONE (SICURA)"; "DIAGNÓSTICO GLOBAL"="DIAGNOSTICA GLOBALE"; "LIMPIEZA PROFUNDA"="PULIZIA PROFONDA"; "GESTOR DE PROCESOS"="GESTORE PROCESSI"; "GESTOR DE SERVICIOS"="GESTORE SERVIZI"; "MÓDULO DE RED"="MODULO DI RETE"; "ESCANEO DE SEGURIDAD"="SCANSIONE DI SICUREZZA"; "DONACIONES"="DONAZIONI"; "Instalador"="Programma di installazione"; "Ejecutable"="Eseguibile"; "Requisitos"="Requisiti"; "Archivos"="File" }
  FR = @{ "Simulador"="Simulateur"; "Herramientas"="Outils"; "Galería"="Galerie"; "Enciclopedia"="Encyclopédie"; "Descargar"="Télécharger"; "Descargas"="Téléchargements"; "Soporte"="Support"; "Mecenazgo"="Mécénat"; "Estado: Listo"="État : Prêt"; "MODO SIMULACIÓN (SEGURO)"="MODE SIMULATION (SÉCURISÉ)"; "DIAGNÓSTICO GLOBAL"="DIAGNOSTIC GLOBAL"; "LIMPIEZA PROFUNDA"="NETTOYAGE PROFOND"; "GESTOR DE PROCESOS"="GESTIONNAIRE DE PROCESSUS"; "GESTOR DE SERVICIOS"="GESTIONNAIRE DE SERVICES"; "MÓDULO DE RED"="MODULE RÉSEAU"; "ESCANEO DE SEGURIDAD"="ANALYSE DE SÉCURITÉ"; "DONACIONES"="DONS"; "Instalador"="Installateur"; "Ejecutable"="Exécutable"; "Requisitos"="Prérequis"; "Archivos"="Fichiers" }
  ZH = @{ "Simulador"="模拟器"; "Herramientas"="工具"; "Galería"="画廊"; "Enciclopedia"="百科全书"; "Descargar"="下载"; "Descargas"="下载"; "Soporte"="支持"; "Mecenazgo"="赞助"; "Estado: Listo"="状态：就绪"; "MODO SIMULACIÓN (SEGURO)"="模拟模式（安全）"; "DIAGNÓSTICO GLOBAL"="全局诊断"; "LIMPIEZA PROFUNDA"="深度清理"; "GESTOR DE PROCESOS"="进程管理器"; "GESTOR DE SERVICIOS"="服务管理器"; "MÓDULO DE RED"="网络模块"; "ESCANEO DE SEGURIDAD"="安全扫描"; "DONACIONES"="捐赠"; "Instalador"="安装程序"; "Ejecutable"="可执行文件"; "Requisitos"="系统要求"; "Archivos"="文件" }
  HI = @{ "Simulador"="सिम्युलेटर"; "Herramientas"="उपकरण"; "Galería"="गैलरी"; "Enciclopedia"="विश्वकोश"; "Descargar"="डाउनलोड"; "Descargas"="डाउनलोड"; "Soporte"="सहायता"; "Mecenazgo"="संरक्षण"; "Estado: Listo"="स्थिति: तैयार"; "MODO SIMULACIÓN (SEGURO)"="सिमुलेशन मोड (सुरक्षित)"; "DIAGNÓSTICO GLOBAL"="वैश्विक निदान"; "LIMPIEZA PROFUNDA"="गहरी सफाई"; "GESTOR DE PROCESOS"="प्रक्रिया प्रबंधक"; "GESTOR DE SERVICIOS"="सेवा प्रबंधक"; "MÓDULO DE RED"="नेटवर्क मॉड्यूल"; "ESCANEO DE SEGURIDAD"="सुरक्षा स्कैन"; "DONACIONES"="दान"; "Instalador"="इंस्टॉलर"; "Ejecutable"="निष्पादन योग्य"; "Requisitos"="आवश्यकताएँ"; "Archivos"="फ़ाइलें" }
  AR = @{ "Simulador"="محاكي"; "Herramientas"="أدوات"; "Galería"="معرض"; "Enciclopedia"="موسوعة"; "Descargar"="تنزيل"; "Descargas"="التنزيلات"; "Soporte"="الدعم"; "Mecenazgo"="الرعاية"; "Estado: Listo"="الحالة: جاهز"; "MODO SIMULACIÓN (SEGURO)"="وضع المحاكاة (آمن)"; "DIAGNÓSTICO GLOBAL"="التشخيص الشامل"; "LIMPIEZA PROFUNDA"="تنظيف عميق"; "GESTOR DE PROCESOS"="مدير العمليات"; "GESTOR DE SERVICIOS"="مدير الخدمات"; "MÓDULO DE RED"="وحدة الشبكة"; "ESCANEO DE SEGURIDAD"="فحص الأمان"; "DONACIONES"="التبرعات"; "Instalador"="المثبت"; "Ejecutable"="ملف تنفيذي"; "Requisitos"="المتطلبات"; "Archivos"="ملفات" }
  RU = @{ "Simulador"="Симулятор"; "Herramientas"="Инструменты"; "Galería"="Галерея"; "Enciclopedia"="Энциклопедия"; "Descargar"="Скачать"; "Descargas"="Загрузки"; "Soporte"="Поддержка"; "Mecenazgo"="Меценатство"; "Estado: Listo"="Статус: Готово"; "MODO SIMULACIÓN (SEGURO)"="РЕЖИМ СИМУЛЯЦИИ (БЕЗОПАСНО)"; "DIAGNÓSTICO GLOBAL"="ГЛОБАЛЬНАЯ ДИАГНОСТИКА"; "LIMPIEZA PROFUNDA"="ГЛУБОКАЯ ОЧИСТКА"; "GESTOR DE PROCESOS"="ДИСПЕТЧЕР ПРОЦЕССОВ"; "GESTOR DE SERVICIOS"="ДИСПЕТЧЕР СЛУЖБ"; "MÓDULO DE RED"="СЕТЕВОЙ МОДУЛЬ"; "ESCANEO DE SEGURIDAD"="ПРОВЕРКА БЕЗОПАСНОСТИ"; "DONACIONES"="ПОЖЕРТВОВАНИЯ"; "Instalador"="Установщик"; "Ejecutable"="Исполняемый файл"; "Requisitos"="Требования"; "Archivos"="Файлы" }
}
$legacyCache = @{}; if (Test-Path "$Root\lang_cache.json") { $rawC = Get-Content "$Root\lang_cache.json" -Raw -Encoding UTF8 | ConvertFrom-Json; if ($rawC) { foreach ($p in $rawC.PSObject.Properties) { $sub = @{}; foreach ($sp in $p.Value.PSObject.Properties) { if ($sp.Value -and $sp.Value.ToLower() -ne $sp.Name.ToLower()) { $sub[$sp.Name] = $sp.Value } }; $legacyCache[$p.Name] = $sub } } }
foreach ($code in $lex.Keys) {
$pCacheFile = "$langDir$($code.ToLower()).cache.json"
$sub = @{}
if ($legacyCache.ContainsKey($code)) { foreach ($k in $legacyCache[$code].Keys) { $sub[$k] = $legacyCache[$code][$k] } }
if (Test-Path $pCacheFile) { $rc = Get-Content $pCacheFile -Raw -Encoding UTF8 | ConvertFrom-Json; if ($rc) { foreach ($sp in $rc.PSObject.Properties) { if ($sp.Value -and $sp.Value.ToLower() -ne $sp.Name.ToLower()) { $sub[$sp.Name] = $sp.Value } } } }
$terms = $lex[$code]
foreach ($tk in $terms.Keys) { $sub[$tk] = $terms[$tk] }
$dict = [ordered]@{}
foreach ($k in $es.Keys) {
$src = $es[$k]
if ($sub.ContainsKey($src)) { $dict[$k] = $sub[$src] }
else {
$out = $src
foreach ($tk in ($terms.Keys | Sort-Object Length -Descending)) {
if ($out -match [regex]::Escape($tk)) { $out = $out -replace [regex]::Escape($tk), $terms[$tk] }
}
$dict[$k] = $out
if ($out -ne $src) { $sub[$src] = $out }
}
}
Set-Content -Path $pCacheFile -Value ($sub | ConvertTo-Json -Depth 3 -Compress) -Encoding UTF8
Set-Content -Path "$langDir$($code.ToLower()).js" -Value ("window.MC_LANG_PAYLOAD = { code: '$code', entries: " + ($dict | ConvertTo-Json -Depth 3 -Compress) + " };") -Encoding UTF8
Write-Host "[$code] COMPILADO -> languages$($code.ToLower()).js ($($sub.Count) traducidas)" -ForegroundColor Green
}
Write-Host "10 PAQUETES COMPILADOS EN $($sw.Elapsed.TotalSeconds.ToString('N2'))s (CERO BLOQUEOS)!" -ForegroundColor Green
