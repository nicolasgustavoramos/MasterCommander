/* ==========================================================================
   MASTER COMMANDER v1.0.0 — BASE DE DATOS CIENTÍFICA DE CÓDIGO Y AUDITORÍA
   Cobertura 100 % de los 52 archivos (102,439 líneas) + Diagnóstico Forense
   ========================================================================== */

window.MC_DATA_CODE = {
  files: [
    // --- CONFIGURACIÓN Y BUILD ---
    { path: "MasterCommander\\MasterCommander.sln", group: "Configuración & Build", lines: 24, role: "Solución Visual Studio 17", summary: "Define los perfiles Debug y Release vinculados a MasterCommander.csproj (.NET 9.0 WPF x64).", details: ["Plataforma de destino forzada a x64 en el proyecto.", "Compatibilidad con MSBuild 17.14+ y dotnet CLI."] },
    { path: "MasterCommander\\MasterCommander.csproj", group: "Configuración & Build", lines: 112, role: "Proyecto Principal .NET 9.0 WPF", summary: "Configura net9.0-windows x64, AllowUnsafeBlocks=true, COM Shell32, 6 paquetes NuGet y target ObfuscarMasterCommander.", details: ["Paquetes NuGet: org.k2fsa.sherpa.onnx (1.12.26), PortAudioSharp2 (1.0.6), QuestPDF (2024.3.10), System.IO.Hashing (9.0.0), System.Management (9.0.0), Microsoft.VisualBasic (10.3.0).", "Target MSBuild post-publish ejecuta obfuscar.console obfuscar.xml sobre MasterCommander.dll."] },
    { path: "MasterCommander\\obfuscar.xml", group: "Configuración & Build", lines: 16, role: "Reglas de Ofuscación Release", summary: "Protege los campos internos (RenameFields=true, HidePrivateApi=true) preservando la API pública XAML (KeepPublicApi=true).", details: ["Evita ruptura de enlaces DataBinding y deserialización JSON en tiempo de ejecución."] },
    { path: "MasterCommander\\AssemblyInfo.cs", group: "Configuración & Build", lines: 9, role: "Metadatos de Tema WPF", summary: "Declara ThemeInfo(ResourceDictionaryLocation.None, ResourceDictionaryLocation.SourceAssembly).", details: ["Resolución nativa de diccionarios de recursos incrustados."] },
    { path: "MasterCommander\\Preparar_Instalador.ps1", group: "Configuración & Build", lines: 90, role: "Pipeline PowerShell de Empaquetado", summary: "Automatiza la publicación Release win-x64, compresión a MasterCommander_Payload.zip y compilación del Setup.", details: ["Limpia artefactos previos y valida la generación del ejecutable final."] },

    // --- NÚCLEO Y VISTAS XAML ---
    { path: "MasterCommander\\App.xaml", group: "Núcleo & Vistas XAML", lines: 553, role: "Diccionario Global de Recursos y Estilos", summary: "Define los 10 tokens DynamicResource (#00FF41, #050505, #FF5555) y 16 ControlTemplates personalizados en Consolas.", details: ["ControlTemplates sin cromo nativo para Button, TextBox, ComboBox, DatePicker, Calendar, ScrollBar, CheckBox, ListBox, DataGrid, ToolTip y ContextMenu.", "Permite intercambio en vivo de los 6 Skins sin reiniciar ventanas."] },
    { path: "MasterCommander\\App.xaml.cs", group: "Núcleo & Vistas XAML", lines: 380, role: "Ciclo de Vida, Instancia Única, UAC y Agente Silencioso", summary: "Controla instancia única vía Win32 SetForegroundWindow/ShowWindow, elevación UAC runas, TTS singleton y modo --silent.", details: ["EjecutarLimpiezaSilenciosa soporta 25 acciones automatizadas invocadas desde el Programador de Tareas.", "Captura global de excepciones no controladas en Logs\\UnhandledExceptions.txt."] },
    { path: "MasterCommander\\MainWindow.xaml", group: "Núcleo & Vistas XAML", lines: 255, role: "Consola Central Cypher Matrix HUD", summary: "Ventana principal sin bordes con barra telemétrica de 7 indicadores, menú lateral de 7 secciones y consola RichTextBox.", details: ["Capa ZIndex=0 reservada a MatrixCanvas; ZIndex=1 aloja la interfaz operativa.", "Incluye interruptor ChkModoSeguro (MODO SIMULACIÓN) activado por defecto."] },
    { path: "MasterCommander\\MainWindow.xaml.cs", group: "Núcleo & Vistas XAML", lines: 21525, role: "Motor Central y 25 Subventanas Dinámicas", summary: "Implementa telemetría Win32 (GetSystemTimes, GlobalMemoryStatusEx), MatrixRainRenderer, puente PowerShell Base64 y todos los módulos administrativos.", details: ["Control de turnos concurrentes mediante SemaphoreSlim(1,1) y CancellationTokenSource.", "Accesibilidad global por hover (EventManager.RegisterClassHandler) conectada a Vesna AI.", "Exportación ejecutiva en PDF mediante QuestPDF con coloreado semántico."] },
    { path: "MasterCommander\\WelcomeWindow.xaml", group: "Núcleo & Vistas XAML", lines: 78, role: "Vista de Bienvenida Multimedia", summary: "Pantalla inicial con vídeo en bucle (background.mp4), lluvia Matrix al 30% y panel de aceptación legal.", details: ["AllowsTransparency=False para acelerar por hardware MediaElement a 60 FPS."] },
    { path: "MasterCommander\\WelcomeWindow.xaml.cs", group: "Núcleo & Vistas XAML", lines: 469, role: "Controlador de Onboarding y Acuerdo Legal", summary: "Gestiona reproducción multimedia, traducción en vivo de cláusulas, lectura párrafo por párrafo con Vesna y transición a QuickGuideWindow/MainWindow.", details: ["Persiste welcome.cfg y VozActivaInicio en general.cfg."] },
    { path: "MasterCommander\\FileRecoveryWindow.xaml", group: "Núcleo & Vistas XAML", lines: 284, role: "Interfaz del Recuperador Forense", summary: "Vista modal para selección de unidad, escaneo MFT/Carving, previsualización en memoria y restauración segura.", details: ["Filtros por categoría (Imágenes, Documentos, Vídeos, Audio, Comprimidos) e indicador de integridad."] },
    { path: "MasterCommander\\FileRecoveryWindow.xaml.cs", group: "Núcleo & Vistas XAML", lines: 2733, role: "Motor Forense Unsafe Raw Disk, MFT y File Carving", summary: "Analiza metadatos $I de Papelera, registros FILE0 de MFT NTFS y sectores físicos raw (\\.\\PhysicalDriveX) con punteros unsafe.", details: ["Detecta más de 25 firmas mágicas binarias (JPEG, PNG, PDF, DOCX/ZIP, MP4, SQLite, etc.).", "Blindaje anti-sobrescritura que impide restaurar en la misma unidad escaneada."] },
    { path: "MasterCommander\\QuickGuideWindow.xaml", group: "Núcleo & Vistas XAML", lines: 136, role: "Interfaz de Guía Interactiva (24 Módulos)", summary: "Ventana modal de aprendizaje paso a paso con índice de capítulos y casilla de omisión al inicio.", details: ["Diseño Cypher HUD consistente con el resto de la suite."] },
    { path: "MasterCommander\\QuickGuideWindow.xaml.cs", group: "Núcleo & Vistas XAML", lines: 521, role: "Controlador de Guía Interactiva y Voz", summary: "Navegación por 24 módulos operativos con narración vocal de Vesna y persistencia en quickguide.cfg.", details: ["Enruta hacia MainWindow cuando se ejecuta en secuencia tras WelcomeWindow."] },
    { path: "MasterCommander\\SupportWindow.xaml", group: "Núcleo & Vistas XAML", lines: 87, role: "Interfaz de Soporte Técnico", summary: "Modal de asistencia oficial SNK Pro Developments, enlaces a GitHub y diagnóstico rápido.", details: ["Acceso directo al portal oficial y reporte de incidencias."] },
    { path: "MasterCommander\\SupportWindow.xaml.cs", group: "Núcleo & Vistas XAML", lines: 412, role: "Lógica de Soporte y Empaquetado Diagnóstico", summary: "Recolecta información técnica del sistema y registros UnhandledExceptions.txt para asistencia.", details: ["Accesibilidad vocal completa en todos los botones y enlaces."] },
    { path: "MasterCommander\\UpdateWindow.xaml", group: "Núcleo & Vistas XAML", lines: 46, role: "Interfaz de Actualizaciones OTA", summary: "Ventana modal con notas de versión, barra de progreso de descarga y comparación de versiones.", details: ["Conectada al flujo de lanzamientos de GitHub Releases."] },
    { path: "MasterCommander\\UpdateWindow.xaml.cs", group: "Núcleo & Vistas XAML", lines: 432, role: "Cliente de Actualizaciones GitHub Releases", summary: "Consulta el manifiesto remoto, compara versiones semánticas (Version.TryParse), descarga el Setup y verifica SHA-256.", details: ["Descarga asíncrona por bloques con progreso porcentual en tiempo real."] },

    // --- ECOSISTEMA DE WIDGETS HUD ---
    { path: "MasterCommander\\WidgetWindow.xaml", group: "Widgets HUD Flotantes", lines: 84, role: "Widget Clásico (Anillos HUD)", summary: "Monitor flotante circular Topmost sin barra de tareas con anillos proporcionales de CPU y RAM.", details: ["Arrastrable libremente por el escritorio mediante DragMove()."] },
    { path: "MasterCommander\\WidgetWindow.xaml.cs", group: "Widgets HUD Flotantes", lines: 131, role: "Lógica Widget Anillos", summary: "Recibe telemetría en vivo desde MainWindow.UpdateData y actualiza arcos vectoriales y métricas.", details: ["Sincronizado automáticamente con el skin visual activo."] },
    { path: "MasterCommander\\WidgetBarWindow.xaml", group: "Widgets HUD Flotantes", lines: 50, role: "Widget HUD (Barra Horizontal)", summary: "Barra compacta flotante diseñada para acoplarse en el borde superior/inferior de pantalla.", details: ["Muestra CPU, RAM, Red, Temperatura, Batería, FPS y Reloj."] },
    { path: "MasterCommander\\WidgetBarWindow.xaml.cs", group: "Widgets HUD Flotantes", lines: 119, role: "Lógica Widget Barra", summary: "Actualiza las cadenas telemétricas en cada tick del monitor principal.", details: ["Consumo mínimo de CPU y memoria."] },
    { path: "MasterCommander\\WidgetGraphWindow.xaml", group: "Widgets HUD Flotantes", lines: 87, role: "Widget Gráficas (Electrocardiograma ECG)", summary: "Monitor flotante con osciloscopio vectorial en vivo de historial de CPU y RAM.", details: ["Trazado Polyline en verde neón (#00FF41) y cian."] },
    { path: "MasterCommander\\WidgetGraphWindow.xaml.cs", group: "Widgets HUD Flotantes", lines: 148, role: "Lógica Osciloscopio ECG", summary: "Gestiona colas deslizantes de muestras y recalcula coordenadas normalizadas en el Canvas.", details: ["Renderizado vectorial fluido sin parpadeos."] },

// --- SERVICIOS CORE Y LOCALIZACIÓN ---
{ path: "MasterCommander\\SpeechService.cs", group: "Servicios Core & IA Vocal", lines: 395, role: "Motor TTS Neuronal Offline (Vesna)", summary: "Envuelve org.k2fsa.sherpa.onnx (VITS-Piper) + PortAudioSharp2/SoundPlayer con inferencia local CPU.", details: ["Control atómico de secuencia (_speechSeq) para interrupción instantánea sin solapamiento.", "Amplificación segura (0%–150%) con Math.Clamp sobre muestras PCM de 16 bits."] },
{ path: "MasterCommander\\LanguageManager.cs", group: "Servicios Core & IA Vocal", lines: 1441, role: "Motor Multilingüe en Vivo (10 Idiomas)", summary: "Traduce dinámicamente todo el árbol visual WPF (ApplyToTree) preservando OrigES y soportando RTL en Árabe.", details: ["Gestiona los 10 idiomas: ES, CA, EN, PT, IT, FR, ZH, HI, AR, RU."] },
{ path: "MasterCommander\\LanguagePackGenerator.cs", group: "Servicios Core & IA Vocal", lines: 377, role: "Generador de Paquetes JSON i18n", summary: "Herramienta invocada con Ctrl+Shift+G que sincroniza y genera los 9 diccionarios externos desde el código fuente.", details: ["Copia automáticamente los JSON actualizados al directorio de salida bin."] },
{ path: "MasterCommander\\HelpContent.cs", group: "Servicios Core & IA Vocal", lines: 1073, role: "Repositorio Documental y Legal", summary: "Contiene el manual técnico LEEME, la enciclopedia de 410 preguntas frecuentes (FAQ), los Términos Legales y DonationConfig.", details: ["Fuente única para la GUI, el buscador FAQ y el Manual Integral en PDF."] },
{ path: "MasterCommander\\PartitionOperations.cs", group: "Servicios Core & IA Vocal", lines: 53, role: "Modelo de Cola Transaccional de Particiones", summary: "Define PartitionActionType (Create, Delete, Resize, Format, Rename) y PartitionOperation.", details: ["Permite encolar, reordenar y auditar operaciones antes de aplicarlas al disco."] },
// --- 10 PAQUETES DE IDIOMA JSON ---
{ path: "MasterCommander\\Languages\\es.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Maestro Español (ES)", summary: "6,403 líneas de claves de localización que sirven como idioma base de toda la suite.", details: ["100% de cobertura de interfaz, tooltips, mensajes y documentación."] },
{ path: "MasterCommander\\Languages\\ca.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Catalán (CA)", summary: "6,403 líneas traducidas con soporte completo de síntesis vocal Vesna.", details: ["Paridad exacta línea por línea con es.json."] },
{ path: "MasterCommander\\Languages\\en.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Inglés (EN)", summary: "6,403 líneas traducidas con soporte completo de síntesis vocal Vesna.", details: ["Paridad exacta línea por línea con es.json."] },
{ path: "MasterCommander\\Languages\\pt.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Portugués (PT)", summary: "6,403 líneas traducidas con soporte completo de síntesis vocal Vesna.", details: ["Paridad exacta línea por línea con es.json."] },
{ path: "MasterCommander\\Languages\\it.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Italiano (IT)", summary: "6,403 líneas traducidas con soporte completo de síntesis vocal Vesna.", details: ["Paridad exacta línea por línea con es.json."] },
{ path: "MasterCommander\\Languages\fr.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Francés (FR)", summary: "6,403 líneas traducidas con soporte completo de síntesis vocal Vesna.", details: ["Paridad exacta línea por línea con es.json."] },
{ path: "MasterCommander\\Languages\\zh.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Chino Simplificado (ZH)", summary: "6,403 líneas traducidas con detección dinámica de modelo ONNX chino.", details: ["Paridad exacta línea por línea con es.json."] },
{ path: "MasterCommander\\Languages\\hi.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Hindi (HI)", summary: "6,403 líneas traducidas en escritura Devanagari.", details: ["Paridad exacta línea por línea con es.json."] },
{ path: "MasterCommander\\Languages\\ar.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Árabe (AR — RTL)", summary: "6,403 líneas traducidas con activación automática de FlowDirection.RightToLeft.", details: ["Paridad exacta línea por línea con es.json."] },
{ path: "MasterCommander\\Languages\ru.json", group: "Paquetes i18n (10 Idiomas)", lines: 6403, role: "Diccionario Ruso (RU)", summary: "6,403 líneas traducidas en alfabeto cirílico.", details: ["Paridad exacta línea por línea con es.json."] },
// --- INSTALADOR Y DESINSTALADOR ---
{ path: "MasterCommanderInstaller\\MasterCommanderInstaller.csproj", group: "Instalador & Desinstalador", lines: 28, role: "Proyecto Instalador Single-File x64", summary: "Genera MasterCommander_Setup_v1.0.0_x64.exe autocontenido con librerías nativas incrustadas.", details: ["Target net9.0-windows x64 con UAC requireAdministrator."] },
{ path: "MasterCommanderInstaller\\app.manifest", group: "Instalador & Desinstalador", lines: 11, role: "Manifiesto UAC Instalador", summary: "Solicita nivel requireAdministrator para escribir en Program Files y Registro.", details: ["Compatibilidad declarada con Windows 10 y 11."] },
{ path: "MasterCommanderInstaller\\App.xaml", group: "Instalador & Desinstalador", lines: 123, role: "Estilos Cypher HUD del Instalador", summary: "Define botones, barras de progreso y contenedores Matrix verde del asistente.", details: ["Coherencia visual total con la aplicación principal."] },
{ path: "MasterCommanderInstaller\\App.xaml.cs", group: "Instalador & Desinstalador", lines: 19, role: "Entrada WPF Instalador", summary: "Inicializa la aplicación WPF del instalador.", details: ["Punto de arranque limpio."] },
{ path: "MasterCommanderInstaller\\MainWindow.xaml", group: "Instalador & Desinstalador", lines: 64, role: "Interfaz Gráfica del Setup", summary: "Selector de idioma, ruta de instalación, opciones de accesos directos y barra de progreso.", details: ["Ventana sin bordes con estética Cypher HUD."] },
{ path: "MasterCommanderInstaller\\MainWindow.xaml.cs", group: "Instalador & Desinstalador", lines: 1109, role: "Motor de Despliegue del Instalador", summary: "Extrae MasterCommander_Payload.zip, copia Uninstall_MasterCommander.exe, crea accesos directos y registra en ARP.", details: ["Incluye narración por voz Vesna durante todo el asistente de instalación."] },
{ path: "MasterCommanderInstaller\\SpeechService.cs", group: "Instalador & Desinstalador", lines: 395, role: "Motor TTS Embebido en Setup", summary: "Proporciona voz neuronal Vesna en el instalador antes de desplegar los archivos.", details: ["Misma arquitectura Sherpa-ONNX thread-safe."] },
{ path: "MasterCommanderInstaller\BridgeStubs.cs", group: "Instalador & Desinstalador", lines: 16, role: "Adaptadores de Compatibilidad Setup", summary: "Puente ligero entre SpeechService y el espacio de nombres del instalador.", details: ["Evita duplicación de dependencias."] },
{ path: "MasterCommanderUninstaller\\MasterCommanderUninstaller.csproj", group: "Instalador & Desinstalador", lines: 24, role: "Proyecto Desinstalador Ofuscado", summary: "Compila Uninstall_MasterCommander.exe Single-File x64 con target ObfuscarUninstaller.", details: ["0 advertencias y 0 errores de compilación."] },
{ path: "MasterCommanderUninstaller\\app.manifest", group: "Instalador & Desinstalador", lines: 10, role: "Manifiesto UAC Desinstalador", summary: "Solicita privilegios de Administrador para limpiar tareas programadas y claves de registro.", details: ["Garantiza desinstalación limpia sin residuos."] },
{ path: "MasterCommanderUninstaller\\obfuscar.xml", group: "Instalador & Desinstalador", lines: 15, role: "Ofuscación Agresiva Uninstaller", summary: "Activa RenameFields, HideStrings, UseUnicodeNames y SuppressIldasm sobre Uninstall_MasterCommander.dll.", details: ["Protección integral del binario de mantenimiento."] },
{ path: "MasterCommanderUninstaller\\Program.cs", group: "Instalador & Desinstalador", lines: 838, role: "Asistente Cypher de Reparación y Desinstalación", summary: "Interfaz Cypher Terminal Pro con voz Vesna para reparar configuración o desinstalar completamente.", details: ["Auto-limpieza final mediante script temporal mc_uninstall_cleanup.bat."] }
],
auditCards: [
{
title: "1. Auditoría de Seguridad Nativa (Win32 / Base64 / Anti-BSOD)",
items: [
"Ejecución PowerShell Base64 (-EncodedCommand): Elimina al 100 % riesgos de inyección de comandos por comillas o caracteres especiales en rutas de usuario.",
"Escudos Anti-Destrucción: Listas negras de carpetas críticas del SO, protección de procesos/servicios del kernel y bloqueo de formateo sobre unidad de sistema.",
"Modo Simulación por Defecto: Impide modificaciones accidentales hasta que el usuario desactiva explícitamente la casilla de seguridad."
]
},
{
title: "2. Auditoría de Rendimiento Gráfico WPF (DirectX 60 FPS)",
items: [
"Diagnóstico: OnRender instancia FormattedText por carácter en cada frame (60 FPS).",
"Mejora Recomendada: Implementar caché de glifos cuantizados (16 niveles alfa) para reducir en un 75 % las asignaciones en Gen0 del Garbage Collector en pantallas 4K."
]
},
{
title: "3. Canal de Actualizaciones OTA y Verificación SHA-256",
items: [
"Diagnóstico: En CheckForUpdatesOnStartup() actualizar la URL de version.json hacia githubusercontent.com.",
"Beneficio: Habilita notificaciones automáticas silenciosas cada vez que publiques un nuevo tag vX.Y.Z en GitHub Releases."
]
},
{
title: "4. Plan de Escalabilidad y Refactorización Parcial (.NET 9)",
items: [
"Diagnóstico: MainWindow.xaml.cs concentra 21,525 líneas en un único archivo.",
"Plan de Refactorización: Dividir en clases parciales (MainWindow.Telemetry.cs, MainWindow.Diagnostics.cs, MainWindow.NetworkAndSecurity.cs, MainWindow.StorageAndCleanup.cs) manteniendo el 100 % de compatibilidad XAML."
]
}
]
};



window.MC_DATA_CODE.auditCards.push(
  { title: "5. Anatomía Forense de 3 Niveles (Papelera $I + MFT FILE0 + File Carving Raw)", items: ["Nivel 1 (Papelera $I/$R): Decodifica la cabecera binaria de metadatos ($I) para reconstruir el tamaño exacto, marca temporal FILETIME y ruta original antes del borrado.", "Nivel 2 (MFT NTFS FILE0): Analiza registros maestros MFT inactivos (bandera de archivo borrado) reconstruyendo cadenas de data-runs y clústeres contiguos o fragmentados.", "Nivel 3 (File Carving Unsafe +25 Firmas Mágicas): Escanea sectores físicos raw (\\.\PhysicalDriveX) detectando cabeceras y pies binarios: JPEG (FF D8 FF), PNG (89 50 4E 47), PDF (25 50 44 46), ZIP/DOCX/XLSX (50 4B 03 04), MP4 (ftyp), SQLite (53 51 4C 69 74 65) y ejecutables PE (4D 5A)."] },
  { title: "6. Auditoría del Motor Neuronal Vesna (Sherpa-ONNX) y 10 Idiomas i18n", items: ["Concurrencia Vocal Thread-Safe: SpeechService implementa contador atómico de secuencia (_speechSeq) para abortar reproducciones anteriores al instante sin solapamientos ni bloqueos UI, aplicando ganancia segura (0 %–150 %) con Math.Clamp sobre PCM de 16 bits.", "Paridad Multilingüe (64,030 líneas JSON): Los 10 archivos Languages\\*.json mantienen sincronización exacta de 6,403 líneas cada uno, con soporte nativo FlowDirection.RightToLeft en Árabe (ar.json)."] }
);
window.MC_DATA_CODE.auditCards.push(
  { title: "7. Auditoría del Ciclo de Despliegue (Setup UAC + Obfuscar + Uninstaller)", items: ["Instalador Single-File x64: Solicita elevación UAC requireAdministrator, extrae MasterCommander_Payload.zip, registra en Agregar o Quitar Programas y ofrece voz Vesna durante toda la instalación.", "Ofuscación Release x64 (Obfuscar): Protege símbolos internos en MasterCommander.dll y aplica ofuscación agresiva (RenameFields, HideStrings, UseUnicodeNames, SuppressIldasm) en Uninstall_MasterCommander.exe.", "Auto-Limpieza Final: El desinstalador elimina binarios, tareas programadas, claves de registro y ejecuta mc_uninstall_cleanup.bat para borrarse a sí mismo sin dejar residuos."] }
);
