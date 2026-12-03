/* ==========================================================================
   MASTER COMMANDER v1.0.0 — BASE DE DATOS DE PRODUCTO, MANUAL, UI Y MULTIMEDIA
   ========================================================================== */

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
        "Módulo de Red y Reparar Red Total: Reset Winsock/TCP-IP y perfiles DNS (Cloudflare, Quad9, Google, DHCP).",
        "Trazador de Rutas: Análisis salto a salto con detección de cuellos de botella.",
        "Gestor de Puertos: Sockets TCP/UDP, firmas Authenticode, topología visual y bloqueo en Firewall.",
        "Escaneo de Seguridad y Auditor: Defender/antivirus activo y puntuación de seguridad sobre 100.",
        "Reparar Sistema (SFC / DISM) y Actualizador de Drivers: Reparación de imagen y backup pnputil."
      ]
    },
    {
      tag: "SECCIÓN 06 // INGENIERÍA DE ALMACENAMIENTO",
      title: "6. Herramientas de Disco (Protegidas)",
      desc: "Administración de volúmenes y particiones con doble confirmación y cola transaccional reordenable.",
      tools: [
        "Formateo Seguro de Unidades: NTFS, exFAT y FAT32 con bloqueo automático de unidad de sistema.",
        "Gestor de Particiones: Gráfico circular vectorial, mapa arrastrable y cola de operaciones (Crear, Redimensionar, Borrar, Formatear, Renombrar)."
      ]
    },
    {
      tag: "SECCIÓN 07 // IA VOCAL, AUTOMATIZACIÓN Y PDF",
      title: "7. Automatización, Reportes y Vesna AI",
      desc: "Productividad desatendida, exportación documental ejecutiva y accesibilidad neuronal 100 % offline.",
      tools: [
        "Asistente de Voz Vesna (Sherpa-ONNX): Síntesis neuronal offline con control de velocidad (0.50x–2.00x) y volumen (0–150%).",
        "Programador de Tareas: Tareas silenciosas (--silent) en el Programador nativo de Windows.",
        "Exportación Ejecutiva PDF (QuestPDF): Informes técnicos y Manual Integral en PDF.",
        "3 Widgets HUD Flotantes y 10 Idiomas: Clásico (anillos), Barra HUD y Gráficas ECG."
      ]
    }
  ],

  screenshots: [
    {
      id: "screen-main",
      src: "assets/img/screen_main.svg",
      title: "Consola Principal Cypher Matrix HUD",
      desc: "Ventana principal con telemetría en vivo (CPU, RAM, NET, TEMP, BAT, FPS, Reloj), menú lateral de 7 secciones personalizable y consola de salida."
    },
    {
      id: "screen-welcome",
      src: "assets/img/screen_welcome.svg",
      title: "Pantalla de Bienvenida Multimedia y Términos Legales",
      desc: "Onboarding inmersivo con vídeo animado, lluvia Matrix, selector de 10 idiomas y lectura completa del acuerdo legal mediante Vesna AI."
    },
    {
      id: "screen-recovery",
      src: "assets/img/screen_recovery.svg",
      title: "Recuperador Forense de Archivos (MFT + File Carving)",
      desc: "Escaneo de Papelera ($I), registros eliminados NTFS y sectores físicos raw con previsualización en memoria y protección anti-sobrescritura."
    },
    {
      id: "screen-partitions",
      src: "assets/img/screen_partitions.svg",
      title: "Gestor de Particiones con Gráfico Circular y Cola Segura",
      desc: "Visualización proporcional del disco, tiradores arrastrables para redimensionar y cola transaccional reordenable antes de aplicar cambios."
    },
    {
      id: "screen-ports",
      src: "assets/img/screen_ports.svg",
      title: "Gestor de Puertos y Mapa de Topología de Red",
      desc: "Inspección de conexiones TCP/UDP, verificación de firmas digitales Authenticode, diagrama de 4 nodos y bloqueo directo en Firewall."
    },
    {
      id: "screen-widgets",
      src: "assets/img/screen_widgets.svg",
      title: "Ecosistema de Widgets HUD Flotantes (Anillos, Barra y ECG)",
      desc: "Tres monitores de escritorio siempre visibles con métricas en tiempo real y curvas electrocardiograma de CPU y RAM."
    }
  ],

  tesisCards: [
    {
      title: "Objetivo Central del Ejecutable",
      items: [
        "Unificar en una sola consola nativa x64 (.NET 9 WPF / C# / Win32 / WMI / Unsafe I/O) más de 33 utilidades críticas de mantenimiento, diagnóstico, seguridad, recuperación forense y telemetría.",
        "Eliminar la fragmentación de herramientas dispersas en Windows 10 y Windows 11 sin instalar servicios residentes ni telemetría externa."
      ]
    },
    {
      title: "Propuesta de Valor Diferencial",
      items: [
        "100 % Offline-First: Tanto el motor de diagnóstico como la síntesis vocal neuronal Vesna (Sherpa-ONNX VITS-Piper) operan localmente sin conexión a Internet.",
        "Seguridad por Diseño: Modo Simulación activado por defecto, comandos PowerShell codificados en Base64 (-EncodedCommand) y blindaje contra procesos/unidades críticas del sistema."
      ]
    },
    {
      title: "Análisis FODA Técnico-Funcional",
      items: [
        "Fortalezas: Rendimiento nativo x64 acelerado por DirectX, acceso raw a sectores físicos (unsafe), ofuscación Obfuscar en Release y ciclo completo Setup + App + Uninstaller.",
        "Oportunidades: Distribución comunitaria en GitHub Pages con simulador interactivo, kits técnicos USB para soporte IT y adopción internacional en 10 idiomas.",
        "Escalabilidad: Despliegue desatendido mediante tareas programadas (--silent --taskfile) y modularización progresiva."
      ]
    },
    {
      title: "Requisitos Técnicos del Sistema",
      items: [
        "Sistema Operativo: Windows 10 (1809 o superior) o Windows 11 — Arquitectura x64 (64 bits).",
        "Runtime: Autocontenido (.NET 9.0-windows x64 + ONNX Runtime incluidos; no requiere descargas adicionales).",
        "Privilegios: Cuenta de Administrador (auto-elevación UAC integrada) y ~350 MB de espacio libre."
      ]
    }
  ],

  manualCards: [
    {
      title: "1. Instalación y Primer Arranque",
      items: [
        "Ejecuta MasterCommander_Setup_v1.0.0_x64.exe (solicitará permisos UAC de Administrador).",
        "Selecciona tu idioma preferido entre los 10 disponibles, la carpeta de destino y los accesos directos.",
        "Al iniciar MasterCommander.exe por primera vez, revisa los Términos Legales en WelcomeWindow (puedes escucharlos con Vesna) y pulsa 'ACEPTAR Y ENTRAR'."
      ]
    },
    {
      title: "2. Modo Simulación vs. Ejecución Real",
      items: [
        "La casilla 'MODO SIMULACIÓN (SEGURO)' en la esquina inferior izquierda viene marcada por defecto para evitar cambios accidentales.",
        "Con el Modo Simulación activo, puedes explorar cualquier botón y comprobar qué comandos ejecutará.",
        "Desmarca 'MODO SIMULACIÓN (SEGURO)' cuando desees aplicar limpiezas, reparaciones o cambios reales."
      ]
    },
    {
title: "3. Mantenimiento Rápido y Reportes PDF",
items: [
"Pulsa '⚡ AUTO PILOTO ⚡' para ejecutar en 5 pasos la limpieza de Papelera, Temporales, DNS, Navegadores y Eventos con informe de espacio recuperado.",
"Pulsa 'EXPORTAR REPORTE' para generar simultáneamente un informe TXT y un documento PDF ejecutivo en la carpeta /Logs."
]
},
{
title: "4. Accesibilidad Vocal (Vesna) y 10 Idiomas",
items: [
"Haz clic izquierdo en el botón del robot (🤖) para activar o silenciar la lectura instantánea de controles y diagnósticos.",
"Haz clic derecho sobre el robot (🤖) para abrir los controles flotantes de velocidad (0.50x–2.00x), volumen (0–150%) y selección de voces ONNX.",
"Pulsa el selector de idioma (🌐 ES) para traducir toda la suite en vivo a ES, CA, EN, PT, IT, FR, ZH, HI, AR (RTL) o RU."
]
}
],
simulatorResponses: {
autopiloto: {
status: "Ejecutando Auto-Piloto (5 fases)...",
lines: [
{ text: "\n=== INICIANDO PROTOCOLO AUTO-PILOTO ===", cls: "c-warn" },
{ text: "[20%] Papelera de Reciclaje — Espacio liberado: 412.8 MB", cls: "c-accent" },
{ text: "[40%] Temporales de usuario y sistema — Espacio liberado: 1.18 GB", cls: "c-accent" },
{ text: "[60%] Caché DNS — 48 registros purgados (24.0 KB)", cls: "c-accent" },
{ text: "[80%] Navegadores (Chrome, Edge, Brave, Firefox) — Espacio liberado: 685.4 MB", cls: "c-accent" },
{ text: "[100%] Registros de eventos seguros — Espacio liberado: 38.2 MB", cls: "c-accent" },
{ text: "=== AUTO-PILOTO COMPLETADO (100% — Tiempo: 4.2s — Total liberado: 2.31 GB) ===", cls: "c-warn" }
],
voice: "Protocolo Auto Piloto completado. Total recuperado: dos coma treinta y un gigabytes."
},
diagnostico: {
status: "Ejecutando Diagnóstico Global...",
lines: [
{ text: "\n> Ejecutando Diagnóstico Global del Sistema...", cls: "c-accent" },
{ text: "=== 1. ALMACENAMIENTO Y SALUD DE DISCOS ===", cls: "c-cyan" },
{ text: "Disco C: | Total: 953.0 GB | Usado: 410.2 GB | Libre: 542.8 GB (57.0% - Óptimo)", cls: "c-accent" },
{ text: "Unidad física NVMe Samsung SSD 990 PRO: Saludable (SMART OK)", cls: "c-accent" },
{ text: "=== 2. SEGURIDAD Y CONECTIVIDAD ===", cls: "c-cyan" },
{ text: "Windows Defender: ACTIVO | Firewall de Windows: ACTIVO en todos los perfiles", cls: "c-accent" },
{ text: "Acceso a Internet: CONECTADO (Latencia: 11 ms) — Estado general: ÓPTIMO", cls: "c-accent" }
],
voice: "Diagnóstico global completado. Estado general del sistema: óptimo."
},
hardware: {
status: "Abriendo Visor de Hardware WMI/CIM...",
lines: [
{ text: "\n> [HARDWARE] Telemetría profunda WMI/CIM cargada (8 secciones):", cls: "c-cyan" },
{ text: "  • CPU: 16 Núcleos Físicos / 24 Hilos Lógicos | Caché L3: 32.0 MB | Temp: 46°C", cls: "c-accent" },
{ text: "  • RAM: 32.00 GB DDR5 @ 5600 MHz (2 de 4 slots ocupados)", cls: "c-accent" },
{ text: "  • TPM: Módulo Seguridad TPM 2.0 Activo y Verificado", cls: "c-accent" }
],
voice: "Visor de hardware y sensores cargado con ocho categorías."
},
ping: {
status: "Analizando latencia, Jitter y DNS...",
lines: [
{ text: "\n> [CONEXIÓN] Test de Conectividad, Jitter y DNS:", cls: "c-cyan" },
{ text: "  • Router Local (192.168.1.1): CONECTADO (Latencia: 1 ms)", cls: "c-accent" },
{ text: "  • Internet IP (1.1.1.1 / 8.8.8.8): Promedio 12 ms | Jitter: 2 ms | Pérdida: 0%", cls: "c-accent" },
{ text: "  • Resolución DNS: CORRECTA (6 ms) — Calidad de conexión: ÓPTIMA Y ESTABLE", cls: "c-accent" }
],
voice: "Test de conexión óptimo. Latencia promedio doce milisegundos, cero por ciento de pérdida."
},
speedtest: {
status: "Midiendo descarga y subida en memoria...",
lines: [
{ text: "\n> [SPEEDTEST] Servidor: Cloudflare Edge (Madrid MAD)", cls: "c-cyan" },
{ text: "  • Velocidad de Bajada: 612.40 Mbps (76.55 MB/s reales)", cls: "c-accent" },
{ text: "  • Velocidad de Subida: 584.15 Mbps (73.02 MB/s reales)", cls: "c-accent" },
{ text: "  • Veredicto: CONEXIÓN ULTRA RÁPIDA (Apta para 4K y gaming competitivo)", cls: "c-accent" }
],
voice: "Prueba de velocidad finalizada. Bajada seiscientos doce megabits por segundo."
},
battery: {
status: "Auditando salud de batería...",
lines: [
{ text: "\n> [BATERÍA] Análisis ACPI y Ciclos de Carga:", cls: "c-cyan" },
{ text: "  • Capacidad de Diseño: 76,000 mWh | Capacidad Actual: 71,440 mWh", cls: "c-accent" },
{ text: "  • Salud de la Batería: 94.0% (Desgaste: 6.0%) | Ciclos: 118 — Veredicto: ÓPTIMA", cls: "c-accent" }
],
voice: "Salud de batería al noventa y cuatro por ciento. Estado óptimo."
},
restauraciones: {
status: "Consultando instantáneas VSS...",
lines: [
{ text: "\n> [RESTAURACIÓN] Protección del Sistema en C:: ACTIVA (Cuota: 10%)", cls: "c-cyan" },
{ text: "  • Punto más reciente: ID 42 — MasterCommander_Backup (Punto íntegro disponible)", cls: "c-accent" }
],
voice: "Gestor de restauraciones listo."
},
backup_reg: {
status: "Preparando exportación de Registro...",
lines: [
{ text: "\n> [BACKUP-REG] Ramas listas: HKLM\SOFTWARE, HKCU\SOFTWARE, HKLM\SYSTEM, HKCR, HKU", cls: "c-cyan" },
{ text: "  • Destino seguro: \Backups\Backup_HKLM_SOFTWARE.reg", cls: "c-accent" }
],
voice: "Gestor de copias de seguridad del registro abierto."
},
recuperador: {
status: "Iniciando Motor Forense MFT + Carving...",
lines: [
{ text: "\n> [RECUPERADOR FORENSE] Motor de bajo nivel inicializado:", cls: "c-cyan" },
{ text: "  • Escaneo de Papelera ($I), registros eliminados MFT (NTFS) y File Carving por firmas mágicas listo.", cls: "c-accent" }
],
voice: "Recuperador forense de archivos preparado."
},
limpieza: {
status: "Ejecutando Limpieza Profunda...",
lines: [
{ text: "\n> [LIMPIEZA PROFUNDA] Purgando temporales, Papelera e hibernación (hiberfil.sys)...", cls: "c-warn" },
{ text: "  ✔ Espacio total recuperado: 6.45 GB", cls: "c-accent" }
],
voice: "Limpieza profunda completada."
},
navegadores: {
status: "Limpiando cachés multi-perfil...",
lines: [
{ text: "\n> [NAVEGADORES] Analizando perfiles de Chrome, Edge, Brave, Opera, Vivaldi y Firefox...", cls: "c-cyan" },
{ text: "  ✔ Cachés limpiadas sin tocar contraseñas ni marcadores (740 MB liberados).", cls: "c-accent" }
],
voice: "Cachés de navegadores eliminadas."
},
duplicados: {
status: "Agrupando por tamaño y hash MD5...",
lines: [
{ text: "\n> [DUPLICADOS] Fase 1: Agrupación por longitud exacta | Fase 2: Hash criptográfico MD5", cls: "c-cyan" },
{ text: "  ✔ 14 grupos duplicados detectados (1.82 GB recuperables preservando originales).", cls: "c-accent" }
],
voice: "Buscador de duplicados listo."
},
bloatware: {
status: "Escaneando paquetes Appx UWP...",
lines: [
{ text: "\n> [BLOATWARE] Inventario UWP cargado con protección de 21 paquetes esenciales de Windows.", cls: "c-cyan" }
],
voice: "Eliminador de bloatware listo."
},
procesos: {
status: "Listando procesos activos...",
lines: [
{ text: "\n> [PROCESOS] Monitorización activa con escudo anti-BSOD para procesos críticos del kernel.", cls: "c-cyan" }
],
voice: "Gestor de procesos activo."
},
optimizar: {
status: "Analizando geometría SSD / HDD...",
lines: [
{ text: "\n> [DEFRAG / TRIM] Unidad C: (NVMe SSD) -> Ejecutando TRIM nativo... 100% Completado.", cls: "c-accent" }
],
voice: "Optimización de unidad completada."
},
reparar_red: {
status: "Restableciendo Winsock y TCP/IP...",
lines: [
{ text: "\n> [RED] Winsock reset, TCP/IP reset, limpieza ARP y DNS Cloudflare (1.1.1.1) aplicados.", cls: "c-accent" }
],
voice: "Reparación total de red completada."
},
traceroute: {
status: "Rastreando saltos ICMP...",
lines: [
{ text: "\n> [TRACERT] Traza hacia 8.8.8.8 completada en 8 saltos (Latencia media: 14 ms — Sin cuellos de botella).", cls: "c-accent" }
],
voice: "Trazado de rutas completado."
},
puertos: {
status: "Auditando sockets TCP/UDP y firmas...",
lines: [
{ text: "\n> [PUERTOS] Topología de 4 nodos activa. Todas las conexiones salientes verificadas con firma Authenticode.", cls: "c-accent" }
],
voice: "Gestor de puertos y topología cargado."
},
seguridad: {
status: "Actualizando firmas y escaneando...",
lines: [
{ text: "\n> [SEGURIDAD] Microsoft Defender actualizado. Escaneo rápido completado: 0 amenazas detectadas.", cls: "c-accent" }
],
voice: "Escaneo de seguridad completado. Equipo limpio."
},
reparar_sfc: {
status: "Verificando integridad SFC / DISM...",
lines: [
{ text: "\n> [REPARAR] DISM CheckHealth + SFC /scannow: No se encontraron infracciones de integridad.", cls: "c-accent" }
],
voice: "Verificación de integridad del sistema completada."
},
formateo: {
status: "Gestor de Formateo Seguro...",
lines: [
{ text: "\n> [FORMATEO] Unidad C: protegida automáticamente contra borrado. Listo para unidades externas USB.", cls: "c-danger" }
],
voice: "Gestor de formateo seguro abierto."
},
particiones: {
status: "Cargando tabla GPT/MBR...",
lines: [
{ text: "\n> [PARTICIONES] Gráfico circular vectorial y cola transaccional de operaciones listos.", cls: "c-danger" }
],
voice: "Gestor de particiones abierto."
}
},
i18nPresets: {
ES: {
dir: "ltr",
flag: "🌐 ES ▾",
heroSub: "La suite definitiva de diagnóstico profundo, mantenimiento preventivo, recuperación forense de datos, auditoría de red y telemetría HUD para Windows.",
btnSetup: "Descargar Instalador (Setup.exe)",
btnExe: "Descargar Ejecutable (.exe)",
navSim: "Simulador UI",
navTools: "33 Herramientas",
navMedia: "Capturas y Video",
navEnc: "Enciclopedia Técnica",
navDl: "⬇ Descargar",
voiceOn: "🤖 VOZ ON",
voiceOff: "🤖 VOZ OFF",
voiceTestPhrase: "Hola, soy Vesna, tu asistente de voz en Master Commander."
},
CA: {
dir: "ltr",
flag: "🏴 CA ▾",
heroSub: "La suite definitiva de diagnòstic profund, manteniment preventiu, recuperació forense de dades, auditoria de xarxa i telemetria HUD per a Windows.",
btnSetup: "Descarregar Instal·lador (Setup.exe)",
btnExe: "Descarregar Executable (.exe)",
navSim: "Simulador UI",
navTools: "33 Eines",
navMedia: "Captures i Vídeo",
navEnc: "Enciclopèdia Tècnica",
navDl: "⬇ Descarregar",
voiceOn: "🤖 VEU ON",
voiceOff: "🤖 VEU OFF",
voiceTestPhrase: "Hola, sóc la Vesna, la teva assistent de veu a Master Commander."
},
EN: {
dir: "ltr",
flag: "🇬🇧 EN ▾",
heroSub: "The ultimate suite for deep diagnostics, preventive maintenance, forensic data recovery, network auditing, and real-time HUD telemetry for Windows.",
btnSetup: "Download Installer (Setup.exe)",
btnExe: "Download Executable (.exe)",
navSim: "UI Simulator",
navTools: "33 Tools",
navMedia: "Screenshots & Video",
navEnc: "Technical Encyclopedia",
navDl: "⬇ Download",
voiceOn: "🤖 VOICE ON",
voiceOff: "🤖 VOICE OFF",
voiceTestPhrase: "Hello, I am Vesna, your voice assistant in Master Commander."
},
PT: {
dir: "ltr",
flag: "🇵🇹 PT ▾",
heroSub: "A suíte definitiva de diagnóstico profundo, manutenção preventiva, recuperação forense de dados, auditoria de rede e telemetria HUD para Windows.",
btnSetup: "Baixar Instalador (Setup.exe)",
btnExe: "Baixar Executável (.exe)",
navSim: "Simulador UI",
navTools: "33 Ferramentas",
navMedia: "Capturas e Vídeo",
navEnc: "Enciclopédia Técnica",
navDl: "⬇ Baixar",
voiceOn: "🤖 VOZ ON",
voiceOff: "🤖 VOZ OFF",
voiceTestPhrase: "Olá, eu sou a Vesna, sua assistente de voz no Master Commander."
},
IT: {
dir: "ltr",
flag: "🇮🇹 IT ▾",
heroSub: "La suite definitiva per diagnostica profonda, manutenzione preventiva, recupero forense dei dati, audit di rete e telemetria HUD per Windows.",
btnSetup: "Scarica Programma di Installazione (Setup.exe)",
btnExe: "Scarica Eseguibile (.exe)",
navSim: "Simulatore UI",
navTools: "33 Strumenti",
navMedia: "Screenshot e Video",
navEnc: "Enciclopedia Tecnica",
navDl: "⬇ Scarica",
voiceOn: "🤖 VOCE ON",
voiceOff: "🤖 VOCE OFF",
voiceTestPhrase: "Ciao, sono Vesna, la tua assistente vocale in Master Commander."
},
FR: {
dir: "ltr",
flag: "🇫🇷 FR ▾",
heroSub: "La suite ultime de diagnostic approfondi, maintenance préventive, récupération forensique de données, audit réseau et télémétrie HUD pour Windows.",
btnSetup: "Télécharger l'Installateur (Setup.exe)",
btnExe: "Télécharger l'Exécutable (.exe)",
navSim: "Simulateur UI",
navTools: "33 Outils",
navMedia: "Captures et Vidéo",
navEnc: "Encyclopédie Technique",
navDl: "⬇ Télécharger",
voiceOn: "🤖 VOIX ON",
voiceOff: "🤖 VOIX OFF",
voiceTestPhrase: "Bonjour, je suis Vesna, votre assistante vocale dans Master Commander."
},
ZH: {
dir: "ltr",
flag: "🇨🇳 ZH ▾",
heroSub: "适用于 Windows 的终极深度诊断、预防性维护、取证数据恢复、网络审计和实时 HUD 遥测套件。",
btnSetup: "下载安装程序 (Setup.exe)",
btnExe: "下载可执行文件 (.exe)",
navSim: "界面模拟器",
navTools: "33 项工具",
navMedia: "截图与视频",
navEnc: "技术百科全书",
navDl: "⬇ 下载",
voiceOn: "🤖 语音开启",
voiceOff: "🤖 语音关闭",
voiceTestPhrase: "你好，我是 Vesna，Master Commander 的语音助手。"
},
HI: {
dir: "ltr",
flag: "🇮🇳 HI ▾",
heroSub: "Windows के लिए गहन निदान, निवारक रखरखाव, फोरेंसिक डेटा रिकवरी, नेटवर्क ऑडिट और रीयल-टाइम HUD टेलीमेट्री का संपूर्ण सूट।",
btnSetup: "इंस्टॉलर डाउनलोड करें (Setup.exe)",
btnExe: "निष्पादन योग्य फ़ाइल डाउनलोड करें (.exe)",
navSim: "UI सिम्युलेटर",
navTools: "33 उपकरण",
navMedia: "स्क्रीनशॉट और वीडियो",
navEnc: "तकनीकी विश्वकोश",
navDl: "⬇ डाउनलोड",
voiceOn: "🤖 आवाज़ चालू",
voiceOff: "🤖 आवाज़ बंद",
voiceTestPhrase: "नमस्ते, मैं वेस्ना हूँ, मास्टर कमांडर में आपकी वॉइस असिस्टेंट।"
},
AR: {
dir: "rtl",
flag: "🇸🇦 AR ▾",
heroSub: "الحزمة المتكاملة للتشخيص العميق والصيانة الوقائية واستعادة البيانات الجنائية وتدقيق الشبكات والقياس عن بُعد لنظام Windows.",
btnSetup: "تنزيل المثبت (Setup.exe)",
btnExe: "تنزيل الملف التنفيذي (.exe)",
navSim: "محاكي الواجهة",
navTools: "33 أداة",
navMedia: "لقطات وفيديو",
navEnc: "الموسوعة التقنية",
navDl: "⬇ تنزيل",
voiceOn: "🤖 الصوت مفعل",
voiceOff: "🤖 الصوت متوقف",
voiceTestPhrase: "مرحباً، أنا فيسنا، مساعدتك الصوتية في ماستر كوماندر."
},
RU: {
dir: "ltr",
flag: "🇷🇺 RU ▾",
heroSub: "Комплексный пакет для глубокой диагностики, профилактического обслуживания, криминалистического восстановления данных, аудита сети и HUD-телеметрии для Windows.",
btnSetup: "Скачать установщик (Setup.exe)",
btnExe: "Скачать исполняемый файл (.exe)",
navSim: "Симулятор UI",
navTools: "33 Инструмента",
navMedia: "Скриншоты и видео",
navEnc: "Техническая энциклопедия",
navDl: "⬇ Скачать",
voiceOn: "🤖 ГОЛОС ВКЛ",
voiceOff: "🤖 ГОЛОС ВЫКЛ",
voiceTestPhrase: "Здравствуйте, я Весна, ваш голосовой помощник в Master Commander."
}
}
};

