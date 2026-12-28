window.MC_DATA_UI = {
  arsenalSections: [
    {
      tag: "SECCIÓN 01 // TELEMETRÍA Y EVALUACIÓN",
      title: "1. Diagnóstico y Evaluación Inicial",
      desc: "Auditoría integral del estado de salud de almacenamiento, red, sensores térmicos y batería en segundos.",
      tools: [
        "⚡ Auto-Piloto: Secuencia automática de 5 fases con cálculo real de espacio liberado.",
        "Diagnóstico Global: Discos, SMART, RAM, Uptime, Defender, Firewall y latencia.",
        "Visor de Hardware Completo: 8 categorías WMI/CIM (CPU, RAM Slots, GPU, TPM, BIOS).",
        "Estado de Conexión y Ping: Latencia min/avg/max, Jitter, pérdida de paquetes e IP pública.",
        "Test de Velocidad: Medición real en memoria de bajada/subida contra Cloudflare Edge.",
        "Reporte de Batería: Capacidad diseño vs actual (mWh), ciclos de carga y desgaste."
      ]
    },
    {
      tag: "SECCIÓN 02 // CONTINUIDAD Y RESCATE FORENSE",
      title: "2. Respaldo Preventivo y Forense",
      desc: "Protección preventiva del Registro de Windows, puntos VSS y motor forense de recuperación de archivos.",
      tools: [
        "Gestor de Restauraciones: Puntos VSS sin límite de 24h y ajuste de cuota en disco.",
        "Back Up de Registros: Exportación e importación segura de ramas HKLM, HKCU, HKCR y HKU.",
        "Recuperador Forense de Archivos: Análisis de Papelera ($I), MFT NTFS y File Carving raw por firmas mágicas."
      ]
    },
    {
      tag: "SECCIÓN 03 // SANEAMIENTO PROFUNDO",
      title: "3. Limpieza y Saneamiento",
      desc: "Eliminación segura de basura acumulada, duplicados binarios MD5, programas rebeldes y bloatware UWP.",
      tools: [
        "Limpieza Profunda: Temporales de usuario/sistema, Papelera e hibernación (hiberfil.sys).",
        "Limpiar Cachés Ocultas: Purga de thumbcache_*.db, iconcache_*.db y caché DNS.",
        "Limpiar Navegadores: Limpieza multi-perfil en Chrome, Edge, Brave, Opera, Vivaldi y Firefox.",
        "Buscador de Duplicados: Agrupación por tamaño + hash MD5 preservando el original.",
        "Desinstalador + Destrucción Forzada: Elimina instaladores corruptos, procesos, carpetas y registro.",
        "Eliminador de Bloatware: Purga apps preinstaladas protegiendo componentes críticos."
      ]
    },
    {
      tag: "SECCIÓN 04 // CONTROL EN TIEMPO REAL",
      title: "4. Control y Optimización",
      desc: "Gobierno absoluto sobre procesos activos, servicios de Windows, arranque y medios de almacenamiento.",
      tools: [
        "Gestor de Procesos: Consumo de RAM, hilos y terminación de árbol con escudo anti-BSOD.",
        "Gestor de Servicios: Inicio, reinicio y cambio de modo (Automático/Manual/Deshabilitado).",
        "Gestor y Analizador de Inicio: Audita claves Run, StartupApproved, tareas y servicios de terceros.",
        "Optimizador de Disco: TRIM en NVMe/SSD, desfragmentación en HDD y motor propio para FAT32/exFAT."
      ]
    },
    {
      tag: "SECCIÓN 05 // DEFENSA Y CONECTIVIDAD",
      title: "5. Red, Seguridad y Reparación",
      desc: "Herramientas avanzadas de diagnóstico de red, inspección de puertos, seguridad antimalware e integridad.",
      tools: [
        "Módulo de Red y Reparar Red Total: Reset Winsock/TCP-IP y perfiles DNS...",
        "Trazador de Rutas: Análisis salto a salto...",
        "Gestor de Puertos: Sockets TCP/UDP, firmas Authenticode...",
        "Escaneo de Seguridad y Auditor: Defender/antivirus activo...",
        "Reparar Sistema (SFC / DISM) y Actualizador de Drivers..."
      ]
    },
    {
      tag: "SECCIÓN 06 // INGENIERÍA DE ALMACENAMIENTO",
      title: "6. Herramientas de Disco (Protegidas)",
      desc: "Administración de volúmenes y particiones con doble confirmación...",
      tools: [
        "Formateo Seguro de Unidades: NTFS, exFAT y FAT32...",
        "Gestor de Particiones: Gráfico circular vectorial..."
      ]
    },
    {
      tag: "SECCIÓN 07 // IA VOCAL, AUTOMATIZACIÓN Y PDF",
      title: "7. Automatización, Reportes y Vesna AI",
      desc: "Productividad desatendida, exportación documental ejecutiva y accesibilidad...",
      tools: [
        "Asistente de Voz Vesna (Sherpa-ONNX)...",
        "Programador de Tareas: Tareas silenciosas (--silent)...",
        "Exportación Ejecutiva PDF (QuestPDF)...",
        "3 Widgets HUD Flotantes y 10 Idiomas..."
      ]
    }
  ],
  screenshots: [
    { id: "screen-main", src: "assets/img/screen_main.svg", title: "Consola Principal Cypher Matrix HUD", desc: "Ventana principal con telemetría en vivo (CPU, RAM, NET, TEMP, BAT, FPS, Reloj) y 33 herramientas." },
    { id: "screen-welcome", src: "assets/img/screen_welcome.svg", title: "Pantalla de Bienvenida Multimedia y Términos Legales", desc: "Onboarding inmersivo con vídeo animado, lluvia Matrix y lectura por voz Vesna AI." },
    { id: "screen-recovery", src: "assets/img/screen_recovery.svg", title: "Recuperador Forense de Archivos (MFT + File Carving)", desc: "Escaneo de Papelera ($I), registros eliminados NTFS y sectores físicos raw." },
    { id: "screen-partitions", src: "assets/img/screen_partitions.svg", title: "Gestor de Particiones con Gráfico Circular y Cola Segura", desc: "Visualización proporcional del disco, tiradores arrastrables y cola transaccional." },
    { id: "screen-ports", src: "assets/img/screen_ports.svg", title: "Gestor de Puertos y Mapa de Topología de Red", desc: "Inspección TCP/UDP, firmas Authenticode, diagrama de 4 nodos y bloqueo en Firewall." },
    { id: "screen-widgets", src: "assets/img/screen_widgets.svg", title: "Ecosistema de Widgets HUD Flotantes (Anillos, Barra y ECG)", desc: "Tres monitores de escritorio siempre visibles con métricas en tiempo real." }
  ],
  tesisCards: [
    { title: "Objetivo Central del Ejecutable", items: ["Unificar en una consola nativa x64 (.NET 9 WPF / C# / Win32 / WMI / Unsafe I/O) 33 utilidades críticas de mantenimiento, diagnóstico, seguridad, forense y telemetría.", "Eliminar la fragmentación de herramientas dispersas en Windows 10 y Windows 11 sin telemetría externa."] },
    { title: "Propuesta de Valor Diferencial", items: ["100 % Offline-First: Tanto el motor de diagnóstico como la síntesis vocal neuronal Vesna (Sherpa-ONNX) operan localmente sin Internet.", "Seguridad por Diseño: Modo Simulación activado por defecto y comandos PowerShell codificados en Base64."] },
    { title: "Análisis FODA Técnico-Funcional", items: ["Fortalezas: Rendimiento nativo x64 DirectX, acceso raw a sectores físicos (unsafe), ofuscación Obfuscar y ciclo Setup + App + Uninstaller.", "Oportunidades: Distribución en GitHub Pages con simulador interactivo y soporte global en 10 idiomas."] },
    { title: "Requisitos Técnicos del Sistema", items: ["Windows 10 (1809+) o Windows 11 x64 — Runtime .NET 9.0 x64 y Sherpa-ONNX autocontenidos (~350 MB libres).", "Cuenta de Administrador (auto-elevación UAC integrada)."] }
  ],
  manualCards: [
    { title: "1. Instalación y Primer Arranque (Setup UAC + WelcomeWindow)", items: ["Ejecuta MasterCommander_Setup_v1.0.0_x64.exe (solicitará permisos UAC de Administrador).", "Selecciona idioma, carpeta de destino y acepta los Términos Legales en WelcomeWindow."] },
    { title: "2. Seguridad por Diseño: Modo Simulación vs. Ejecución Real", items: ["La casilla MODO SIMULACIÓN (SEGURO) viene activada de fábrica para probar sin alterar archivos ni registros.", "Desmárcala cuando desees aplicar cambios reales en tu equipo."] },
    { title: "3. Auto-Piloto en 5 Fases y Exportación Ejecutiva QuestPDF", items: ["Pulsa AUTO PILOTO para ejecutar la limpieza de 5 fases con cálculo exacto de espacio liberado.", "Pulsa EXPORTAR REPORTE para generar archivos TXT y PDF ejecutivos en /Logs."] },
    { title: "4. Asistente Neuronal Vesna (Sherpa-ONNX) y 10 Idiomas en Vivo", items: ["Clic izquierdo en el robot para activar/silenciar voz; clic derecho para velocidad, volumen y voces ONNX.", "Pulsa el selector de idioma para traducir toda la suite en vivo a 10 idiomas."] }
  ],
  simulatorResponses: {
    autopiloto: { status: "Ejecutando Auto-Piloto...", lines: [{ text: "=== INICIANDO PROTOCOLO AUTO-PILOTO ===", cls: "c-warn" }, { text: "[20%] Papelera — Liberado: 412.8 MB", cls: "c-accent" }, { text: "[40%] Temporales — Liberado: 1.18 GB", cls: "c-accent" }, { text: "[60%] Caché DNS — 48 registros purgados", cls: "c-accent" }, { text: "[80%] Navegadores — Liberado: 685.4 MB", cls: "c-accent" }, { text: "[100%] Registros de eventos — Liberado: 38.2 MB", cls: "c-accent" }, { text: "=== AUTO-PILOTO COMPLETADO (100% — Total liberado: 2.31 GB) ===", cls: "c-warn" }], voice: "Auto Piloto completado. Total liberado: dos coma treinta y un gigabytes." },
    diagnostico: { status: "Diagnóstico Global...", lines: [{ text: "> Diagnóstico Global del Sistema:", cls: "c-cyan" }, { text: "Disco C: 542.8 GB libres (57.0% - Óptimo) | SMART: Saludable", cls: "c-accent" }, { text: "Windows Defender: ACTIVO | Firewall: ACTIVO | Internet: CONECTADO (11 ms)", cls: "c-accent" }], voice: "Diagnóstico global óptimo." },
    hardware: { status: "Visor de Hardware...", lines: [{ text: "> [HARDWARE] CPU 16 Núcleos | RAM 32 GB DDR5 | GPU DirectX 12 | TPM 2.0 Activo", cls: "c-accent" }], voice: "Visor de hardware cargado." },
    ping: { status: "Test de Conexión...", lines: [{ text: "> [CONEXIÓN] Router: 1 ms | Internet 1.1.1.1: 12 ms | Jitter: 2 ms | Pérdida: 0% — ÓPTIMA", cls: "c-accent" }], voice: "Conexión óptima sin pérdida de paquetes." },
    speedtest: { status: "Test de Velocidad...", lines: [{ text: "> [SPEEDTEST] Bajada: 612.40 Mbps | Subida: 584.15 Mbps — ULTRA RÁPIDA", cls: "c-accent" }], voice: "Bajada seiscientos doce megabits por segundo." },
    battery: { status: "Reporte de Batería...", lines: [{ text: "> [BATERÍA] Salud: 94.0% (71,440 / 76,000 mWh) | Ciclos: 118 — ÓPTIMA", cls: "c-accent" }], voice: "Salud de batería al noventa y cuatro por ciento." },
    restauraciones: { status: "Gestor de Restauraciones...", lines: [{ text: "> [RESTAURACIÓN] Protección en C:: ACTIVA | Punto ID 42 disponible.", cls: "c-cyan" }], voice: "Gestor de restauraciones listo." },
    backup_reg: { status: "Backup de Registros...", lines: [{ text: "> [BACKUP-REG] Exportando HKLM\\SOFTWARE y HKCU\\SOFTWARE a /Backups...", cls: "c-accent" }], voice: "Backup de registros completado." },
    backups_dir: { status: "Abriendo /Backups...", lines: [{ text: "> [BACKUPS] Carpeta /Backups abierta en el Explorador de Windows.", cls: "c-cyan" }], voice: "Carpeta backups abierta." },
    recuperador: { status: "Recuperador Forense...", lines: [{ text: "> [RECUPERADOR] Motor MFT NTFS + Papelera ($I) + File Carving por firmas mágicas listo.", cls: "c-cyan" }], voice: "Recuperador forense preparado." },
    limpieza: { status: "Limpieza Profunda...", lines: [{ text: "> [LIMPIEZA PROFUNDA] Temporales + Papelera + hiberfil.sys purgados (6.45 GB recuperados).", cls: "c-accent" }], voice: "Limpieza profunda completada." },
    caches: { status: "Cachés Ocultas...", lines: [{ text: "> [CACHÉS] thumbcache_*.db, iconcache_*.db y caché DNS limpiadas.", cls: "c-accent" }], voice: "Cachés ocultas eliminadas." },
    navegadores: { status: "Limpiar Navegadores...", lines: [{ text: "> [NAVEGADORES] Cachés de Chrome, Edge, Brave, Opera, Vivaldi y Firefox limpiadas (740 MB).", cls: "c-accent" }], voice: "Cachés de navegadores limpiadas." },
    duplicados: { status: "Buscador de Duplicados...", lines: [{ text: "> [DUPLICADOS] 14 grupos idénticos por hash MD5 detectados (1.82 GB recuperables).", cls: "c-cyan" }], voice: "Buscador de duplicados listo." },
    desinstalador: { status: "Desinstalador...", lines: [{ text: "> [DESINSTALADOR] Inventario de Registro cargado con modo Destrucción Forzada disponible.", cls: "c-cyan" }], voice: "Desinstalador de programas listo." },
    bloatware: { status: "Eliminador de Bloatware...", lines: [{ text: "> [BLOATWARE] Paquetes UWP listados con protección de 21 componentes esenciales.", cls: "c-cyan" }], voice: "Eliminador de bloatware listo." },
    procesos: { status: "Gestor de Procesos...", lines: [{ text: "> [PROCESOS] Procesos activos ordenados por RAM con escudo anti-BSOD.", cls: "c-cyan" }], voice: "Gestor de procesos cargado." },
    servicios: { status: "Gestor de Servicios...", lines: [{ text: "> [SERVICIOS] Servicios Win32 listados con protección de núcleo de Windows.", cls: "c-cyan" }], voice: "Gestor de servicios cargado." },
    inicio: { status: "Gestor de Inicio...", lines: [{ text: "> [INICIO] Claves Run, carpetas Startup y Tareas Programadas auditadas.", cls: "c-cyan" }], voice: "Gestor de inicio listo." },
    analizador_inicio: { status: "Analizador de Inicio...", lines: [{ text: "> [ANALIZADOR] Carga de arranque saludable: 0 entradas huérfanas detectadas.", cls: "c-accent" }], voice: "Carga de arranque saludable." },
    optimizar: { status: "Optimizar Disco...", lines: [{ text: "> [DEFRAG/TRIM] Unidad C: (NVMe SSD) -> TRIM nativo ejecutado al 100%.", cls: "c-accent" }], voice: "Optimización de disco completada." },
    modulo_red: { status: "Módulo de Red...", lines: [{ text: "> [RED] Adaptadores Ethernet/Wi-Fi listos para cambio de DNS 1-clic (Cloudflare/Quad9/Google).", cls: "c-cyan" }], voice: "Módulo de red abierto." },
    reparar_red: { status: "Reparar Red Total...", lines: [{ text: "> [RED] Winsock reset, TCP/IP reset, ARP flush y DNS Cloudflare (1.1.1.1) aplicados.", cls: "c-accent" }], voice: "Reparación total de red completada." },
    traceroute: { status: "Trazador de Rutas...", lines: [{ text: "> [TRACERT] 8 saltos hasta 8.8.8.8 | Latencia media: 14 ms — Sin cuellos de botella.", cls: "c-accent" }], voice: "Trazado de rutas completado." },
    puertos: { status: "Gestor de Puertos...", lines: [{ text: "> [PUERTOS] Topología de 4 nodos y verificación de firmas Authenticode activas.", cls: "c-cyan" }], voice: "Gestor de puertos cargado." },
    seguridad: { status: "Escaneo de Seguridad...", lines: [{ text: "> [SEGURIDAD] Microsoft Defender actualizado. QuickScan completado: 0 amenazas.", cls: "c-accent" }], voice: "Equipo limpio, cero amenazas." },
    auditor: { status: "Auditor Firewall/Updates...", lines: [{ text: "> [AUDITOR] Puntuación de Seguridad: 100 / 100 (Firewall, Updates, UAC y SmartScreen activos).", cls: "c-accent" }], voice: "Puntuación de seguridad cien de cien." },
    reparar_sfc: { status: "Reparar Sistema (SFC)...", lines: [{ text: "> [REPARAR] DISM + SFC /scannow: Sin infracciones de integridad en Windows.", cls: "c-accent" }], voice: "Integridad del sistema verificada." },
    drivers: { status: "Actualizador de Drivers...", lines: [{ text: "> [DRIVERS] Controladores Plug & Play auditados. Backup pnputil disponible.", cls: "c-cyan" }], voice: "Actualizador de drivers listo." },
    cazador: { status: "Cazador de Archivos...", lines: [{ text: "> [CAZADOR] Escáner ultrarrápido de archivos pesados por categoría y tamaño listo.", cls: "c-cyan" }], voice: "Cazador de archivos abierto." },
    formateo: { status: "Formateo Seguro...", lines: [{ text: "> [FORMATEO] Unidad C: protegida contra borrado. Listo para unidades externas USB.", cls: "c-danger" }], voice: "Gestor de formateo seguro abierto." },
    particiones: { status: "Gestor de Particiones...", lines: [{ text: "> [PARTICIONES] Gráfico circular vectorial y cola transaccional GPT/MBR listos.", cls: "c-danger" }], voice: "Gestor de particiones abierto." },
    programador: { status: "Programador de Tareas...", lines: [{ text: "> [TAREAS] Automatización desatendida (--silent) en Programador de Windows lista.", cls: "c-cyan" }], voice: "Programador de tareas abierto." },
    exportar: { status: "Exportar Reporte...", lines: [{ text: "> [SISTEMA] Reporte TXT y PDF ejecutivo (QuestPDF) generado en carpeta /Logs.", cls: "c-accent" }], voice: "Reporte PDF exportado." },
    historial: { status: "Historial de Reportes...", lines: [{ text: "> [HISTORIAL] Archivo de reportes PDF y TXT con vista previa en vivo abierto.", cls: "c-cyan" }], voice: "Historial de reportes abierto." },
    logs_dir: { status: "Abriendo /Logs...", lines: [{ text: "> [LOGS] Carpeta /Logs abierta en el Explorador de Windows.", cls: "c-cyan" }], voice: "Carpeta logs abierta." },
    masterlog: { status: "Visor MasterLog...", lines: [{ text: "> [LOGS] Auditor forense de MasterCommander_Log.txt con filtrado por severidad listo.", cls: "c-cyan" }], voice: "Visor MasterLog abierto." },
    faq: { status: "Preguntas Frecuentes...", lines: [{ text: "> [INFO] Enciclopedia de 410 preguntas frecuentes con buscador y lectura vocal.", cls: "c-cyan" }], voice: "Preguntas frecuentes abiertas." },
    disclaimer: { status: "Términos Legales...", lines: [{ text: "> [INFO] Acuerdo de licencia y exención de responsabilidad abierto.", cls: "c-danger" }], voice: "Términos legales abiertos." }
  },
  i18nPresets: {
    ES: { dir: "ltr", flag: "🌐 ES ▾", heroSub: "La suite definitiva de diagnóstico profundo, mantenimiento preventivo, recuperación forense de datos, auditoría de red y telemetría HUD para Windows.", btnSetup: "Descargar Instalador (Setup.exe)", btnExe: "Descargar Ejecutable (.exe)", navSim: "Simulador", navTools: "Herramientas", navMedia: "Galería", navEnc: "Enciclopedia", navDl: "⬇ Descargar", voiceOn: "🤖 VOZ ON", voiceOff: "🤖 VOZ OFF", voiceTestPhrase: "Hola, soy Vesna, tu asistente de voz en Master Commander." },
    CA: { dir: "ltr", flag: "🏴 CA ▾", heroSub: "La suite definitiva de diagnòstic profund, manteniment preventiu, recuperació forense de dades, auditoria de xarxa i telemetria HUD per a Windows.", btnSetup: "Descarregar Instal·lador (Setup.exe)", btnExe: "Descarregar Executable (.exe)", navSim: "Simulador", navTools: "Eines", navMedia: "Galeria", navEnc: "Enciclopèdia", navDl: "⬇ Descarregar", voiceOn: "🤖 VEU ON", voiceOff: "🤖 VEU OFF", voiceTestPhrase: "Hola, sóc la Vesna, la teva assistent de veu a Master Commander." },
    EN: { dir: "ltr", flag: "🇬🇧 EN ▾", heroSub: "The ultimate suite for deep diagnostics, preventive maintenance, forensic data recovery, network auditing, and real-time HUD telemetry for Windows.", btnSetup: "Download Installer (Setup.exe)", btnExe: "Download Executable (.exe)", navSim: "Simulator", navTools: "Tools", navMedia: "Gallery", navEnc: "Encyclopedia", navDl: "⬇ Download", voiceOn: "🤖 VOICE ON", voiceOff: "🤖 VOICE OFF", voiceTestPhrase: "Hello, I am Vesna, your voice assistant in Master Commander." },
    PT: { dir: "ltr", flag: "🇵🇹 PT ▾", heroSub: "A suíte definitiva de diagnóstico profundo, manutenção preventiva, recuperação forense de dados, auditoria de rede e telemetria HUD para Windows.", btnSetup: "Baixar Instalador (Setup.exe)", btnExe: "Baixar Executável (.exe)", navSim: "Simulador", navTools: "Ferramentas", navMedia: "Galeria", navEnc: "Enciclopédia", navDl: "⬇ Baixar", voiceOn: "🤖 VOZ ON", voiceOff: "🤖 VOZ OFF", voiceTestPhrase: "Olá, eu sou a Vesna, sua assistente de voz no Master Commander." },
    IT: { dir: "ltr", flag: "🇮🇹 IT ▾", heroSub: "La suite definitiva per diagnostica profonda, manutenzione preventiva, recupero forense dei dati, audit di rete e telemetria HUD per Windows.", btnSetup: "Scarica Programma di Installazione (Setup.exe)", btnExe: "Scarica Eseguibile (.exe)", navSim: "Simulatore", navTools: "Strumenti", navMedia: "Galleria", navEnc: "Enciclopedia", navDl: "⬇ Scarica", voiceOn: "🤖 VOCE ON", voiceOff: "🤖 VOCE OFF", voiceTestPhrase: "Ciao, sono Vesna, la tua assistente vocale in Master Commander." },
    FR: { dir: "ltr", flag: "🇫🇷 FR ▾", heroSub: "La suite ultime de diagnostic approfondi, maintenance préventive, récupération forensique de données, audit réseau et télémétrie HUD pour Windows.", btnSetup: "Télécharger l'Installateur (Setup.exe)", btnExe: "Télécharger l'Exécutable (.exe)", navSim: "Simulateur", navTools: "Outils", navMedia: "Galerie", navEnc: "Encyclopédie", navDl: "⬇ Télécharger", voiceOn: "🤖 VOIX ON", voiceOff: "🤖 VOIX OFF", voiceTestPhrase: "Bonjour, je suis Vesna, votre assistante vocale dans Master Commander." },
    ZH: { dir: "ltr", flag: "🇨🇳 ZH ▾", heroSub: "适用于 Windows 的终极深度诊断、预防性维护、取证数据恢复、网络审计和实时 HUD 遥测套件。", btnSetup: "下载安装程序 (Setup.exe)", btnExe: "下载可执行文件 (.exe)", navSim: "模拟器", navTools: "工具", navMedia: "画廊", navEnc: "百科全书", navDl: "⬇ 下载", voiceOn: "🤖 语音开启", voiceOff: "🤖 语音关闭", voiceTestPhrase: "你好，我是 Vesna，Master Commander 的语音助手。" },
    HI: { dir: "ltr", flag: "🇮🇳 HI ▾", heroSub: "Windows के लिए गहन निदान, निवारक रखरखाव, फोरेंसिक डेटा रिकवरी, नेटवर्क ऑडिट और रीयल-टाइम HUD टेलीमेट्री का संपूर्ण सूट।", btnSetup: "इंस्टॉलर डाउनलोड करें (Setup.exe)", btnExe: "निष्पादन योग्य फ़ाइल डाउनलोड करें (.exe)", navSim: "सिम्युलेटर", navTools: "उपकरण", navMedia: "गैलरी", navEnc: "विश्वकोश", navDl: "⬇ डाउनलोड", voiceOn: "🤖 आवाज़ चालू", voiceOff: "🤖 आवाज़ बंद", voiceTestPhrase: "नमस्ते, मैं वेस्ना हूँ, मास्टर कमांडर में आपकी वॉइस असिस्टेंट।" },
    AR: { dir: "rtl", flag: "🇸🇦 AR ▾", heroSub: "الحزمة المتكاملة للتشخيص العميق والصيانة الوقائية واستعادة البيانات الجنائية وتدقيق الشبكات والقياس عن بُعد لنظام Windows.", btnSetup: "تنزيل المثبت (Setup.exe)", btnExe: "تنزيل الملف التنفيذي (.exe)", navSim: "محاكي", navTools: "أدوات", navMedia: "معرض", navEnc: "موسوعة", navDl: "⬇ تنزيل", voiceOn: "🤖 الصوت مفعل", voiceOff: "🤖 الصوت متوقف", voiceTestPhrase: "مرحباً، أنا فيسنا، مساعدتك الصوتية في ماستر كوماندر." },
    RU: { dir: "ltr", flag: "🇷🇺 RU ▾", heroSub: "Комплексный пакет для глубокой диагностики, профилактического обслуживания, криминалистического восстановления данных, аудита сети и HUD-телеметрии для Windows.", btnSetup: "Скачать установщик (Setup.exe)", btnExe: "Скачать исполняемый файл (.exe)", navSim: "Симулятор", navTools: "Инструменты", navMedia: "Галерея", navEnc: "Энциклопедия", navDl: "⬇ Скачать", voiceOn: "🤖 ГОЛОС ВКЛ", voiceOff: "🤖 ГОЛОС ВЫКЛ", voiceTestPhrase: "Здравствуйте, я Весна, ваш голосовой помощник в Master Commander." }
  }
};

window.MC_DATA_UI.tesisCards = [
  { title: "1. Resumen Ejecutivo, Impacto Social e Inclusión Digital", items: ["Unificar en una consola nativa x64 (.NET 9 WPF / C# / Win32 / Unsafe I/O) 33 herramientas críticas de diagnóstico, limpieza, seguridad, redes, forense y telemetría HUD.", "Pionera en Accesibilidad Universal: Primera suite de sistema con síntesis vocal neuronal 100 % offline integrada (Vesna / Sherpa-ONNX VITS-Piper) para que personas con discapacidad visual operen con total autonomía.", "Puente contra la Brecha Digital: Combina Modo Simulación seguro por defecto, Guía Interactiva de 24 módulos y 410 FAQ con herramientas forenses y CLI desatendida (--silent)."] },
  { title: "2. Arquitectura Tecnológica Nativa (.NET 9 WPF / Win32 / Unsafe)", items: ["Motor compilado en .NET 9.0 Windows x64 con aceleración DirectX a 60 FPS (MatrixCanvas ZIndex=0 + capa operativa ZIndex=1) y 16 ControlTemplates sin cromo nativo.", "Interoperabilidad directa Win32 P/Invoke (GetSystemTimes, GlobalMemoryStatusEx, SetForegroundWindow), consultas WMI/CIM y lectura física raw mediante bloques unsafe.", "Ecosistema completo de 3 proyectos autocontenidos: Instalador UAC Single-File, Consola Principal con 10 idiomas JSON en vivo y Desinstalador Ofuscado."] }
];
window.MC_DATA_UI.tesisCards.push(
  { title: "3. Matriz FODA — Fortalezas y Oportunidades Estratégicas", items: ["Fortalezas: 33 herramientas nativas x64 en 7 secciones + 13 controles rápidos + 6 Skins HUD + 3 Widgets flotantes (ECG) + 10 idiomas en vivo (con RTL) + Voz Vesna offline + Recuperación forense MFT/Carving + 0 € gratuito sin telemetría.", "Oportunidades: Adopción en centros educativos, programas de alfabetización digital, asociaciones de personas con discapacidad visual, laboratorios forenses y técnicos IT."] },
  { title: "4. Matriz FODA — Debilidades Mitigadas y Amenazas Neutralizadas", items: ["Debilidades Mitigadas: Tamaño de despliegue (~350 MB) por incluir .NET 9 y modelos ONNX autocontenidos, compensado con versión Portable .zip sin dependencias externas.", "Amenazas Neutralizadas: Falsos positivos heurísticos mitigados con publicación transparente, ofuscación Obfuscar y huellas SHA256SUMS.txt; riesgo en herramientas de disco neutralizado con Modo Simulación y doble confirmación."] }
);
window.MC_DATA_UI.tesisCards.push(
  { title: "5. Estudio de Mercado Auditado (573 € – 1.328 €/año vs. 0 €)", items: ["Reunir en el mercado comercial un lector de pantalla (95–400 €), recuperador forense (89–249 €), gestor de particiones (49–119 €), visor hardware (49–79 €), limpiador (39–69 €), desinstalador (29–49 €), drivers (35–59 €), monitor de red (59–99 €), defrag (29–49 €), rescate (39–59 €), suite enterprise (39–59 €) y widgets (22–38 €) suma entre 573 € y 1.328 €/año.", "Master Commander v1.0.0 unifica todas estas capacidades de forma nativa por 0 € (100 % gratuito, sin anuncios y sin telemetría)."] },
  { title: "6. Métricas Cuantitativas, Seguridad por Diseño y Conclusiones", items: ["Métricas exactas de la solución: 52 archivos fuente, 102,439 líneas de código y localización (64,030 líneas en los 10 diccionarios JSON de 6,403 líneas c/u), 33 herramientas en 7 secciones, 13 controles inferiores, 24 módulos de guía y 410 FAQ.", "Seguridad y Conclusión: Comandos PowerShell serializados en UTF-16LE Base64 (-EncodedCommand), listas de exclusión protegida, escudo anti-BSOD y bloqueo sobre unidad del sistema operativo."] }
);
window.MC_DATA_UI.manualCards = [
  { title: "1. Visor Técnico LEEME — Arquitectura y Modos de Operación", items: ["Master Commander v1.0.0 es una suite nativa x64 (.NET 9 WPF / Win32 / Unsafe) desarrollada por SNK Pro Developments. Incluye 33 módulos en 7 secciones, 13 controles rápidos, 6 Skins HUD, 3 Widgets flotantes, 10 idiomas en vivo y síntesis vocal offline Vesna (Sherpa-ONNX).", "Modo Simulación (Seguro): Activado de fábrica en la barra lateral para previsualizar operaciones sin modificar archivos ni el Registro de Windows. Desmárcalo solo cuando desees aplicar cambios reales.", "Atajos de Teclado: Tab / Shift+Tab (navegación con lectura vocal Vesna), Enter/Espacio (ejecutar), F1 (Guía de 24 Módulos), F5 (Diagnóstico Global), Ctrl+L (limpiar consola), Esc (cerrar modales)."] },
  { title: "2. Guía Interactiva Paso a Paso (Módulos 1 al 9)", items: ["Módulo 1: Bienvenida, vídeo HUD y aceptación de Términos Legales. | Módulo 2: Telemetría superior (CPU, RAM, NET, TEMP, BAT, FPS, Reloj). | Módulo 3: Modo Simulación (Seguro) vs. Modo Real.", "Módulo 4: Auto-Piloto en 5 fases y Diagnóstico Global. | Módulo 5: Visor de Hardware WMI (8 categorías), Ping, SpeedTest y Batería. | Módulo 6: Puntos VSS sin límite 24h y Backup de Registro.", "Módulo 7: Recuperador Forense MFT + File Carving. | Módulo 8: Limpieza Profunda, Cachés Ocultas y 6 Navegadores. | Módulo 9: Buscador de Duplicados MD5, Destrucción Forzada y Bloatware."] }
];
window.MC_DATA_UI.manualCards.push(
  { title: "3. Guía Interactiva Paso a Paso (Módulos 10 al 24)", items: ["Módulo 10: Gestor de Procesos (escudo anti-BSOD) y Servicios Win32. | Módulo 11: Gestor y Analizador de Inicio. | Módulo 12: Optimizar Disco (TRIM NVMe/SSD, HDD y motor FAT32/exFAT). | Módulo 13: Reparar Red Total, DNS 1-clic y Tracert. | Módulo 14: Gestor de Puertos, firmas Authenticode y Firewall.", "Módulo 15: Escaneo de Seguridad y Auditor (0–100). | Módulo 16: Reparar Sistema (SFC/DISM), Drivers pnputil y Cazador de Archivos. | Módulo 17: Formateo Seguro y Gestor de Particiones GPT/MBR. | Módulo 18: Programador de Tareas (--silent), Reportes QuestPDF y MasterLog.", "Módulo 19: Enciclopedia de 410 FAQ. | Módulo 20: 3 Widgets HUD Flotantes (Anillos, Barra y ECG). | Módulo 21: 6 Skins Visuales HUD. | Módulo 22: 10 Idiomas en vivo (+ RTL). | Módulo 23: Asistente Vocal Neuronal Vesna AI. | Módulo 24: Soporte Técnico, Actualizaciones OTA y Configuración General."] },
  { title: "4. Barra de 13 Controles Inferiores, Configuración General y CLI --silent", items: ["13 Controles Inferiores: 1. Widgets HUD | 2. Soporte Técnico | 3. Manual PDF | 4. Guía 24 Módulos | 5. 10 Idiomas | 6. Visor LEEME | 7. Actualizar OTA | 8. Configuración General | 9. Consolas Admin | 10. 6 SKINS | 11. Voz Vesna AI | 12. Tutorial | 13. Donaciones.", "Panel Configuración General: Personalización de botones visibles y colores HUD, muestreo de sensores, tareas programadas (--silent), limpieza de /Logs y parámetros de Voz Vesna. | Ejecución CLI desatendida: MasterCommander.exe --silent --task=autopiloto"] }
);

