window.MC_BUILD_UI = function () {
  var host = window.location.hostname || "";
  var owner = host.indexOf(".github.io") !== -1 ? host.split(".")[0] : "nicolasgustavoramos";
  var repo = "MasterCommander";
  
  var s = String.fromCharCode(47);
  var ghBase = "https:" + s + s + "github.com" + s + owner + s + repo;
  var dlBase = ghBase + s + "releases" + s + "latest" + s + "download";
  var setupBtn = document.querySelector("#descargas a.btn-primary");
  var secBtns = document.querySelectorAll("#descargas a.btn-secondary");
  if (setupBtn) setupBtn.href = dlBase + s + "MasterCommander_Setup_v1.0.0_x64.exe";
  if (secBtns[0]) secBtns[0].href = dlBase + s + "MasterCommander_v1.0.0_Portable_x64.zip";
  if (secBtns[1]) secBtns[1].href = dlBase + s + "MasterCommander.exe";
  var shaLinks = document.querySelectorAll(".sha-row a");
  if (shaLinks[0]) shaLinks[0].href = dlBase + s + "SHA256SUMS.txt";
  if (shaLinks[1]) shaLinks[1].href = ghBase + s + "releases";
  var simMount = document.getElementById("simulador-mount");
  if (simMount) {
    var btns = [
      ["H", "▾ 1. DIAGNÓSTICO Y EVALUACIÓN"], ["autopiloto", "⚡ AUTO PILOTO ⚡", "sim-btn-warn"], ["diagnostico", "DIAGNÓSTICO GLOBAL"], ["hardware", "VISOR DE HARDWARE COMPLETO"], ["ping", "ESTADO DE CONEXIÓN Y PING"], ["speedtest", "TEST DE VELOCIDAD"], ["battery", "REPORTE DE BATERÍA"],
      ["H", "▾ 2. RESPALDO Y RESTAURACIÓN"], ["restauraciones", "GESTOR DE RESTAURACIONES"], ["backup_reg", "BACK UP DE REGISTROS"], ["backups_dir", "/BACKUPS"], ["recuperador", "RECUPERADOR DE ARCHIVOS"],
      ["H", "▾ 3. LIMPIEZA Y SANEAMIENTO"], ["limpieza", "LIMPIEZA PROFUNDA"], ["caches", "LIMPIAR CACHÉS OCULTAS"], ["navegadores", "LIMPIAR NAVEGADORES"], ["duplicados", "BUSCADOR DE DUPLICADOS"], ["desinstalador", "DESINSTALADOR DE PROGRAMAS"], ["bloatware", "ELIMINADOR DE BLOATWARE"],
      ["H", "▾ 4. CONTROL Y OPTIMIZACIÓN"], ["procesos", "GESTOR DE PROCESOS"], ["servicios", "GESTOR DE SERVICIOS"], ["inicio", "GESTOR DE INICIO / TAREAS"], ["analizador_inicio", "ANALIZADOR DE INICIO"], ["optimizar", "OPTIMIZAR DISCO (SSD/HDD)"],
      ["H", "▾ 5. RED, SEGURIDAD Y REPARACIÓN"], ["modulo_red", "MÓDULO DE RED"], ["reparar_red", "REPARAR RED TOTAL"], ["traceroute", "TRAZADOR DE RUTAS"], ["puertos", "GESTOR DE PUERTOS"], ["seguridad", "ESCANEO DE SEGURIDAD"], ["auditor", "AUDITOR FIREWALL / UPDATES"], ["reparar_sfc", "REPARAR SISTEMA (SFC)"], ["drivers", "ACTUALIZADOR DE DRIVERS"], ["cazador", "CAZADOR DE ARCHIVOS"],
      ["D", "▾ 6. HERRAMIENTAS DE DISCO (PELIGRO)"], ["formateo", "FORMATEO DE UNIDADES", "sim-btn-danger"], ["particiones", "GESTOR DE PARTICIONES", "sim-btn-danger"],
      ["H", "▾ 7. AUTOMATIZACIÓN Y REPORTES"], ["programador", "PROGRAMADOR DE TAREAS"], ["exportar", "EXPORTAR REPORTE (TXT/PDF)"], ["historial", "HISTORIAL DE REPORTES"], ["logs_dir", "/LOGS"], ["masterlog", "VISOR MASTERLOG (AUDITORÍA)"], ["faq", "PREGUNTAS FRECUENTES (410)"], ["disclaimer", "TÉRMINOS LEGALES / DISCLAIMER"]
    ];
    var sideHtml = btns.map(function (b) {
      if (b[0] === "H") return '<div class="sim-sec-title">' + b[1] + '</div>';
      if (b[0] === "D") return '<div class="sim-sec-title sim-danger-title">' + b[1] + '</div>';
      return '<button type="button" class="sim-btn ' + (b[2] || '') + '" data-action="' + b[0] + '">' + b[1] + '</button>';
    }).join("") + '<label class="sim-safe-check"><input type="checkbox" id="sim-safe-mode" checked /><span>MODO SIMULACIÓN (SEGURO)</span></label>';
    simMount.innerHTML =
      '<div class="section-header"><span class="section-kicker">// CONSOLA CENTRAL EN VIVO</span><h2>Simulador Interactivo de Ventana Principal</h2><p>Identico a MainWindow.xaml: 33 herramientas, 13 controles inferiores y 6 Skins.</p></div>' +
      '<div class="wpf-window-mockup" id="wpf-sim-window" data-wpf-skin="cypher">' +
        '<div class="wpf-topbar"><div class="wpf-title-group"><img src="assets/img/logo_mc.png" alt="MC" class="wpf-win-icon" /><span>MASTER COMMANDER v1.0.0</span></div>' +
        '<div class="wpf-hud-metrics"><span id="sim-cpu">CPU: 14%</span><span id="sim-ram">RAM: 42%</span><span id="sim-net">NET: ↓ 1.2 MB/s | ↑ 0.3 MB/s</span><span id="sim-temp">TEMP: 46°C</span><span id="sim-bat">BAT: 100%</span><span id="sim-fps">FPS: 60</span><span id="sim-clock">12:00:00</span></div>' +
        '<div class="wpf-win-controls"><button type="button">_</button><button type="button" id="sim-max-btn">□</button><button type="button">X</button></div></div>' +
        '<div class="wpf-body"><aside class="wpf-sidebar">' + sideHtml + '</aside>' +
        '<div class="wpf-console-wrap"><div class="wpf-console-output" id="sim-console-output"><p class="c-accent"><strong>&gt; Master Commander v1.0.0.</strong></p><p class="c-muted">&gt; Desarrollado por SNK PRO Developments. 2026.</p><p class="c-muted">&gt; Haz clic en cualquiera de las 33 herramientas o botones inferiores...</p></div><button type="button" class="wpf-clear-btn" id="sim-clear-btn" title="Limpiar consola">🗑</button></div></div>' +
        '<div class="wpf-statusbar"><span id="sim-status-text">Estado: Listo</span><div class="wpf-progress-track"><div class="wpf-progress-fill" id="sim-progress-bar"></div></div></div>' +
        '<div class="wpf-bottombar"><div class="wpf-bottom-left">' +
          '<button type="button" class="sim-tool-btn" data-action="widgets" title="Widgets HUD">🎛️</button>' +
          '<button type="button" class="sim-tool-btn" data-action="soporte" title="Soporte Tecnico">🔧</button>' +
          '<button type="button" class="sim-tool-btn" data-action="manual_pdf" title="Manual Integral PDF">📖</button>' +
          '<button type="button" class="sim-tool-btn" data-action="guia" title="Guia Interactiva 18 Modulos">🧭</button>' +
          '<button type="button" class="sim-tool-btn" data-action="idioma_sim" title="10 Idiomas en vivo"><img src="assets/flags/flag_es.png" class="flag-img" style="margin:0"/></button>' +
          '<button type="button" class="sim-tool-btn" data-action="leeme" title="Manual LEEME">ⓘ</button>' +
          '<button type="button" class="sim-tool-btn" data-action="update" title="Buscar Actualizaciones">⬇</button>' +
          '<button type="button" class="sim-tool-btn" data-action="config" title="Personalizar Menu y Tareas">⚙️</button>' +
          '<button type="button" class="sim-tool-btn" data-action="consolas" title="Consolas CMD/PowerShell">🖥️</button>' +
          '<span class="wpf-copy">SNK PRO Developments 2026</span></div>' +
          '<div class="wpf-bottom-right"><span class="skin-label">🎨 SKINS:</span>' +
          '<button type="button" class="skin-chip active" data-skin="cypher">Cypher</button><button type="button" class="skin-chip" data-skin="deepblue">DeepBlue</button><button type="button" class="skin-chip" data-skin="amber">Amber</button><button type="button" class="skin-chip" data-skin="fux">Fux</button><button type="button" class="skin-chip" data-skin="light">Light</button><button type="button" class="skin-chip" data-skin="ultra">Ultra</button>' +
          '<button type="button" class="sim-tool-btn" id="sim-vesna-btn" title="Voz Vesna">🤖</button>' +
          '<button type="button" class="sim-tool-btn" data-action="tutorial" title="Tutorial">?</button>' +
          '<button type="button" class="sim-tool-btn danger" data-action="donaciones" title="Donaciones">DONACIONES</button>' +
        '</div></div></div>';
  }
  var encMount = document.getElementById("enciclopedia-mount");
  if (encMount) {
    var nl = String.fromCharCode(10);
    var d1 = ["flowchart TD", "Setup[MasterCommander_Setup_v1.0.0_x64.exe] --> App[MasterCommander.exe .NET 9 WPF]", "Setup --> Uninst[Uninstall_MasterCommander.exe]", "App --> Welcome[WelcomeWindow + Video + Legal]", "Welcome --> Guide[QuickGuideWindow 18 Modulos]", "Guide --> Main[MainWindow 33 Herramientas]", "Main --> Forense[FileRecovery MFT + Carving]", "Main --> Voice[Vesna Sherpa-ONNX 10 Idiomas]"].join(nl);
    var d2 = ["sequenceDiagram", "actor User", "User->>MainWindow: Clic en Modulo", "alt Modo Simulacion ON", "MainWindow-->>User: Vista previa sin cambios", "else Modo Real ON", "MainWindow->>Semaphore: AdquirirTurno", "MainWindow->>PowerShell: EncodedCommand Base64", "PowerShell-->>MainWindow: Telemetria en vivo", "MainWindow->>Vesna: Sintesis Vocal Offline", "end"].join(nl);
    var d3 = ["flowchart LR", "Disk[PhysicalDriveX Raw I/O] --> Recycle[Papelera $I]", "Disk --> MFT[Registros FILE0 NTFS]", "Disk --> Carving[25+ Firmas Magicas]", "Recycle --> Mem[Preview en Memoria]", "MFT --> Mem", "Carving --> Mem", "Mem --> Safe[Restauracion en Unidad Segura]"].join(nl);
    var d4 = ["flowchart TD", "Guard[Capas de Seguridad] --> UAC[Auto-Elevacion UAC]", "Guard --> B64[PowerShell Base64 Anti-Inyeccion]", "Guard --> AntiBSOD[Escudo Procesos/Servicios Criticos]", "Guard --> SysDrive[Bloqueo Formateo Unidad Sistema]", "Guard --> Obf[Obfuscar Release x64]"].join(nl);

    encMount.innerHTML =
      '<div class="section-header"><span class="section-kicker">// AUDITORIA FORENSE DEL 100% DE LOS 52 ARCHIVOS</span><h2>Enciclopedia Tecnica, Codigo Fuente y Arquitectura</h2><p>Explora el arbol completo de los 3 proyectos, tesis, manual operativo, 4 diagramas de arquitectura y auditoria.</p></div>' +
      '<div class="encyclopedia-search-bar"><span class="search-icon">🔍</span><input type="search" id="global-search-input" placeholder="Buscar archivo, clase, metodo, comando Win32 o caracteristica..." /><span id="search-results-count">52 archivos indexados</span></div>' +
      '<div class="enc-tabs"><button type="button" class="enc-tab active" data-tab="tab-tree">📁 52 Archivos y Sinopsis</button><button type="button" class="enc-tab" data-tab="tab-tesis">📘 Tesis y FODA</button><button type="button" class="enc-tab" data-tab="tab-manual">📖 Manual Integral</button><button type="button" class="enc-tab" data-tab="tab-diagrams">🔀 Diagramas de Arquitectura</button><button type="button" class="enc-tab" data-tab="tab-audit">🛡️ Auditoria Forense</button></div>' +
      '<div id="tab-tree" class="enc-panel active"><div class="code-explorer-layout"><div class="file-tree-pane"><div class="pane-header">SOLUCION COMPLETA (52 ARCHIVOS)</div><div id="project-file-tree" class="tree-list"></div></div><div class="file-detail-pane" id="file-detail-viewer"></div></div></div>' +
      '<div id="tab-tesis" class="enc-panel"><div id="tesis-content-container" class="doc-grid"></div></div>' +
      '<div id="tab-manual" class="enc-panel"><div id="manual-content-container" class="doc-grid"></div></div>' +
      '<div id="tab-diagrams" class="enc-panel"><div class="diagrams-grid">' +
        '<div class="diagram-card"><h3>1. Arquitectura Global del Ecosistema</h3><div class="mermaid">' + d1 + '</div></div>' +
        '<div class="diagram-card"><h3>2. Flujo de Ejecucion Segura y Turnos</h3><div class="mermaid">' + d2 + '</div></div>' +
        '<div class="diagram-card"><h3>3. Pipeline Forense MFT + File Carving</h3><div class="mermaid">' + d3 + '</div></div>' +
        '<div class="diagram-card"><h3>4. Capas de Blindaje y Seguridad Nativa</h3><div class="mermaid">' + d4 + '</div></div>' +
      '</div></div>' +
      '<div id="tab-audit" class="enc-panel"><div id="audit-content-container" class="doc-grid"></div></div>';
  }

  var footMount = document.getElementById("footer-mount");
  if (footMount) {
    footMount.innerHTML = '<div class="container footer-grid"><div class="footer-brand"><img src="assets/img/logo.png" alt="SNK" class="footer-snk-logo" /><div><strong>SNK Pro Developments © 2026</strong><p>Ingenieria de Software Nativo para Windows • Master Commander v1.0.0</p></div></div><div class="footer-links"><a href="' + ghBase + '" target="_blank">Repositorio GitHub</a><a href="' + ghBase + s + 'releases" target="_blank">Releases Oficiales</a><a href="' + ghBase + s + 'issues" target="_blank">Soporte e Issues</a><a href="https://github.com/nicolasgustavoramos/MasterCommander/discussions" target="_blank">Foro y Discussions</a></div></div>';
  }
};






