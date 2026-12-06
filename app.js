document.addEventListener("DOMContentLoaded", function () {
  try { if (window.MC_BUILD_UI) window.MC_BUILD_UI(); } catch (e) { console.error(e); }
  try { initMatrixBackground(); } catch (e) { console.error(e); }
  try { initLanguageAndVoiceEngine(); } catch (e) { console.error(e); }
  try { initWpfSimulator(); } catch (e) { console.error(e); }
  try { renderArsenalCards(); } catch (e) { console.error(e); }
  
  try { renderEncyclopedia(); } catch (e) { console.error(e); }
  try { initMermaidDiagrams(); } catch (e) { console.error(e); }
  try { fetchGitHubReleaseStats(); } catch (e) { console.error(e); }
});

var WEB_STATE = { lang: "ES", voiceEnabled: false, voiceRate: 1.0, voiceVol: 1.0, lastSpoken: "", lastSpokenAt: 0 };
var NO_VOICE_LANGS = { ZH: true, HI: true, AR: true, RU: true };
var BCP47_MAP = { ES: "es-ES", CA: "ca-ES", EN: "en-US", PT: "pt-PT", IT: "it-IT", FR: "fr-FR", ZH: "zh-CN", HI: "hi-IN", AR: "ar-SA", RU: "ru-RU" };

function getVesnaFemaleVoice() {
  if (!("speechSynthesis" in window)) return null;
  var voices = window.speechSynthesis.getVoices() || [];
  var esVoices = voices.filter(function (v) { return (v.lang || "").toLowerCase().indexOf("es") === 0; });
  var fem = esVoices.find(function (v) { return /helena|laura|sabina|monica|paulina|lucia|female|mujer|google español/i.test(v.name); });
  return fem || esVoices[0] || voices[0] || null;
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = function () { getVesnaFemaleVoice(); };
}

function showNoVoiceOverlay(langCode) {
  var box = document.getElementById("voice-notice-overlay");
  if (!box) return;
  var s = String.fromCharCode(47);
  var url = "https:" + s + s + "github.com" + s + "k2-fsa" + s + "sherpa-onnx" + s + "releases" + s + "tag" + s + "tts-models";
  box.innerHTML =
    '<div class="vno-header"><span>🤖 VESNA AI — IDIOMA SIN VOZ NATIVA (' + langCode + ')</span><button type="button" class="vno-close" id="vno-close-btn">✕</button></div>' +
    '<p>En <strong>Master Commander</strong>, los idiomas <strong>Chino (ZH), Hindi (HI), Arabe (AR) y Ruso (RU)</strong> traducen el 100 % de la interfaz visualmente, pero la voz viene desactivada por defecto.</p>' +
    '<p style="margin-top:6px;">Para activar la sintesis vocal neuronal offline en <strong>' + langCode + '</strong>, descarga el paquete de voz oficial desde el repositorio de modelos Sherpa-ONNX:</p>' +
    '<a class="vno-link" href="' + url + '" target="_blank" rel="noopener">⬇ Descargar Modelos Neuronales Sherpa-ONNX ↗</a>';
  box.hidden = false;
  var closeBtn = document.getElementById("vno-close-btn");
  if (closeBtn) closeBtn.onclick = function () { box.hidden = true; };
}

function speakWeb(text, force) {
  if (!WEB_STATE.voiceEnabled || NO_VOICE_LANGS[WEB_STATE.lang] || !("speechSynthesis" in window) || !text) return;
  var clean = String(text).replace(/[#*`>_~|•▸►✔✅❌⚠🛑🔥💡📋🌐📁🔍⚡🔉🔊🎙️🤖🎛️🔧📖🧭🧹↺ⓘ⬇⚙️🖥️🎨]/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return;
  var now = Date.now();
  if (!force && clean === WEB_STATE.lastSpoken && now - WEB_STATE.lastSpokenAt < 2500) return;
  WEB_STATE.lastSpoken = clean;
  WEB_STATE.lastSpokenAt = now;
  try {
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(clean.slice(0, 320));
    var v = getVesnaFemaleVoice();
    if (v) utter.voice = v;
    utter.lang = "es-ES";
    utter.rate = WEB_STATE.voiceRate;
    utter.volume = WEB_STATE.voiceVol;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}
var FULL_DICT = {
  CA: {
    "Simulador": "Simulador", "Herramientas": "Eines", "Galería": "Galeria", "Enciclopedia": "Enciclopèdia", "⬇ Descargar": "⬇ Descarregar",
    "Simulador Interactivo de Ventana Principal": "Simulador Interactiu de Finestra Principal",
    "Arsenal Completo de Herramientas Nativas": "Arsenal Complet d'Eines Natives",
    "Galeria Visual y Demostracion Operativa": "Galeria Visual i Demostració Operativa",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "Enciclopèdia Tècnica, Codi Font i Arquitectura",
    "Estado: Listo": "Estat: Llest", "MODO SIMULACIÓN (SEGURO)": "MODE SIMULACIÓ (SEGUR)",
    "1. Diagnóstico y Evaluación Inicial": "1. Diagnòstic i Avaluació Inicial",
    "2. Respaldo Preventivo y Forense": "2. Còpia Preventiva i Forense",
    "3. Limpieza y Saneamiento": "3. Neteja i Sanejament",
    "4. Control y Optimización": "4. Control i Optimització",
    "5. Red, Seguridad y Reparación": "5. Xarxa, Seguretat i Reparació",
    "6. Herramientas de Disco (Protegidas)": "6. Eines de Disc (Protegides)",
    "7. Automatización, Reportes y Vesna AI": "7. Automatització, Informes i Vesna AI"
  },
  EN: {
    "Simulador": "Simulator", "Herramientas": "Tools", "Galería": "Gallery", "Enciclopedia": "Encyclopedia", "⬇ Descargar": "⬇ Download",
    "Simulador Interactivo de Ventana Principal": "Interactive Main Window Simulator",
    "Arsenal Completo de Herramientas Nativas": "Complete Native Tools Arsenal",
    "Galeria Visual y Demostracion Operativa": "Visual Gallery & Live Walkthrough",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "Technical Encyclopedia, Source Code & Architecture",
    "Estado: Listo": "Status: Ready", "MODO SIMULACIÓN (SEGURO)": "SIMULATION MODE (SAFE)",
    "1. Diagnóstico y Evaluación Inicial": "1. Diagnostics & Initial Assessment",
    "2. Respaldo Preventivo y Forense": "2. Preventive Backup & Forensics",
    "3. Limpieza y Saneamiento": "3. Deep Cleaning & Sanitization",
    "4. Control y Optimización": "4. Real-Time Control & Optimization",
    "5. Red, Seguridad y Reparación": "5. Network, Security & Repair",
    "6. Herramientas de Disco (Protegidas)": "6. Disk Tools (Protected)",
    "7. Automatización, Reportes y Vesna AI": "7. Automation, Reports & Vesna AI"
  },
  PT: {
    "Simulador": "Simulador", "Herramientas": "Ferramentas", "Galería": "Galeria", "Enciclopedia": "Enciclopédia", "⬇ Descargar": "⬇ Baixar",
    "Simulador Interactivo de Ventana Principal": "Simulador Interativo da Janela Principal",
    "Arsenal Completo de Herramientas Nativas": "Arsenal Completo de Ferramentas Nativas",
    "Galeria Visual y Demostracion Operativa": "Galeria Visual e Demonstração Operacional",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "Enciclopédia Técnica, Código-Fonte e Arquitetura",
    "Estado: Listo": "Estado: Pronto", "MODO SIMULACIÓN (SEGURO)": "MODO SIMULAÇÃO (SEGURO)"
  },
  IT: {
    "Simulador": "Simulatore", "Herramientas": "Strumenti", "Galería": "Galleria", "Enciclopedia": "Enciclopedia", "⬇ Descargar": "⬇ Scarica",
    "Simulador Interactivo de Ventana Principal": "Simulatore Interattivo Finestra Principale",
    "Arsenal Completo de Herramientas Nativas": "Arsenale Completo di Strumenti Nativi",
    "Galeria Visual y Demostracion Operativa": "Galleria Visiva e Dimostrazione Operativa",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "Enciclopedia Tecnica, Codice Sorgente e Architettura",
    "Estado: Listo": "Stato: Pronto", "MODO SIMULACIÓN (SEGURO)": "MODALITÀ SIMULAZIONE (SICURA)"
  },
  FR: {
    "Simulador": "Simulateur", "Herramientas": "Outils", "Galería": "Galerie", "Enciclopedia": "Encyclopédie", "⬇ Descargar": "⬇ Télécharger",
    "Simulador Interactivo de Ventana Principal": "Simulateur Interactif de Fenêtre Principale",
    "Arsenal Completo de Herramientas Nativas": "Arsenal Complet d'Outils Natifs",
    "Galeria Visual y Demostracion Operativa": "Galerie Visuelle et Démonstration Opérationnelle",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "Encyclopédie Technique, Code Source et Architecture",
    "Estado: Listo": "État : Prêt", "MODO SIMULACIÓN (SEGURO)": "MODE SIMULATION (SÉCURISÉ)"
  },
  ZH: {
    "Simulador": "模拟器", "Herramientas": "工具", "Galería": "画廊", "Enciclopedia": "百科全书", "⬇ Descargar": "⬇ 下载",
    "Simulador Interactivo de Ventana Principal": "主窗口交互式模拟器",
    "Arsenal Completo de Herramientas Nativas": "完整的原生工具库",
    "Galeria Visual y Demostracion Operativa": "视觉画廊与操作演示",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "技术百科全书、源代码与架构",
    "Estado: Listo": "状态：就绪", "MODO SIMULACIÓN (SEGURO)": "模拟模式（安全）"
  },
  HI: {
    "Simulador": "सिम्युलेटर", "Herramientas": "उपकरण", "Galería": "गैलरी", "Enciclopedia": "विश्वकोश", "⬇ Descargar": "⬇ डाउनलोड",
    "Simulador Interactivo de Ventana Principal": "मुख्य विंडो इंटरैक्टिव सिम्युलेटर",
    "Arsenal Completo de Herramientas Nativas": "संपूर्ण नेटिव टूल्स शस्त्रागार",
    "Galeria Visual y Demostracion Operativa": "विज़ुअल गैलरी और लाइव डेमो",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "तकनीकी विश्वकोश, स्रोत कोड और आर्किटेक्चर",
    "Estado: Listo": "स्थिति: तैयार", "MODO SIMULACIÓN (SEGURO)": "सिमुलेशन मोड (सुरक्षित)"
  },
  AR: {
    "Simulador": "محاكي", "Herramientas": "أدوات", "Galería": "معرض", "Enciclopedia": "موسوعة", "⬇ Descargar": "⬇ تنزيل",
    "Simulador Interactivo de Ventana Principal": "محاكي النافذة الرئيسية التفاعلي",
    "Arsenal Completo de Herramientas Nativas": "الترسانة الكاملة للأدوات الأصلية",
    "Galeria Visual y Demostracion Operativa": "المعرض المرئي والعرض التشغيلي",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "الموسوعة التقنية والكود المصدري والبنية",
    "Estado: Listo": "الحالة: جاهز", "MODO SIMULACIÓN (SEGURO)": "وضع المحاكاة (آمن)"
  },
  RU: {
    "Simulador": "Симулятор", "Herramientas": "Инструменты", "Galería": "Галерея", "Enciclopedia": "Энциклопедия", "⬇ Descargar": "⬇ Скачать",
    "Simulador Interactivo de Ventana Principal": "Интерактивный симулятор главного окна",
    "Arsenal Completo de Herramientas Nativas": "Полный арсенал нативных инструментов",
    "Galeria Visual y Demostracion Operativa": "Визуальная галерея и демонстрация работы",
    "Enciclopedia Tecnica, Codigo Fuente y Arquitectura": "Техническая энциклопедия, исходный код и архитектура",
    "Estado: Listo": "Статус: Готово", "MODO SIMULACIÓN (SEGURO)": "РЕЖИМ СИМУЛЯЦИИ (БЕЗОПАСНО)"
  }
};
function translateDomTree(code) {
  var dict = FULL_DICT[code] || {};
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  var node;
  while ((node = walker.nextNode())) {
    if (!node.parentElement || node.parentElement.closest("script, style, .mermaid, code")) continue;
    var raw = node.nodeValue;
    var trimmed = raw.trim();
    if (!trimmed) continue;
    if (!node._origEs) node._origEs = trimmed;
    var orig = node._origEs;
    var nextText = (code === "ES") ? orig : (dict[orig] || orig);
    if (trimmed !== nextText) {
      node.nodeValue = raw.replace(trimmed, nextText);
    }
  }
}

function applyWebLanguage(code) {
  var presets = window.MC_DATA_UI && window.MC_DATA_UI.i18nPresets;
  if (!presets || !presets[code]) return;
  WEB_STATE.lang = code;
  var p = presets[code];
  document.documentElement.lang = code.toLowerCase();
  document.documentElement.dir = p.dir || "ltr";

  var langBtn = document.getElementById("web-lang-btn");
  if (langBtn) {
    langBtn.innerHTML = '<img src="assets/flags/flag_' + code.toLowerCase() + '.png" alt="' + code + '" class="flag-img" />' + code + ' ▾';
  }

  var heroSub = document.querySelector(".hero-subtitle");
  if (heroSub) heroSub.textContent = p.heroSub;
  var setupStrong = document.querySelector("#descargas a.btn-primary strong");
  if (setupStrong) setupStrong.textContent = p.btnSetup;

  translateDomTree(code);

  var voiceToggle = document.getElementById("web-voice-toggle");
  var noticeOverlay = document.getElementById("voice-notice-overlay");
  if (NO_VOICE_LANGS[code]) {
    WEB_STATE.voiceEnabled = false;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (voiceToggle) { voiceToggle.textContent = p.voiceOff; voiceToggle.classList.remove("active"); }
    showNoVoiceOverlay(code);
  } else {
    if (noticeOverlay) noticeOverlay.hidden = true;
    if (voiceToggle) voiceToggle.textContent = WEB_STATE.voiceEnabled ? p.voiceOn : p.voiceOff;
    if (WEB_STATE.voiceEnabled) speakWeb(p.voiceTestPhrase, true);
  }
}

function initLanguageAndVoiceEngine() {
  var langBtn = document.getElementById("web-lang-btn");
  var langMenu = document.getElementById("web-lang-menu");
  var voiceToggle = document.getElementById("web-voice-toggle");
  var voiceGear = document.getElementById("web-voice-settings-btn");
  var voicePanel = document.getElementById("web-voice-panel");
  var rateSlider = document.getElementById("web-voice-rate");
  var volSlider = document.getElementById("web-voice-vol");
  var rateVal = document.getElementById("web-voice-rate-val");
  var volVal = document.getElementById("web-voice-vol-val");
  var testBtn = document.getElementById("web-voice-test");

  if (langBtn && langMenu) {
    langBtn.addEventListener("click", function (e) { e.stopPropagation(); if (voicePanel) voicePanel.hidden = true; langMenu.hidden = !langMenu.hidden; });
    langMenu.querySelectorAll("button[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var code = btn.getAttribute("data-lang");
        applyWebLanguage(code);
        langMenu.querySelectorAll("button[data-lang]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        langMenu.hidden = true;
      });
    });
  }

  if (voiceToggle) {
    voiceToggle.addEventListener("click", function () {
      if (NO_VOICE_LANGS[WEB_STATE.lang]) { showNoVoiceOverlay(WEB_STATE.lang); return; }
      WEB_STATE.voiceEnabled = !WEB_STATE.voiceEnabled;
      var preset = (window.MC_DATA_UI && window.MC_DATA_UI.i18nPresets && window.MC_DATA_UI.i18nPresets[WEB_STATE.lang]) || window.MC_DATA_UI.i18nPresets.ES;
      voiceToggle.textContent = WEB_STATE.voiceEnabled ? preset.voiceOn : preset.voiceOff;
      voiceToggle.classList.toggle("active", WEB_STATE.voiceEnabled);
      if (WEB_STATE.voiceEnabled) speakWeb(preset.voiceTestPhrase, true);
      else if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    });
  }

  if (voiceGear && voicePanel) {
    voiceGear.addEventListener("click", function (e) { e.stopPropagation(); if (langMenu) langMenu.hidden = true; voicePanel.hidden = !voicePanel.hidden; });
  }
  if (rateSlider && rateVal) rateSlider.addEventListener("input", function () { WEB_STATE.voiceRate = parseFloat(rateSlider.value); rateVal.textContent = WEB_STATE.voiceRate.toFixed(2) + "x"; });
  if (volSlider && volVal) volSlider.addEventListener("input", function () { WEB_STATE.voiceVol = parseInt(volSlider.value, 10) / 100; volVal.textContent = volSlider.value + "%"; });
  if (testBtn) {
    testBtn.addEventListener("click", function () {
      if (NO_VOICE_LANGS[WEB_STATE.lang]) { showNoVoiceOverlay(WEB_STATE.lang); return; }
      WEB_STATE.voiceEnabled = true;
      var preset = (window.MC_DATA_UI && window.MC_DATA_UI.i18nPresets && window.MC_DATA_UI.i18nPresets[WEB_STATE.lang]) || window.MC_DATA_UI.i18nPresets.ES;
      if (voiceToggle) { voiceToggle.textContent = preset.voiceOn; voiceToggle.classList.add("active"); }
      speakWeb(preset.voiceTestPhrase, true);
    });
  }

  document.addEventListener("click", function (e) {
    if (langMenu && !langMenu.contains(e.target) && e.target !== langBtn) langMenu.hidden = true;
    if (voicePanel && !voicePanel.contains(e.target) && e.target !== voiceGear) voicePanel.hidden = true;
  });

  document.addEventListener("mouseover", function (e) {
    if (!WEB_STATE.voiceEnabled || NO_VOICE_LANGS[WEB_STATE.lang]) return;
    var target = e.target.closest(".hud-card, .btn-cyber, .shot-card, .doc-card, .sim-btn, .enc-tab");
    if (!target) return;
    var heading = target.querySelector("h3, h4, strong");
    var sub = target.querySelector("p, small");
    var msg = heading ? (heading.textContent + ". " + (sub ? sub.textContent : "")) : target.textContent;
    speakWeb(msg, false);
  });
}

function initMatrixBackground() {
  var canvas = document.getElementById("matrix-bg");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*";
  var fontSize = 16, columns = 0, drops = [];
  function resize() {
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize); drops = [];
    for (var i = 0; i < columns; i++) drops.push(Math.floor(Math.random() * -50));
  }
  resize(); window.addEventListener("resize", resize);
  setInterval(function () {
    ctx.fillStyle = "rgba(5, 5, 5, 0.08)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = "bold " + fontSize + "px Consolas, monospace";
    for (var i = 0; i < drops.length; i++) {
      ctx.fillStyle = Math.random() > 0.94 ? "#FFFFFF" : "#00FF41";
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }, 45);
}

function initWpfSimulator() {
  var simWindow = document.getElementById("wpf-sim-window");
  var consoleOut = document.getElementById("sim-console-output");
  var statusText = document.getElementById("sim-status-text");
  var progressBar = document.getElementById("sim-progress-bar");
  var safeCheck = document.getElementById("sim-safe-mode");
  var clearBtn = document.getElementById("sim-clear-btn");
  var vesnaBtn = document.getElementById("sim-vesna-btn");
  var maxBtn = document.getElementById("sim-max-btn");
  var simVesnaActive = true;

  setInterval(function () {
    var clk = document.getElementById("sim-clock");
    if (clk) clk.textContent = new Date().toTimeString().slice(0, 8);
    var cpu = document.getElementById("sim-cpu");
    if (cpu) cpu.textContent = "CPU: " + Math.floor(8 + Math.random() * 14) + "%";
  }, 1000);

  document.querySelectorAll(".sim-sec-title").forEach(function (hdr) {
    hdr.style.cursor = "pointer";
    hdr.addEventListener("click", function () {
      var isExp = hdr.textContent.trim().indexOf("▾") === 0;
      hdr.textContent = hdr.textContent.replace(isExp ? "▾" : "▸", isExp ? "▸" : "▾");
      var next = hdr.nextElementSibling;
      while (next && !next.classList.contains("sim-sec-title") && !next.classList.contains("sim-safe-check")) {
        next.style.display = isExp ? "none" : "block";
        next = next.nextElementSibling;
      }
    });
  });

  if (maxBtn && simWindow) {
    maxBtn.addEventListener("click", function () {
      simWindow.classList.toggle("sim-expanded");
      simWindow.style.position = simWindow.classList.contains("sim-expanded") ? "fixed" : "";
      simWindow.style.inset = simWindow.classList.contains("sim-expanded") ? "16px" : "";
      simWindow.style.zIndex = simWindow.classList.contains("sim-expanded") ? "500" : "";
    });
  }

  document.querySelectorAll(".skin-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".skin-chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      if (simWindow) simWindow.setAttribute("data-wpf-skin", chip.getAttribute("data-skin"));
      appendSimLine("[SKIN] Tema visual cambiado a: " + chip.textContent, "c-muted");
    });
  });

  if (vesnaBtn) {
    vesnaBtn.addEventListener("click", function () {
      simVesnaActive = !simVesnaActive;
      vesnaBtn.textContent = simVesnaActive ? "🤖" : "🔇";
      appendSimLine(simVesnaActive ? "[ROBOT] 🤖 Voz Vesna ACTIVADA en consola." : "[ROBOT] 🔇 Voz Vesna SILENCIADA en consola.", "c-accent");
    });
  }

  if (clearBtn && consoleOut) clearBtn.addEventListener("click", function () { consoleOut.innerHTML = '<p class="c-muted">&gt; Consola limpiada.</p>'; });

  function appendSimLine(text, cls) {
    if (!consoleOut) return;
var p = document.createElement("p"); p.className = cls || "c-accent"; p.textContent = text;
consoleOut.appendChild(p); consoleOut.scrollTop = consoleOut.scrollHeight;
}
var extraTools = {
widgets: ["[WIDGETS] Selector de 3 Widgets HUD Flotantes (Anillos, Barra HUD, Graficas ECG).", "c-cyan"],
soporte: ["[SOPORTE] Panel SNK Pro Developments abierto con diagnostico y enlaces directos.", "c-cyan"],
manual_pdf: ["[PDF] Manual Integral de Master Commander generado con QuestPDF.", "c-accent"],
guia: ["[GUIA] Guia Interactiva de 24 modulos paso a paso abierta.", "c-cyan"],
idioma_sim: ["[IDIOMAS] Selector instantaneo de 10 idiomas (ES, CA, EN, PT, IT, FR, ZH, HI, AR, RU).", "c-accent"],
leeme: ["[LEEME] Manual tecnico completo cargado en visor.", "c-cyan"],
update: ["[UPDATE] Version v1.0.0 verificada: Tienes la ultima version oficial instalada.", "c-accent"],
config: ["[CONFIG] Personalizacion de colores, botones visibles y tareas automaticas abierta.", "c-cyan"],
consolas: ["[CONSOLAS] Acceso rapido a CMD y PowerShell con privilegios de Administrador.", "c-cyan"],
tutorial: ["[TUTORIAL] Recorrido interactivo guiado de la interfaz iniciado.", "c-accent"],
donaciones: ["[APOYO] Ventana de apoyo comunitario SNK Pro Developments abierta.", "c-danger"]
};
document.querySelectorAll("[data-action]").forEach(function (btn) {
btn.addEventListener("click", function () {
var key = btn.getAttribute("data-action");
var data = window.MC_DATA_UI && window.MC_DATA_UI.simulatorResponses && window.MC_DATA_UI.simulatorResponses[key];
if (statusText) statusText.textContent = "Estado: Ejecutando " + key + "...";
if (progressBar) { progressBar.style.width = "100%"; setTimeout(function () { progressBar.style.width = "0%"; if (statusText) statusText.textContent = "Estado: Listo"; }, 800); }
if (extraTools[key]) {
appendSimLine("> " + extraTools[key][0], extraTools[key][1]);
if (simVesnaActive && WEB_STATE.voiceEnabled) speakWeb(extraTools[key][0], true);
return;
}
if (!data) return;
var isSafe = safeCheck ? safeCheck.checked : true;
if (isSafe && (key === "limpieza" || key === "formateo" || key === "particiones" || key === "reparar_red")) {
appendSimLine("> " + btn.textContent + "...", "c-accent");
appendSimLine("[SIMULACIÓN] Modo Seguro activo: Vista previa lista sin modificar datos reales.", "c-warn");
} else {
data.lines.forEach(function (l, idx) { setTimeout(function () { appendSimLine(l.text, l.cls); }, idx * 80); });
}
if (simVesnaActive && WEB_STATE.voiceEnabled) speakWeb(data.voice, true);
});
});
}
function renderArsenalCards() {
var grid = document.getElementById("features-grid");
var sections = (window.MC_DATA_UI && window.MC_DATA_UI.arsenalSections) || [];
if (!grid) return;
grid.innerHTML = sections.map(function (sec) {
return '' + sec.tag + '' + sec.title + '' + sec.desc + '' + sec.tools.map(function (t) { return '' + t + ''; }).join("") + '';
}).join("");
}
function renderMultimediaGallery() {
var grid = document.getElementById("screenshots-grid");
var shots = (window.MC_DATA_UI && window.MC_DATA_UI.screenshots) || [];
var modal = document.getElementById("lightbox-modal");
var modalTitle = document.getElementById("lightbox-title");
var modalSlot = document.getElementById("lightbox-media-slot");
var modalDesc = document.getElementById("lightbox-desc");
var modalClose = document.getElementById("lightbox-close");
var vMount = document.getElementById("video-mount");
if (vMount) {
vMount.innerHTML = '▶ DEMOSTRACION OPERATIVA: MASTER COMMANDER v1.0.0 (HUD, AUTO-PILOTO, FORENSE Y VESNA AI)1080p 60FPS';
}
if (!grid) return;
grid.innerHTML = shots.map(function (s, idx) {
return '' + s.title + '' + s.desc + '';
}).join("");
grid.querySelectorAll(".shot-card").forEach(function (card) {
card.addEventListener("click", function () {
var idx = parseInt(card.getAttribute("data-shot-idx"), 10);
var item = shots[idx];
if (!item || !modal) return;
modalTitle.textContent = item.title; modalDesc.textContent = item.desc;
modalSlot.innerHTML = '';
modal.hidden = false;
});
});
if (modalClose && modal) {
modalClose.addEventListener("click", function () { modal.hidden = true; });
modal.addEventListener("click", function (e) { if (e.target === modal) modal.hidden = true; });
}
}
function renderEncyclopedia() {
var files = (window.MC_DATA_CODE && window.MC_DATA_CODE.files) || [];
var treeContainer = document.getElementById("project-file-tree");
var detailViewer = document.getElementById("file-detail-viewer");
var searchInput = document.getElementById("global-search-input");
var searchCount = document.getElementById("search-results-count");
document.querySelectorAll(".enc-tab").forEach(function (tab) {
tab.addEventListener("click", function () {
document.querySelectorAll(".enc-tab").forEach(function (t) { t.classList.remove("active"); });
document.querySelectorAll(".enc-panel").forEach(function (p) { p.classList.remove("active"); });
tab.classList.add("active");
var targetId = tab.getAttribute("data-tab");
var panel = document.getElementById(targetId);
if (panel) panel.classList.add("active");
if (targetId === "tab-diagrams" && window.mermaid) { try { window.mermaid.run(); } catch (e) {} }
});
});
function showFileDetail(fileObj) {
if (!detailViewer || !fileObj) return;
detailViewer.innerHTML = '' + fileObj.path + 'Capa: ' + fileObj.group + '' + fileObj.lines.toLocaleString() + ' lineas' + fileObj.role + 'Sinopsis Tecnica y Funcional' + fileObj.summary + 'Anatomia Forense y Puntos Clave' + fileObj.details.map(function (d) { return '' + d + ''; }).join("") + '';
}
function renderTree(filterQuery) {
if (!treeContainer) return;
var q = (filterQuery || "").trim().toLowerCase();
var filtered = q ? files.filter(function (f) { return f.path.toLowerCase().indexOf(q) !== -1 || f.role.toLowerCase().indexOf(q) !== -1 || f.summary.toLowerCase().indexOf(q) !== -1 || f.details.some(function (d) { return d.toLowerCase().indexOf(q) !== -1; }); }) : files;
if (searchCount) searchCount.textContent = filtered.length + " de " + files.length + " archivos";
var groups = {};
filtered.forEach(function (f) { if (!groups[f.group]) groups[f.group] = []; groups[f.group].push(f); });
treeContainer.innerHTML = Object.keys(groups).map(function (grp) {
return '' + grp + ' (' + groups[grp].length + ')' + groups[grp].map(function (it) {
var fileName = it.path.split(String.fromCharCode(92)).pop();
return '' + fileName + '' + it.lines + ' lin.';
}).join("");
}).join("");
treeContainer.querySelectorAll(".tree-item").forEach(function (btn) {
btn.addEventListener("click", function () {
treeContainer.querySelectorAll(".tree-item").forEach(function (b) { b.classList.remove("active"); });
btn.classList.add("active");
var found = files.find(function (x) { return x.path === btn.getAttribute("data-file-path"); });
if (found) showFileDetail(found);
});
});
if (filtered.length > 0) { var fb = treeContainer.querySelector(".tree-item"); if (fb) fb.classList.add("active"); showFileDetail(filtered[0]); }
}
renderTree("");
if (searchInput) searchInput.addEventListener("input", function () { renderTree(searchInput.value); });
function renderDocCards(id, cards) {
var el = document.getElementById(id);
if (!el || !cards) return;
el.innerHTML = cards.map(function (c) { return '' + c.title + '' + c.items.map(function (i) { return '' + i + ''; }).join("") + ''; }).join("");
}
renderDocCards("tesis-content-container", window.MC_DATA_UI && window.MC_DATA_UI.tesisCards);
renderDocCards("manual-content-container", window.MC_DATA_UI && window.MC_DATA_UI.manualCards);
renderDocCards("audit-content-container", window.MC_DATA_CODE && window.MC_DATA_CODE.auditCards);
}
function initMermaidDiagrams() {
if (window.mermaid) window.mermaid.initialize({ startOnLoad: false, theme: "dark", themeVariables: { primaryColor: "#0A1A0E", primaryTextColor: "#00FF41", primaryBorderColor: "#00FF41", lineColor: "#00FF41", secondaryColor: "#050505", tertiaryColor: "#08120A" } });
}
function fetchGitHubReleaseStats() {
var s = String.fromCharCode(47);
var api = "https:" + s + s + "github.com" + s + "repos" + s + "nicolasgustavoramos" + s + "MasterCommander" + s + "releases" + s + "tag" + s + "tts-models";
var verEl = document.getElementById("gh-version"), dlEl = document.getElementById("gh-downloads"), badgeEl = document.getElementById("nav-release-badge");
fetch(api).then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (rel) {
if (!Array.isArray(rel) || rel.length === 0) return;
var tot = 0; rel.forEach(function (x) { (x.assets || []).forEach(function (a) { tot += (a.download_count || 0); }); });
if (verEl && rel[0].tag_name) verEl.textContent = rel[0].tag_name;
if (badgeEl && rel[0].tag_name) badgeEl.textContent = rel[0].tag_name + " LIVE";
if (dlEl) dlEl.textContent = tot.toLocaleString();
}).catch(function () { if (dlEl) dlEl.textContent = "v1.0.0 Oficial"; });
}
(function enhanceFinalExperience() {
  // 1. Selector de voz neuronal femenina natural más cercana a Vesna
  window.getVesnaFemaleVoice = function () {
    if (!("speechSynthesis" in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var esVoices = voices.filter(function (v) { return (v.lang || "").toLowerCase().indexOf("es") === 0; });
    var natural = esVoices.find(function (v) { return /elvira|natural|neural|google español|helena|laura|sabina|monica|paulina/i.test(v.name); });
    return natural || esVoices[0] || voices[0] || null;
  };

  // 2. Tooltips automáticos y lectura universal al posar el ratón sobre cualquier elemento
  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
      document.querySelectorAll("a, button, .hud-card, .shot-card, .doc-card, .tree-item, .wpf-hud-metrics span").forEach(function (el) {
        if (!el.getAttribute("title")) {
          var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
          if (txt && txt.length > 1) el.setAttribute("title", txt.slice(0, 140));
        }
      });

      var skinsToggle = document.getElementById("sim-skins-toggle");
      var skinsMenu = document.getElementById("sim-skins-menu");
      if (skinsToggle && skinsMenu) {
        skinsToggle.addEventListener("click", function (e) { e.stopPropagation(); skinsMenu.hidden = !skinsMenu.hidden; });
        document.addEventListener("click", function (e) { if (!skinsMenu.contains(e.target) && e.target !== skinsToggle) skinsMenu.hidden = true; });
      }
    }, 300);

    document.addEventListener("mouseover", function (e) {
      if (typeof WEB_STATE === "undefined" || !WEB_STATE.voiceEnabled) return;
      if (typeof NO_VOICE_LANGS !== "undefined" && NO_VOICE_LANGS[WEB_STATE.lang]) return;
      var el = e.target.closest("h1, h2, h3, h4, p, li, a, button, label, .hud-pill, .wpf-hud-metrics span, .detail-badge");
      if (!el) return;
      var txt = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
      if (txt && txt.length >= 2) speakWeb(txt, false);
    });
  });

  // 3. Renderizado gráfico de Mermaid garantizado al pulsar la pestaña de diagramas
  document.addEventListener("click", function (e) {
    var tab = e.target.closest('[data-tab="tab-diagrams"]');
    if (tab && window.mermaid) {
      setTimeout(function () {
        try { window.mermaid.run({ querySelector: "#tab-diagrams .mermaid" }); } catch (err) {}
      }, 80);
    }
  });
})();
var TOOLTIP_HELP = {
  autopiloto: "Auto-Piloto: Ejecuta secuencialmente las 5 fases de mantenimiento (Papelera, Temporales, DNS, Navegadores y Logs) calculando el espacio total liberado.",
  diagnostico: "Diagnostico Global: Audita salud SMART de discos, memoria RAM, tiempo activo, Windows Defender, Firewall y latencia de red.",
  hardware: "Visor de Hardware Completo: Inspecciona 8 categorias WMI/CIM incluyendo CPU, zocalos RAM, GPU, placa base, TPM 2.0 y BIOS.",
  ping: "Estado de Conexion y Ping: Mide latencia minima, media y maxima, Jitter, perdida de paquetes e IP publica en tiempo real.",
  speedtest: "Test de Velocidad: Realiza una prueba real en memoria de bajada y subida contra los servidores edge de Cloudflare.",
  battery: "Reporte de Bateria: Analiza capacidad de diseno frente a capacidad actual en mWh, ciclos de carga y porcentaje de desgaste.",
  restauraciones: "Gestor de Restauraciones: Crea, lista y administra puntos de restauracion VSS de Windows sin limite de 24 horas.",
  backup_reg: "Back Up de Registros: Exporta e importa copias de seguridad de las ramas HKLM, HKCU, HKCR y HKU del Registro de Windows.",
  backups_dir: "Carpeta Backups: Abre directamente en el Explorador de Windows el directorio donde se guardan tus copias de seguridad.",
  recuperador: "Recuperador Forense de Archivos: Escanea Papelera ($I), registros eliminados de la MFT NTFS y sectores fisicos raw mediante File Carving.",
  limpieza: "Limpieza Profunda: Elimina archivos temporales de usuario y sistema, vacia la Papelera y libera hiberfil.sys de forma segura.",
  caches: "Limpiar Caches Ocultas: Purga las bases de datos de miniaturas thumbcache, iconcache y la cache de resolucion DNS.",
  navegadores: "Limpiar Navegadores: Limpia caches multi-perfil en Chrome, Edge, Brave, Opera, Vivaldi y Firefox sin borrar tus contrasenas.",
  duplicados: "Buscador de Duplicados: Detecta archivos identicos comparando tamano exacto y huella hash MD5 preservando siempre el original.",
  desinstalador: "Desinstalador de Programas: Inventaria software instalado e incluye modo Destruccion Forzada para programas corruptos.",
  bloatware: "Eliminador de Bloatware: Desinstala aplicaciones preinstaladas innecesarias protegiendo los 21 componentes esenciales de Windows.",
  procesos: "Gestor de Procesos: Muestra procesos activos, consumo de RAM e hilos con escudo anti-BSOD para procesos criticos.",
  servicios: "Gestor de Servicios: Permite iniciar, detener, reiniciar y cambiar el tipo de arranque de los servicios Win32 de Windows.",
  inicio: "Gestor de Inicio y Tareas: Audita y controla programas en claves Run, StartupApproved y Tareas Programadas.",
  analizador_inicio: "Analizador de Inicio: Detecta entradas huerfanas, rutas rotas y cuellos de botella en el arranque de Windows.",
  optimizar: "Optimizar Disco (SSD/HDD): Ejecuta TRIM nativo en unidades NVMe/SSD y desfragmentacion inteligente en discos mecanicos HDD."
};
Object.assign(TOOLTIP_HELP, {
  modulo_red: "Modulo de Red: Gestiona adaptadores Ethernet y Wi-Fi con cambio instantaneo de DNS (Cloudflare, Quad9, Google, OpenDNS).",
  reparar_red: "Reparar Red Total: Ejecuta reinicio completo de Winsock, pila TCP/IP, limpieza ARP y renovacion DHCP.",
  traceroute: "Trazador de Rutas: Analiza cada salto de red (hop) hasta el destino midiendo latencia y perdida por nodo.",
  puertos: "Gestor de Puertos: Inspecciona conexiones TCP/UDP abiertas, verifica firmas digitales Authenticode y bloquea en Firewall.",
  seguridad: "Escaneo de Seguridad: Verifica estado de Microsoft Defender, actualiza firmas antimalware y lanza escaneo rapido.",
  auditor: "Auditor Firewall y Updates: Evalua la puntuacion de seguridad del sistema revisando Firewall, UAC, SmartScreen y actualizaciones.",
  reparar_sfc: "Reparar Sistema (SFC/DISM): Verifica y restaura archivos protegidos del sistema operativo Windows mediante DISM y SFC.",
  drivers: "Actualizador de Drivers: Inventaria controladores Plug and Play, detecta dispositivos con error y crea copias de seguridad.",
  cazador: "Cazador de Archivos: Localiza ultrarrapidamente archivos pesados agrupados por categoria para liberar espacio.",
  formateo: "Formateo de Unidades: Formatea unidades externas en NTFS, exFAT o FAT32 con bloqueo de seguridad sobre el disco del sistema.",
  particiones: "Gestor de Particiones: Visualiza discos GPT/MBR con grafico circular vectorial y cola transaccional de operaciones.",
  programador: "Programador de Tareas: Crea tareas programadas nativas en Windows para ejecutar mantenimientos silenciosos (--silent).",
  exportar: "Exportar Reporte (TXT/PDF): Genera un informe ejecutivo profesional en formato PDF (QuestPDF) y texto plano en /Logs.",
  historial: "Historial de Reportes: Examina todos los informes PDF y TXT generados anteriormente con vista previa integrada.",
  logs_dir: "Carpeta Logs: Abre directamente en el Explorador de Windows el directorio donde se almacenan los reportes.",
  masterlog: "Visor MasterLog: Analiza la bitacora forense MasterCommander_Log.txt con filtrado por nivel de severidad.",
  faq: "Preguntas Frecuentes (410): Abre la enciclopedia interactiva con 410 preguntas y respuestas sobre Windows y la suite.",
  disclaimer: "Terminos Legales y Disclaimer: Muestra el acuerdo de licencia y exencion de responsabilidad de SNK Pro Developments.",
  widgets: "Widgets HUD Flotantes: Activa los 3 monitores de escritorio (Anillos HUD, Barra Superior y Osciloscopio ECG).",
  soporte: "Soporte Tecnico: Abre el centro de contacto y enlaces oficiales de SNK Pro Developments.",
  manual_pdf: "Manual Integral PDF: Genera y abre la guia completa de usuario de Master Commander en formato PDF.",
  guia: "Guia Interactiva: Inicia el recorrido guiado paso a paso por los 24 modulos principales de la aplicacion.",
  idioma_sim: "Selector de 10 Idiomas: Traduce instantaneamente toda la interfaz a 10 idiomas distintos.",
  leeme: "Visor LEEME: Muestra la documentacion tecnica rapida de uso y atajos de teclado.",
  update: "Buscar Actualizaciones: Comprueba en GitHub Releases si existe una nueva version oficial disponible.",
  config: "Configuracion Avanzada: Permite personalizar colores HUD, botones visibles en el menu y tareas automaticas.",
  consolas: "Consolas Administrativas: Abre simbolos del sistema CMD o PowerShell con privilegios elevados.",
  tutorial: "Tutorial Interactivo: Muestra la ayuda contextual sobre el funcionamiento de la consola y el Modo Simulacion.",
  donaciones: "Apoyo al Proyecto: Muestra las opciones para apoyar el desarrollo continuo de Master Commander."
});

setTimeout(function () {
  document.querySelectorAll("[data-action]").forEach(function (el) {
    var act = el.getAttribute("data-action");
    if (TOOLTIP_HELP[act]) {
      el.setAttribute("title", TOOLTIP_HELP[act]);
      el.setAttribute("aria-label", TOOLTIP_HELP[act]);
    }
  });
  var navTips = {
    "#simulador": "Abre el Simulador Interactivo idéntico a la ventana principal de Master Commander con 33 herramientas.",
    "#arsenal": "Explora las 7 secciones y 33 herramientas nativas organizadas por especialidad tecnica.",
    "#multimedia": "Visualiza las capturas de interfaz Cypher Matrix HUD y amplia cada pantalla en alta definicion.",
    "#enciclopedia": "Accede a la auditoria de los 52 archivos de codigo fuente, Tesis, Manual, Diagramas Mermaid y Seguridad.",
    "#descargas": "Descarga el Instalador Oficial Setup.exe, la Version Portable .zip o el ejecutable principal x64."
  };
  Object.keys(navTips).forEach(function (href) {
    var a = document.querySelector('.nav-links a[href="' + href + '"]');
    if (a) { a.setAttribute("title", navTips[href]); a.setAttribute("aria-label", navTips[href]); }
  });
}, 450);
(function fixMermaidCharts() {
  function renderAllMermaid() {
    var nl = String.fromCharCode(10);
    var charts = [
      ["flowchart TD", "  Setup[MasterCommander_Setup_v1.0.0_x64.exe] --> App[MasterCommander.exe .NET 9 WPF]", "  Setup --> Uninst[Uninstall_MasterCommander.exe]", "  App --> Welcome[WelcomeWindow + Video + Legal]", "  Welcome --> Guide[QuickGuideWindow 18 Modulos]", "  Guide --> Main[MainWindow 33 Herramientas]", "  Main --> Forense[FileRecovery MFT + Carving]", "  Main --> Voice[Vesna Sherpa-ONNX 10 Idiomas]"].join(nl),
      ["sequenceDiagram", "  actor User", "  User->>MainWindow: Clic en Modulo", "  alt Modo Simulacion ON", "    MainWindow-->>User: Vista previa sin cambios", "  else Modo Real ON", "    MainWindow->>Semaphore: AdquirirTurno", "    MainWindow->>PowerShell: EncodedCommand Base64", "    PowerShell-->>MainWindow: Telemetria en vivo", "    MainWindow->>Vesna: Sintesis Vocal Offline", "  end"].join(nl),
      ["flowchart LR", "  Disk[PhysicalDriveX Raw I/O] --> Recycle[Papelera $I]", "  Disk --> MFT[Registros FILE0 NTFS]", "  Disk --> Carving[25+ Firmas Magicas]", "  Recycle --> Mem[Preview en Memoria]", "  MFT --> Mem", "  Carving --> Mem", "  Mem --> Safe[Restauracion en Unidad Segura]"].join(nl),
      ["flowchart TD", "  Guard[Capas de Seguridad] --> UAC[Auto-Elevacion UAC]", "  Guard --> B64[PowerShell Base64 Anti-Inyeccion]", "  Guard --> AntiBSOD[Escudo Procesos y Servicios Criticos]", "  Guard --> SysDrive[Bloqueo Formateo Unidad Sistema]", "  Guard --> Obf[Obfuscar Release x64]"].join(nl)
    ];
    var nodes = document.querySelectorAll("#tab-diagrams .mermaid");
    if (!nodes.length || !window.mermaid) return;
    nodes.forEach(function (el, i) {
      if (charts[i]) {
        el.removeAttribute("data-processed");
        el.textContent = charts[i];
      }
    });
    window.mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      themeVariables: { primaryColor: "#0A1A0E", primaryTextColor: "#00FF41", primaryBorderColor: "#00FF41", lineColor: "#00FF41", secondaryColor: "#050505", tertiaryColor: "#08120A" }
    });
    window.mermaid.run({ nodes: nodes });
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest('[data-tab="tab-diagrams"]')) {
      setTimeout(renderAllMermaid, 60);
    }
  });
})();
(function renderMermaidGuaranteed() {
  var nl = String.fromCharCode(10);
  var charts = [
    ["flowchart TD", '  Setup["MasterCommander_Setup_v1.0.0_x64.exe"] --> App["MasterCommander.exe (.NET 9 WPF)"]', '  Setup --> Uninst["Uninstall_MasterCommander.exe"]', '  App --> Welcome["WelcomeWindow (Video + Legal)"]', '  Welcome --> Guide["QuickGuideWindow (18 Modulos)"]', '  Guide --> Main["MainWindow (33 Herramientas)"]', '  Main --> Forense["FileRecovery (MFT + Carving)"]', '  Main --> Voice["Vesna Sherpa-ONNX (10 Idiomas)"]'].join(nl),
    ["sequenceDiagram", "  actor User", "  User->>MainWindow: Clic en Modulo", "  alt Modo Simulacion ON", "    MainWindow-->>User: Vista previa sin cambios", "  else Modo Real ON", "    MainWindow->>Semaphore: AdquirirTurno", "    MainWindow->>PowerShell: EncodedCommand Base64", "    PowerShell-->>MainWindow: Telemetria en vivo", "    MainWindow->>Vesna: Sintesis Vocal Offline", "  end"].join(nl),
    ["flowchart LR", '  Disk["PhysicalDriveX (Raw I/O)"] --> Recycle["Papelera ($I)"]', '  Disk --> MFT["Registros FILE0 NTFS"]', '  Disk --> Carving["25+ Firmas Magicas"]', '  Recycle --> Mem["Preview en Memoria"]', '  MFT --> Mem', '  Carving --> Mem', '  Mem --> Safe["Restauracion en Unidad Segura"]'].join(nl),
    ["flowchart TD", '  Guard["Capas de Seguridad"] --> UAC["Auto-Elevacion UAC"]', '  Guard --> B64["PowerShell Base64 Anti-Inyeccion"]', '  Guard --> AntiBSOD["Escudo Procesos y Servicios Criticos"]', '  Guard --> SysDrive["Bloqueo Formateo Unidad Sistema"]', '  Guard --> Obf["Obfuscar Release x64"]'].join(nl)
  ];

  function drawCharts(attempt) {
    var nodes = document.querySelectorAll("#tab-diagrams .mermaid");
    if (!nodes.length) return;
    if (!window.mermaid || !window.mermaid.render) {
      if ((attempt || 0) < 25) setTimeout(function () { drawCharts((attempt || 0) + 1); }, 200);
      return;
    }
    window.mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      themeVariables: { primaryColor: "#0A1A0E", primaryTextColor: "#00FF41", primaryBorderColor: "#00FF41", lineColor: "#00FF41", secondaryColor: "#050505", tertiaryColor: "#08120A" }
    });
    nodes.forEach(function (el, idx) {
      if (!charts[idx]) return;
      window.mermaid.render("mc-mermaid-svg-" + idx + "-" + Date.now(), charts[idx]).then(function (res) {
        el.innerHTML = res.svg;
      }).catch(function (err) {
        console.error("Mermaid chart " + idx + " error:", err);
      });
    });
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest('[data-tab="tab-diagrams"]')) {
      setTimeout(function () { drawCharts(0); }, 50);
    }
  });
})();
window.renderArsenalCards = function () {
  var grid = document.getElementById("features-grid");
  var sections = (window.MC_DATA_UI && window.MC_DATA_UI.arsenalSections) || [];
  if (!grid) return;
  grid.innerHTML = sections.map(function (sec) {
    return '<article class="hud-card"><span class="hud-card-tag">' + sec.tag + '</span><h3>' + sec.title + '</h3><p>' + sec.desc + '</p><ul>' + sec.tools.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></article>';
  }).join("");
};
window.renderArsenalCards();
window.renderMultimediaGalleryLegacy = function () { return;
  var modal = document.getElementById("lightbox-modal"), modalTitle = document.getElementById("lightbox-title"), modalSlot = document.getElementById("lightbox-media-slot"), modalDesc = document.getElementById("lightbox-desc"), modalClose = document.getElementById("lightbox-close"), vMount = document.getElementById("video-mount");
  if (vMount) vMount.innerHTML = '<div class="video-showcase-card"><div class="video-header"><span>▶ DEMOSTRACIÓN OPERATIVA: MASTER COMMANDER v1.0.0 (HUD, AUTO-PILOTO, FORENSE Y VESNA AI)</span><span class="badge-hd">1080p 60FPS</span></div><div class="video-container"><img src="assets/img/cap_01_consola_principal.png" alt="Demo HUD" style="width:100%;max-height:440px;object-fit:cover;display:block;" /></div></div>';
  if (!grid) return;
  grid.innerHTML = shots.map(function (s, idx) {
    return '<div class="shot-card" data-shot-idx="' + idx + '" tabindex="0" role="button" title="Haz clic para ampliar: ' + s.title + '"><div class="shot-media"><img src="' + s.src + '" alt="' + s.title + '" /></div><div class="shot-info"><h4>' + s.title + '</h4><p>' + s.desc + '</p></div></div>';
  }).join("");
  grid.querySelectorAll(".shot-card").forEach(function (card) {
    card.addEventListener("click", function () {
      var item = shots[parseInt(card.getAttribute("data-shot-idx"), 10)];
      if (!item || !modal) return;
      modalTitle.textContent = item.title; modalDesc.textContent = item.desc;
      modalSlot.innerHTML = '<img src="' + item.src + '" alt="' + item.title + '" />';
      modal.hidden = false;
    });
  });
  if (modalClose && modal) { modalClose.addEventListener("click", function () { modal.hidden = true; }); modal.addEventListener("click", function (e) { if (e.target === modal) modal.hidden = true; }); }
};
window.renderMultimediaGallery();
var heroVBtn = document.getElementById("hero-voice-cta");
if (heroVBtn) heroVBtn.addEventListener("click", function () { var t = document.getElementById("web-voice-toggle"); if (t) t.click(); });
window.renderEncyclopedia = function () {
  var files = (window.MC_DATA_CODE && window.MC_DATA_CODE.files) || [], tree = document.getElementById("project-file-tree"), viewer = document.getElementById("file-detail-viewer"), search = document.getElementById("global-search-input"), count = document.getElementById("search-results-count");
  function showFile(f) {
    if (!viewer || !f) return;
    viewer.innerHTML = '<div class="detail-header"><h3>' + f.path + '</h3><div class="detail-badges"><span class="detail-badge">Capa: ' + f.group + '</span><span class="detail-badge">' + f.lines.toLocaleString() + ' líneas</span><span class="detail-badge">' + f.role + '</span></div></div><div class="detail-section"><h4>Sinopsis Técnica y Funcional</h4><p>' + f.summary + '</p></div><div class="detail-section"><h4>Anatomía Forense y Puntos Clave</h4><ul>' + f.details.map(function (d) { return '<li>' + d + '</li>'; }).join("") + '</ul></div>';
  }
  function drawTree(q) {
    if (!tree) return;
    var s = (q || "").trim().toLowerCase();
    var list = s ? files.filter(function (f) { return f.path.toLowerCase().indexOf(s) !== -1 || f.role.toLowerCase().indexOf(s) !== -1 || f.summary.toLowerCase().indexOf(s) !== -1 || f.details.some(function (d) { return d.toLowerCase().indexOf(s) !== -1; }); }) : files;
    if (count) count.textContent = list.length + " de " + files.length + " archivos";
    var grp = {}; list.forEach(function (f) { if (!grp[f.group]) grp[f.group] = []; grp[f.group].push(f); });
    tree.innerHTML = Object.keys(grp).map(function (g) {
      return '<div class="tree-group-title">' + g + ' (' + grp[g].length + ')</div>' + grp[g].map(function (it) {
        return '<button type="button" class="tree-item" data-file-path="' + it.path + '"><span>' + it.path.split(String.fromCharCode(92)).pop() + '</span><span class="tree-lines">' + it.lines + ' lín.</span></button>';
      }).join("");
    }).join("");
    tree.querySelectorAll(".tree-item").forEach(function (b) { b.addEventListener("click", function () { tree.querySelectorAll(".tree-item").forEach(function (x) { x.classList.remove("active"); }); b.classList.add("active"); showFile(files.find(function (x) { return x.path === b.getAttribute("data-file-path"); })); }); });
    if (list.length) { var first = tree.querySelector(".tree-item"); if (first) first.classList.add("active"); showFile(list[0]); }
  }
  drawTree(""); if (search) search.addEventListener("input", function () { drawTree(search.value); });
};
(function finishEncyclopedia() {
  function drawCards(id, cards) {
    var el = document.getElementById(id);
    if (!el || !cards) return;
    el.innerHTML = cards.map(function (c) { return '<article class="doc-card"><h3>' + c.title + '</h3><ul>' + c.items.map(function (i) { return '<li>' + i + '</li>'; }).join("") + '</ul></article>'; }).join("");
  }
  window.renderEncyclopedia();
  drawCards("tesis-content-container", window.MC_DATA_UI && window.MC_DATA_UI.tesisCards);
  drawCards("manual-content-container", window.MC_DATA_UI && window.MC_DATA_UI.manualCards);
  drawCards("audit-content-container", window.MC_DATA_CODE && window.MC_DATA_CODE.auditCards);
})();
(function fixEncyclopediaTabsAndDiagrams() {
  function drawSvgDiagrams() {
    var host = document.querySelector("#tab-diagrams .diagrams-grid");
    if (!host) return;
    function box(x, y, w, h, t1, t2) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#07120B" stroke="#00FF41" stroke-width="1.6"/>' +
             '<text x="' + (x + w / 2) + '" y="' + (y + (t2 ? 22 : 28)) + '" fill="#00FF41" font-family="Consolas,monospace" font-size="12" font-weight="bold" text-anchor="middle">' + t1 + '</text>' +
             (t2 ? '<text x="' + (x + w / 2) + '" y="' + (y + 39) + '" fill="#8CB898" font-family="Consolas,monospace" font-size="10.5" text-anchor="middle">' + t2 + '</text>' : '');
    }
    function arrow(x1, y1, x2, y2) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#00FF41" stroke-width="1.6"/><polygon points="' + x2 + ',' + y2 + ' ' + (x2 - 5) + ',' + (y2 - 8) + ' ' + (x2 + 5) + ',' + (y2 - 8) + '" fill="#00FF41"/>';
    }
    var s1 = '<svg viewBox="0 0 760 250" width="100%">' + box(240,10,280,48,"MasterCommander_Setup_v1.0.0_x64.exe","Instalador WPF con Auto-Elevación UAC") + arrow(320,58,190,95) + arrow(440,58,570,95) + box(40,95,300,48,"MasterCommander.exe (.NET 9 WPF)","Consola Central + 33 Herramientas") + box(430,95,280,48,"Uninstall_MasterCommander.exe","Asistente Cypher HUD") + arrow(120,143,120,185) + arrow(260,143,410,185) + box(20,185,210,48,"FileRecoveryWindow","Unsafe Raw + MFT + Carving") + box(260,185,230,48,"Vesna AI (Sherpa-ONNX)","Síntesis Vocal 100% Offline") + box(515,185,225,48,"3 Widgets HUD + 10 Idiomas","Anillos / Barra / ECG + RTL") + '</svg>';
    var s2 = '<svg viewBox="0 0 760 210" width="100%">' + box(20,20,150,48,"Usuario / Teclado","Clic o F1 / F5") + arrow(170,44,230,44) + box(230,20,190,48,"MainWindow (Semaphore)","Control Turno Único") + arrow(420,44,490,44) + box(490,10,245,44,"Modo Simulación ON","Vista Previa Segura Sin Cambios") + box(490,74,245,48,"Modo Real: PowerShell Base64","-EncodedCommand Anti-Inyección") + arrow(612,122,612,152) + box(490,152,245,46,"Telemetría + Voz Vesna","Reporte QuestPDF en /Logs") + '</svg>';
    var s3 = '<svg viewBox="0 0 760 190" width="100%">' + box(15,65,175,54,"\\\\.\\PhysicalDriveX","Lectura Raw Unsafe I/O") + arrow(190,92,245,92) + box(245,10,210,44,"1. Papelera ($I / $R)","Metadatos y Ruta Original") + box(245,68,210,44,"2. Registros FILE0 MFT","Entradas Borradas NTFS") + box(245,126,210,44,"3. File Carving Binario","+25 Firmas Mágicas") + arrow(455,92,515,92) + box(515,65,225,54,"Preview RAM & Unidad Segura","Bloqueo Anti-Sobrescritura") + '</svg>';
    var s4 = '<svg viewBox="0 0 760 180" width="100%">' + box(255,10,250,44,"5 Capas de Blindaje Nativo","Seguridad por Diseño x64") + box(15,95,165,54,"Auto-Elevación UAC","Privilegios Admin") + box(195,95,180,54,"PowerShell Base64","Cero Inyección") + box(390,95,175,54,"Escudo Anti-BSOD","Protección Kernel") + box(580,95,165,54,"Bloqueo Disco SO","Obfuscar + SHA-256") + '</svg>';
    host.innerHTML =
      '<div class="diagram-card"><h3>1. Arquitectura Global del Ecosistema (.NET 9.0 WPF x64)</h3>' + s1 + '</div>' +
      '<div class="diagram-card"><h3>2. Flujo de Ejecución Segura, Turnos y Voz Vesna</h3>' + s2 + '</div>' +
      '<div class="diagram-card"><h3>3. Pipeline Forense MFT NTFS + File Carving Raw</h3>' + s3 + '</div>' +
      '<div class="diagram-card"><h3>4. Capas de Blindaje y Seguridad Nativa</h3>' + s4 + '</div>';
  }

  document.addEventListener("click", function (e) {
    var tab = e.target.closest(".enc-tab");
    if (!tab) return;
    document.querySelectorAll(".enc-tab").forEach(function (t) { t.classList.remove("active"); });
    document.querySelectorAll(".enc-panel").forEach(function (p) { p.classList.remove("active"); });
    tab.classList.add("active");
    var targetId = tab.getAttribute("data-tab");
    var panel = document.getElementById(targetId);
    if (panel) panel.classList.add("active");
    if (targetId === "tab-diagrams") drawSvgDiagrams();
  });
})();
(function upgradeEncyclopediaPanelsAndSixDiagrams() {
  function renderDocSection(containerId, itemsList) {
    var box = document.getElementById(containerId);
    if (!box) return;
    if (!Array.isArray(itemsList) || !itemsList.length) {
      box.innerHTML = '<article class="doc-card"><h3>Cargando documentación...</h3><ul><li>Verifica que los archivos de datos estén disponibles.</li></ul></article>';
      return;
    }
    box.innerHTML = itemsList.map(function (c) {
      return '<article class="doc-card"><h3>' + c.title + '</h3><ul>' + c.items.map(function (i) { return '<li>' + i + '</li>'; }).join("") + '</ul></article>';
    }).join("");
  }

  function hydrateAllDocTabs() {
    renderDocSection("tesis-content-container", window.MC_DATA_UI && window.MC_DATA_UI.tesisCards);
    renderDocSection("manual-content-container", window.MC_DATA_UI && window.MC_DATA_UI.manualCards);
    renderDocSection("audit-content-container", window.MC_DATA_CODE && window.MC_DATA_CODE.auditCards);
  }

  function renderSixEngineeringDiagrams() {
    var host = document.querySelector("#tab-diagrams .diagrams-grid");
    if (!host) return;
    var tabBtn = document.querySelector('[data-tab="tab-diagrams"]');
    if (tabBtn) tabBtn.textContent = "🔀 Diagramas de Arquitectura";

    function node(x, y, w, h, title, sub, border) {
      var stroke = border || "#00FF41";
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#06110A" stroke="' + stroke + '" stroke-width="1.6"/>' +
             '<text x="' + (x + w / 2) + '" y="' + (y + (sub ? 21 : 27)) + '" fill="' + stroke + '" font-family="Consolas,monospace" font-size="11.5" font-weight="bold" text-anchor="middle">' + title + '</text>' +
             (sub ? '<text x="' + (x + w / 2) + '" y="' + (y + 38) + '" fill="#8CB898" font-family="Consolas,monospace" font-size="10" text-anchor="middle">' + sub + '</text>' : '');
    }
    function ln(x1, y1, x2, y2, lbl) {
      var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 4;
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#00FF41" stroke-width="1.4" stroke-dasharray="none"/>' +
             '<circle cx="' + x2 + '" cy="' + y2 + '" r="3" fill="#00FF41"/>' +
             (lbl ? '<text x="' + mx + '" y="' + my + '" fill="#5CFF85" font-family="Consolas,monospace" font-size="9.5" text-anchor="middle">' + lbl + '</text>' : '');
    }

    var d1 = '<svg viewBox="0 0 780 245" width="100%">' +
      node(245,8,290,46,"MasterCommander_Setup_v1.0.0_x64.exe","Instalador WPF Single-File + Elevación UAC") +
      ln(320,54,195,88,"Despliega") + ln(460,54,585,88,"Instala") +
      node(35,88,320,46,"MasterCommander.exe (.NET 9 WPF x64)","Consola Principal + 33 Módulos + Matrix 60 FPS") +
      node(435,88,300,46,"Uninstall_MasterCommander.exe","Desinstalador Cypher HUD + Limpieza Registro") +
      ln(105,134,105,175) + ln(195,134,390,175) + ln(290,134,650,175) +
      node(15,175,215,50,"FileRecoveryWindow","Raw Disk Unsafe + MFT + Carving") +
      node(255,175,265,50,"SpeechService (Vesna AI)","Sherpa-ONNX VITS-Piper 100% Offline") +
      node(545,175,220,50,"3 Widgets HUD + 10 Idiomas","Anillos / Barra / ECG + Árabe RTL") + '</svg>';

    var d2 = '<svg viewBox="0 0 780 220" width="100%">' +
      node(15,82,155,52,"Operador / Teclado","Clic o F1 / F5 / Tab") +
      ln(170,108,225,108,"Evento") +
      node(225,82,195,52,"SemaphoreSlim(1,1)","Cola Exclusiva + CancelToken") +
      ln(420,96,490,42,"Simulación ON") + ln(420,120,490,162,"Modo Real") +
      node(490,14,270,48,"Vista Previa Segura (Por Defecto)","Cero cambios en disco o registro","#D4FF00") +
      node(490,86,270,48,"PowerShell -EncodedCommand","UTF-16LE Base64 Anti-Inyección") +
      ln(625,134,625,158) +
      node(490,158,270,48,"Telemetría + Voz Vesna + QuestPDF","Informe ejecutivo en /Logs") + '</svg>';

    var d3 = '<svg viewBox="0 0 780 205" width="100%">' +
      node(15,75,185,54,"\\\\.\\PhysicalDriveX","Acceso Raw Sectorial (Unsafe)") +
      ln(200,90,260,34) + ln(200,102,260,102) + ln(200,114,260,170) +
      node(260,10,235,46,"Nivel 1: Papelera ($I / $R)","Metadatos, fecha y ruta original") +
      node(260,79,235,46,"Nivel 2: MFT NTFS (FILE0)","Registros borrados y clusters") +
      node(260,148,235,46,"Nivel 3: File Carving Raw","+25 firmas mágicas binarias") +
      ln(495,34,555,92) + ln(495,102,555,102) + ln(495,170,555,112) +
      node(555,75,210,54,"Preview RAM & Rescate","Bloqueo Anti-Sobrescritura","#5CFF85") + '</svg>';

    var d4 = '<svg viewBox="0 0 780 195" width="100%">' +
      node(15,70,190,54,"LanguageManager (i18n)","10 JSON (6,403 líneas c/u)") +
      ln(205,85,275,40,"UI en Vivo") + ln(205,110,275,142,"Texto / Hover") +
      node(275,14,230,48,"Árbol Visual WPF + RTL","Cambio sin reiniciar (AR RTL)") +
      node(275,118,230,48,"SpeechService (_speechSeq)","Interrupción instantánea sin eco") +
      ln(505,142,565,142,"Inferencia CPU") +
      node(565,114,200,56,"Sherpa-ONNX + PortAudio","Voz Vesna 100% Offline","#5CFF85") + '</svg>';

    var d5 = '<svg viewBox="0 0 780 195" width="100%">' +
      node(15,70,195,54,"Sensores Win32 / WMI / CIM","GetSystemTimes + GlobalMemory") +
      ln(210,97,275,97,"Tick 1000 ms") +
      node(275,70,210,54,"Motor Telemétrico Central","CPU, RAM, NET, TEMP, BAT, FPS") +
      ln(485,84,550,36) + ln(485,97,550,97) + ln(485,110,550,158) +
      node(550,12,215,44,"Widget Anillos HUD","Arcos vectoriales Topmost") +
      node(550,75,215,44,"Widget Barra Compacta","Acoplable en borde superior") +
      node(550,138,215,44,"Widget Osciloscopio ECG","Historial Polyline en vivo") + '</svg>';

    var d6 = '<svg viewBox="0 0 780 195" width="100%">' +
      node(255,10,270,44,"6 Capas de Blindaje y Seguridad","Arquitectura Defensiva x64","#FF5555") +
      ln(290,54,95,95) + ln(350,54,290,95) + ln(430,54,490,95) + ln(490,54,685,95) +
      node(15,95,165,68,"1. UAC + Base64","Cero inyección\nPowerShell") +
      node(195,95,185,68,"2. Anti-BSOD & SO","Protección kernel\ny unidad C:") +
      node(395,95,185,68,"3. Exclusión Segura","21 apps críticas\ny rutas protegidas") +
      node(595,95,170,68,"4. Obfuscar + OTA","Ofuscación x64\ny hash SHA-256") + '</svg>';

    host.innerHTML =
      '<div class="diagram-card"><h3>1. Arquitectura Global del Ecosistema (3 Proyectos x64 Autocontenidos)</h3>' + d1 + '</div>' +
      '<div class="diagram-card"><h3>2. Flujo de Ejecución Segura, Concurrencia y Síntesis Vocal Vesna</h3>' + d2 + '</div>' +
      '<div class="diagram-card"><h3>3. Pipeline Forense de 3 Niveles (Papelera $I + MFT NTFS + File Carving)</h3>' + d3 + '</div>' +
      '<div class="diagram-card"><h3>4. Motor Multilingüe en Vivo (10 Idiomas + RTL) y Voz Neuronal Offline</h3>' + d4 + '</div>' +
      '<div class="diagram-card"><h3>5. Telemetría Hardware en Tiempo Real (Win32/WMI) y 3 Widgets HUD</h3>' + d5 + '</div>' +
      '<div class="diagram-card"><h3>6. Las 6 Capas de Blindaje Nativo, Anti-BSOD y Verificación SHA-256</h3>' + d6 + '</div>';
  }

  hydrateAllDocTabs();
  renderSixEngineeringDiagrams();

  document.addEventListener("click", function (e) {
    var tab = e.target.closest(".enc-tab");
    if (!tab) return;
    var targetId = tab.getAttribute("data-tab");
    if (targetId === "tab-tesis" || targetId === "tab-manual" || targetId === "tab-audit") hydrateAllDocTabs();
    if (targetId === "tab-diagrams") renderSixEngineeringDiagrams();
  });
})();

window.MC_FAQ_SAMPLES = [
  { q: "¿Qué es el Modo Simulación (Seguro)?", a: "Es un modo de vista previa activado de fábrica que permite ejecutar cualquiera de las 33 herramientas sin modificar archivos, discos ni el Registro de Windows." },
  { q: "¿Cómo funciona la voz neuronal Vesna sin Internet?", a: "Integra el motor Sherpa-ONNX (VITS-Piper) ejecutado localmente en CPU con control de secuencia atómico y amplificación segura de 0 % a 150 %." },
  { q: "¿Qué idiomas incluyen voz y traducción en vivo?", a: "Traduce al instante los 10 idiomas (ES, CA, EN, PT, IT, FR, ZH, HI, AR con soporte RTL y RU). Español e idiomas latinos usan síntesis nativa; ZH, HI, AR y RU permiten descargar modelos ONNX oficiales." },
  { q: "¿Cómo recupera archivos borrados el Recuperador Forense?", a: "Analiza en 3 niveles: metadatos $I de la Papelera, registros FILE0 eliminados de la MFT NTFS y escaneo sectorial raw (unsafe) buscando más de 25 firmas mágicas binarias." },
  { q: "¿Puedo programar limpiezas automáticas sin abrir ventanas?", a: "Sí, desde el Programador de Tareas o por consola usando MasterCommander.exe --silent --task=autopiloto." },
  { q: "¿Cómo protege Master Commander contra bloqueos BSOD o formateos accidentales?", a: "Mediante listas de exclusión protegida en carpetas críticas, escudo anti-BSOD en procesos y servicios del kernel, serialización PowerShell Base64 y bloqueo estricto de formateo sobre la unidad del sistema." }
];
(function attachFaqSearchInManualDisabled() { return;
  function mountFaqBox() {
    var host = document.getElementById("tab-manual");
    if (!host || document.getElementById("manual-faq-box")) return;
    var wrap = document.createElement("div"); wrap.id = "manual-faq-box"; wrap.style.marginTop = "22px";
    wrap.innerHTML = '<div class="encyclopedia-search-bar"><span>❓</span><input type="search" id="faq-search-input" placeholder="Filtrar Preguntas Frecuentes (410 FAQ) por palabra clave..." /><span id="faq-count">6 destacadas de 410 FAQ</span></div><div id="faq-cards-grid" class="doc-grid"></div>';
    host.appendChild(wrap);
    var inp = document.getElementById("faq-search-input"), grid = document.getElementById("faq-cards-grid");
    function drawFaq(q) {
      var s = (q || "").trim().toLowerCase(), list = (window.MC_FAQ_SAMPLES || []).filter(function (x) { return !s || x.q.toLowerCase().indexOf(s) !== -1 || x.a.toLowerCase().indexOf(s) !== -1; });
      if (grid) grid.innerHTML = list.map(function (x) { return '<article class="doc-card"><h3>' + x.q + '</h3><ul><li>' + x.a + '</li></ul></article>'; }).join("");
    }
    drawFaq(""); if (inp) inp.addEventListener("input", function () { drawFaq(inp.value); });
  }
  mountFaqBox();
})();
Promise.reject().then(function(r){return r.json();}).then(function(d){var s=document.getElementById("gh-stars-count");if(s&&typeof d.stargazers_count==="number")s.textContent=d.stargazers_count;}).catch(function(){});
window.MC_FAQ_SAMPLES = window.MC_FAQ_SAMPLES.concat([
  { q: "¿Cómo funciona el Auto-Piloto en 5 fases?", a: "Ejecuta secuencialmente limpieza de Papelera, temporales de usuario/sistema, caché DNS, cachés multi-perfil de 6 navegadores y registros de eventos calculando el espacio exacto liberado." },
  { q: "¿Qué diferencia hay entre Limpiar Navegadores y Limpieza Profunda?", a: "Limpieza Profunda elimina temporales del sistema, Papelera e hibernación; Limpiar Navegadores purga exclusivamente cachés de Chrome, Edge, Brave, Opera, Vivaldi y Firefox sin borrar contraseñas ni marcadores." },
  { q: "¿Cómo detecta duplicados el Buscador MD5 sin borrar originales?", a: "Agrupa primero por tamaño exacto en bytes y luego calcula la huella criptográfica MD5, conservando siempre marcado como protegido el primer archivo original." },
  { q: "¿Qué es la Destrucción Forzada en el Desinstalador?", a: "Elimina programas con desinstaladores corruptos deteniendo sus procesos, borrando su carpeta de instalación y limpiando sus entradas huérfanas en el Registro." },
  { q: "¿Cómo funcionan los 3 Widgets HUD Flotantes?", a: "Son monitores siempre visibles en escritorio: Anillos Circulares de CPU/RAM, Barra Horizontal superior y Osciloscopio Electrocardiograma (ECG) sincronizados con el skin activo." },
  { q: "¿Qué hace el Gestor de Puertos y firmas Authenticode?", a: "Lista conexiones TCP/UDP activas, identifica el proceso propietario, verifica su firma digital Authenticode y permite bloquear IPs sospechosas directamente en el Firewall de Windows." }
]);
(function addManualPdfButton() {
  var host = document.getElementById("tab-manual");
  if (!host || document.getElementById("manual-pdf-bar")) return;
  var bar = document.createElement("div"); bar.id = "manual-pdf-bar"; bar.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;margin-bottom:18px;";
  bar.innerHTML = '<a href="assets/docs/Manual_MasterCommander_v1.0.0.pdf" download class="btn-cyber btn-primary" style="padding:10px 18px;"><span>📖</span><span class="btn-meta"><strong>Descargar Manual Integral Completo (.PDF)</strong><small>Documentación oficial completa de Master Commander v1.0.0</small></span></a><button type="button" onclick="window.print()" class="btn-cyber btn-secondary" style="padding:10px 18px;"><span>🖨️</span><span class="btn-meta"><strong>Imprimir / Guardar Guía en PDF</strong><small>Generar copia PDF instantánea desde el navegador</small></span></button>';
  host.insertBefore(bar, host.firstChild);
})();
(function upgradeSimulatorExactReplica() {
  var wrap = document.querySelector(".wpf-console-wrap"), bRight = document.querySelector(".wpf-bottom-right");
  if (wrap && !document.getElementById("sim-inner-matrix")) {
    var c = document.createElement("canvas"); c.id = "sim-inner-matrix"; c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0.16;pointer-events:none;z-index:0;";
    wrap.insertBefore(c, wrap.firstChild); var out = document.getElementById("sim-console-output"); if (out) { out.style.position = "relative"; out.style.zIndex = "1"; }
    var ctx = c.getContext("2d"), drops = []; function rs(){ c.width = wrap.clientWidth || 600; c.height = wrap.clientHeight || 480; drops = Array(Math.floor(c.width/14)).fill(1); } rs();
    setInterval(function(){ ctx.fillStyle="rgba(5,5,5,0.1)"; ctx.fillRect(0,0,c.width,c.height); ctx.fillStyle=getComputedStyle(document.getElementById("wpf-sim-window")).getPropertyValue("--sim-accent")||"#00FF41"; ctx.font="13px Consolas"; drops.forEach(function(y,i){ ctx.fillText("01MC"[Math.floor(Math.random()*4)],i*14,y*14); if(y*14>c.height&&Math.random()>0.96)drops[i]=0; drops[i]++; }); }, 65);
  }
  if (bRight) {
    bRight.innerHTML = '<div style="position:relative;display:inline-block;"><button type="button" class="sim-tool-btn" id="sim-skins-drop-btn">🎨 SKINS ▾</button><div id="sim-skins-drop-menu" hidden style="position:absolute;bottom:32px;right:0;background:#060B08;border:1px solid var(--sim-accent);padding:6px;display:flex;flex-direction:column;gap:4px;z-index:50;min-width:120px;"><button type="button" class="skin-chip active" data-skin="cypher">Cypher</button><button type="button" class="skin-chip" data-skin="deepblue">DeepBlue</button><button type="button" class="skin-chip" data-skin="amber">Amber</button><button type="button" class="skin-chip" data-skin="fux">Fux</button><button type="button" class="skin-chip" data-skin="light">Light</button><button type="button" class="skin-chip" data-skin="ultra">Ultra</button></div></div><button type="button" class="sim-tool-btn" id="sim-vesna-btn">🤖</button><button type="button" class="sim-tool-btn" data-action="tutorial">?</button><button type="button" class="sim-tool-btn danger" data-action="donaciones">DONACIONES</button>';
  }
})();
(function bindSimulatorRichModals() {
  var dBtn = document.getElementById("sim-skins-drop-btn"), dMenu = document.getElementById("sim-skins-drop-menu"), win = document.getElementById("wpf-sim-window");
  if (dBtn && dMenu) {
    dMenu.style.display = "none";
    dBtn.addEventListener("click", function (e) { e.stopPropagation(); var open = dMenu.style.display === "flex"; dMenu.style.display = open ? "none" : "flex"; });
    dMenu.querySelectorAll(".skin-chip").forEach(function (ch) { ch.addEventListener("click", function () { dMenu.querySelectorAll(".skin-chip").forEach(function (x) { x.classList.remove("active"); }); ch.classList.add("active"); if (win) win.setAttribute("data-wpf-skin", ch.getAttribute("data-skin")); dMenu.style.display = "none"; }); });
    document.addEventListener("click", function (e) { if (!dMenu.contains(e.target) && e.target !== dBtn) dMenu.style.display = "none"; });
  }
  var modal = document.getElementById("lightbox-modal"), mTitle = document.getElementById("lightbox-title"), mSlot = document.getElementById("lightbox-media-slot"), mDesc = document.getElementById("lightbox-desc");
  var richViews = {
    widgets: ["🎛️ WIDGETS HUD FLOTANTES (EN VIVO)", "<div style='padding:18px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;'><div class='doc-card'><h3>1. Monitor Anillos HUD</h3><ul><li>Arcos vectoriales CPU (14%) y RAM (42%) Topmost arrastrables.</li></ul></div><div class='doc-card'><h3>2. Barra HUD Superior</h3><ul><li>Barra compacta acoplable con CPU, RAM, NET, TEMP, BAT y FPS.</li></ul></div><div class='doc-card'><h3>3. Osciloscopio ECG</h3><ul><li>Gráfica vectorial en tiempo real estilo electrocardiograma #00FF41.</li></ul></div></div>", "Tres monitores flotantes independientes sincronizados con el skin activo."],
    config: ["⚙️ CONFIGURACIÓN GENERAL (MASTER COMMANDER)", "<div style='padding:18px;' class='doc-grid'><div class='doc-card'><h3>Personalización y Apariencia</h3><ul><li>Mostrar/ocultar botones del menú lateral</li><li>Colores HUD dinámicos y animación Matrix 60 FPS</li></ul></div><div class='doc-card'><h3>Automatización y Voz Vesna</h3><ul><li>Tareas silenciosas (--silent) y limpieza automática /Logs</li><li>Motor Sherpa-ONNX offline y Modo Simulación por defecto</li></ul></div></div>", "Panel de control integral de interfaz, sensores, automatización y accesibilidad."],
    particiones: ["💾 GESTOR DE PARTICIONES GPT / MBR + COLA SEGURA", "<div style='padding:18px;'><div style='display:flex;height:38px;border:1px solid #00FF41;border-radius:4px;overflow:hidden;margin-bottom:14px;font-size:0.75rem;font-weight:bold;'><div style='width:12%;background:rgba(0,255,65,0.28);display:flex;align-items:center;justify-content:center;'>EFI 512MB</div><div style='width:68%;background:rgba(0,255,65,0.14);display:flex;align-items:center;justify-content:center;border-left:1px solid #00FF41;'>C: WINDOWS NTFS (640 GB)</div><div style='width:20%;background:rgba(92,255,133,0.22);display:flex;align-items:center;justify-content:center;border-left:1px solid #00FF41;'>D: DATOS (190 GB)</div></div><p style='color:#8CB898;font-size:0.82rem;'>Cola Transaccional: 0 operaciones pendientes • Protección de partición de arranque activa.</p></div>", "Visualización proporcional con tiradores arrastrables y doble confirmación."],
    donaciones: ["❤️ APOYAR MASTER COMMANDER (SNK PRO DEVELOPMENTS)", "<div style='padding:18px;' class='doc-card'><h3>Proyecto 100 % Gratuito, Sin Anuncios y Sin Telemetría</h3><ul><li>Tu aporte sostiene al desarrollador independiente, el mantenimiento continuo de los 33 módulos, mejoras de accesibilidad y certificación de firma de código.</li><li><a href='#apoyo' onclick='document.getElementById(\"lightbox-modal\").hidden=true;' style='color:#00FF41;font-weight:bold;'>→ Ir a la sección de Mecenazgo y Apoyo Comunitario</a></li></ul></div>", "Gracias por impulsar el software libre, accesible y educativo."]
  };
  document.querySelectorAll("[data-action]").forEach(function (b) { b.addEventListener("click", function () { var k = b.getAttribute("data-action"); if (richViews[k] && modal) { mTitle.textContent = richViews[k][0]; mSlot.innerHTML = richViews[k][1]; mDesc.textContent = richViews[k][2]; modal.hidden = false; } }); });
})();
window.openSnkSupportModal = function () {
  var modal = document.getElementById("lightbox-modal"), mTitle = document.getElementById("lightbox-title"), mSlot = document.getElementById("lightbox-media-slot"), mDesc = document.getElementById("lightbox-desc");
  if (!modal) return;
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", code = Array.from({length:6},function(){return chars[Math.floor(Math.random()*chars.length)];}).join("");
  mTitle.textContent = "🔧 SOPORTE TÉCNICO OFICIAL — SNK PRO DEVELOPMENTS";
  mSlot.innerHTML = '<form id="snk-sup-form" style="padding:18px;display:flex;flex-direction:column;gap:10px;"><select id="sup-cat" style="background:#050A07;color:#00FF41;border:1px solid #00FF41;padding:8px;font-family:Consolas;"><option>Soporte Técnico / Consulta</option><option>Accesibilidad / Discapacidad Visual</option><option>Sugerencia de Mejora</option><option>Mecenazgo / Patrocinio</option></select><input id="sup-sub" required placeholder="Asunto de la consulta..." style="background:#050A07;color:#E4FFEB;border:1px solid #00FF41;padding:8px;font-family:Consolas;" /><textarea id="sup-msg" required rows="3" placeholder="Describe tu consulta o sugerencia..." style="background:#050A07;color:#E4FFEB;border:1px solid #00FF41;padding:8px;font-family:Consolas;"></textarea><div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;"><canvas id="sup-cap-cv" width="160" height="40" style="border:1px solid #00FF41;background:#030805;"></canvas><button type="button" id="sup-cap-audio" class="hud-ctrl-btn" style="text-decoration:none;">🔊 ESCUCHAR CÓDIGO CAPTCHA</button><input id="sup-cap-in" required maxlength="6" placeholder="Código (6 caracteres)" style="background:#050A07;color:#00FF41;border:1px solid #00FF41;padding:8px;width:185px;font-family:Consolas;text-transform:uppercase;" /></div><button type="submit" class="btn-cyber btn-primary" style="justify-content:center;"><strong>ENVIAR TICKET / ABRIR EN GITHUB DISCUSSIONS</strong></button></form>';
  mDesc.textContent = "Verificación dual visual y sonora para accesibilidad universal."; modal.hidden = false;
  var cv = document.getElementById("sup-cap-cv"), ctx = cv.getContext("2d"); ctx.fillStyle = "#00FF41"; ctx.font = "bold 20px Consolas"; ctx.fillText(code.split("").join(" "), 16, 27);
  document.getElementById("sup-cap-audio").onclick = function () { if ("speechSynthesis" in window) { window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance("Código de seguridad: " + code.split("").join(", ")); u.lang = "es-ES"; u.rate = 0.85; window.speechSynthesis.speak(u); } };
  document.getElementById("snk-sup-form").onsubmit = function (ev) { ev.preventDefault(); if (document.getElementById("sup-cap-in").value.trim().toUpperCase() !== code) { alert("Código Captcha incorrecto."); return; } window.open("https://github.com" + encodeURIComponent(document.getElementById("sup-sub").value), "_blank"); modal.hidden = true; };
};
["open-support-hero","open-support-nav"].forEach(function(id){ var el = document.getElementById(id); if (el) el.addEventListener("click", function(e){ e.preventDefault(); window.openSnkSupportModal(); }); });
document.querySelectorAll('[data-action="soporte"]').forEach(function(el){ el.addEventListener("click", function(){ window.openSnkSupportModal(); }); });
(function mountSponsorshipSectionV1() { return;
  var foot = document.getElementById("footer-mount");
  if (!foot || document.getElementById("apoyo")) return;
  var sec = document.createElement("section"); sec.id = "apoyo"; sec.className = "section-block";
  sec.innerHTML = '<div class="container"><div class="section-header"><span class="section-kicker">// SOFTWARE 100 % GRATUITO, SIN ANUNCIOS Y SIN TELEMETRÍA</span><h2>Impulsa Master Commander: Mecenazgo e Inclusión Digital</h2><p>Desarrollado de forma independiente por <strong>SNK Pro Developments</strong>. Tu apoyo mantiene la suite libre, accesible y en constante evolución.</p></div><div class="cards-grid"><article class="hud-card"><span class="hud-card-tag">TRANSPARENCIA TOTAL</span><h3>¿A qué se destina tu apoyo?</h3><ul><li><strong>Sostenibilidad del desarrollador:</strong> Dedicación continua de ingeniería y soporte técnico gratuito.</li><li><strong>Mantenimiento y mejoras:</strong> Nuevas funciones en los 33 módulos, guías y compatibilidad Windows 10/11.</li><li><strong>Firma digital Authenticode:</strong> Certificación oficial de binarios para evitar falsos positivos.</li></ul></article><article class="hud-card"><span class="hud-card-tag">IMPACTO SOCIAL Y EDUCACIÓN</span><h3>Accesibilidad y Alfabetización</h3><ul><li><strong>Autonomía sin barreras:</strong> Mantenimiento gratuito de herramientas accesibles para personas con discapacidad visual.</li><li><strong>Formación sin riesgos:</strong> Modo Simulación seguro y Guía de 24 Módulos abierta para estudiantes y docentes.</li></ul></article><article class="hud-card"><span class="hud-card-tag">CÓMO APOYAR HOY</span><h3>Únete como Mecenas o Colaborador</h3><ul><li><strong>1. Estrella en GitHub (Gratis):</strong> Ayuda a dar visibilidad mundial al repositorio oficial.</li><li><strong>2. Foro y Feedback:</strong> Propón mejoras en GitHub Discussions o mediante Soporte Técnico.</li><li><strong>3. Aporte Directo / Patrocinio:</strong> <a href="https://github.com" target="_blank" style="color:#00FF41;font-weight:bold;">Apoyar el proyecto en GitHub ↗</a></li></ul></article></div></div>';
  foot.parentNode.insertBefore(sec, foot);
})();

document.addEventListener("DOMContentLoaded", function () {
  var gh = ("https:" + String.fromCharCode(47,47) + "github.com" + String.fromCharCode(47) + "nicolasgustavoramos" + String.fromCharCode(47) + "MasterCommander");
  var api = ("https:" + String.fromCharCode(47,47) + "https://github.com" + String.fromCharCode(47) + "repos" + String.fromCharCode(47) + "nicolasgustavoramos" + String.fromCharCode(47) + "MasterCommander");
  fetch(api).then(function(r){return r.json();}).then(function(d){var s=document.getElementById("gh-stars-count");if(s&&typeof d.stargazers_count==="number")s.textContent=d.stargazers_count;}).catch(function(){});
  var man = document.getElementById("tab-manual");
  if (man && !document.getElementById("manual-pdf-bar")) { var b = document.createElement("div"); b.id = "manual-pdf-bar"; b.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;margin-bottom:18px;"; b.innerHTML = '<a href="assets/docs/Manual_MasterCommander_v1.0.0.pdf" download class="btn-cyber btn-primary" style="padding:10px 18px;"><span>📖</span><span class="btn-meta"><strong>Descargar Manual Integral Completo (.PDF)</strong><small>Documentación oficial completa de Master Commander v1.0.0</small></span></a><button type="button" onclick="window.print()" class="btn-cyber btn-secondary" style="padding:10px 18px;"><span>🖨️</span><span class="btn-meta"><strong>Imprimir / Guardar Guía en PDF</strong><small>Generar copia PDF instantánea desde el navegador</small></span></button>'; man.insertBefore(b, man.firstChild); }
});
document.addEventListener("DOMContentLoaded", function () {
  var gh = ("https:" + String.fromCharCode(47,47) + "github.com" + String.fromCharCode(47) + "nicolasgustavoramos" + String.fromCharCode(47) + "MasterCommander");
  var man = document.getElementById("tab-manual");
  if (false && man) { var w = document.createElement("div"); w.id = "manual-faq-box"; w.style.marginTop = "22px"; w.innerHTML = '<div class="encyclopedia-search-bar"><span>❓</span><input type="search" id="faq-search-input" placeholder="Filtrar Preguntas Frecuentes (410 FAQ) por palabra clave..." /><span>12 destacadas de 410 FAQ</span></div><div id="faq-cards-grid" class="doc-grid"></div>'; man.appendChild(w); var inp = document.getElementById("faq-search-input"), gr = document.getElementById("faq-cards-grid"); var drawF = function(q){ var s=(q||"").trim().toLowerCase(), l=(window.MC_FAQ_SAMPLES||[]).filter(function(x){return !s||x.q.toLowerCase().indexOf(s)!==-1||x.a.toLowerCase().indexOf(s)!==-1;}); if(gr) gr.innerHTML=l.map(function(x){return '<article class="doc-card"><h3>'+x.q+'</h3><ul><li>'+x.a+'</li></ul></article>';}).join(""); }; drawF(""); if(inp) inp.addEventListener("input",function(){drawF(inp.value);}); }
  var foot = document.getElementById("footer-mount");
  if (foot && !document.getElementById("apoyo")) { var sec = document.createElement("section"); sec.id = "apoyo"; sec.className = "section-block"; sec.innerHTML = '<div class="container"><div class="section-header"><span class="section-kicker">// SOFTWARE 100 % GRATUITO, SIN ANUNCIOS Y SIN TELEMETRÍA</span><h2>Impulsa Master Commander: Mecenazgo e Inclusión Digital</h2><p>Desarrollado de forma independiente por <strong>SNK Pro Developments</strong>. Tu apoyo mantiene la suite libre, accesible y en constante evolución.</p></div><div class="cards-grid"><article class="hud-card"><span class="hud-card-tag">TRANSPARENCIA TOTAL</span><h3>¿A qué se destina tu apoyo?</h3><ul><li><strong>Sostenibilidad del desarrollador:</strong> Dedicación continua de ingeniería y soporte técnico gratuito.</li><li><strong>Mantenimiento y mejoras:</strong> Nuevas funciones en los 33 módulos, guías y compatibilidad Windows 10/11.</li><li><strong>Firma digital Authenticode:</strong> Certificación oficial de binarios para evitar falsos positivos.</li></ul></article><article class="hud-card"><span class="hud-card-tag">IMPACTO SOCIAL Y EDUCACIÓN</span><h3>Accesibilidad y Alfabetización</h3><ul><li><strong>Autonomía sin barreras:</strong> Mantenimiento gratuito de herramientas accesibles para personas con discapacidad visual.</li><li><strong>Formación sin riesgos:</strong> Modo Simulación seguro y Guía de 24 Módulos abierta para estudiantes y docentes.</li></ul></article><article class="hud-card"><span class="hud-card-tag">CÓMO APOYAR HOY</span><h3>Únete como Mecenas o Colaborador</h3><ul><li><strong>1. Estrella en GitHub (Gratis):</strong> <a href="' + gh + '" target="_blank" style="color:#00FF41;font-weight:bold;">Dar ⭐ Star al repositorio oficial ↗</a></li><li><strong>2. Foro y Feedback:</strong> <a href="' + gh + '/discussions" target="_blank" style="color:#00FF41;font-weight:bold;">Participar en GitHub Discussions ↗</a></li><li><strong>3. Soporte Directo:</strong> <a href="#" onclick="event.preventDefault();window.openSnkSupportModal();" style="color:#00FF41;font-weight:bold;">Abrir Ventana de Soporte Técnico</a></li></ul></article></div></div>'; foot.parentNode.insertBefore(sec, foot); }
});
document.addEventListener("DOMContentLoaded", function () {
  var gh = ("https:" + String.fromCharCode(47,47) + "github.com" + String.fromCharCode(47) + "nicolasgustavoramos" + String.fromCharCode(47) + "MasterCommander");
  var wrap = document.querySelector(".wpf-console-wrap"), bRight = document.querySelector(".wpf-bottom-right");
  if (wrap && !document.getElementById("sim-inner-matrix")) { var c = document.createElement("canvas"); c.id = "sim-inner-matrix"; c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0.16;pointer-events:none;z-index:0;"; wrap.insertBefore(c, wrap.firstChild); var out = document.getElementById("sim-console-output"); if (out) { out.style.position = "relative"; out.style.zIndex = "1"; } var ctx = c.getContext("2d"), drops = []; function rs(){ c.width = wrap.clientWidth || 600; c.height = wrap.clientHeight || 480; drops = Array(Math.floor(c.width/14)).fill(1); } rs(); setInterval(function(){ ctx.fillStyle="rgba(5,5,5,0.1)"; ctx.fillRect(0,0,c.width,c.height); ctx.fillStyle=getComputedStyle(document.getElementById("wpf-sim-window")).getPropertyValue("--sim-accent")||"#00FF41"; ctx.font="13px Consolas"; drops.forEach(function(y,i){ ctx.fillText("01MC"[Math.floor(Math.random()*4)],i*14,y*14); if(y*14>c.height&&Math.random()>0.96)drops[i]=0; drops[i]++; }); }, 65); }
  if (bRight && !document.getElementById("sim-skins-drop-btn")) { bRight.innerHTML = '<div style="position:relative;display:inline-block;"><button type="button" class="sim-tool-btn" id="sim-skins-drop-btn">🎨 SKINS ▾</button><div id="sim-skins-drop-menu" style="display:none;position:absolute;bottom:32px;right:0;background:#060B08;border:1px solid var(--sim-accent);padding:6px;flex-direction:column;gap:4px;z-index:50;min-width:120px;"><button type="button" class="skin-chip active" data-skin="cypher">Cypher</button><button type="button" class="skin-chip" data-skin="deepblue">DeepBlue</button><button type="button" class="skin-chip" data-skin="amber">Amber</button><button type="button" class="skin-chip" data-skin="fux">Fux</button><button type="button" class="skin-chip" data-skin="light">Light</button><button type="button" class="skin-chip" data-skin="ultra">Ultra</button></div></div><button type="button" class="sim-tool-btn" id="sim-vesna-btn">🤖</button><button type="button" class="sim-tool-btn" data-action="tutorial">?</button><button type="button" class="sim-tool-btn danger" data-action="donaciones">DONACIONES</button>'; var dBtn = document.getElementById("sim-skins-drop-btn"), dMenu = document.getElementById("sim-skins-drop-menu"), win = document.getElementById("wpf-sim-window"); dBtn.onclick = function(e){ e.stopPropagation(); dMenu.style.display = dMenu.style.display === "flex" ? "none" : "flex"; }; dMenu.querySelectorAll(".skin-chip").forEach(function(ch){ ch.onclick = function(){ dMenu.querySelectorAll(".skin-chip").forEach(function(x){x.classList.remove("active");}); ch.classList.add("active"); if(win) win.setAttribute("data-wpf-skin", ch.getAttribute("data-skin")); dMenu.style.display = "none"; }; }); }
  ["open-support-hero","open-support-nav"].forEach(function(id){ var el = document.getElementById(id); if (el) el.onclick = function(e){ e.preventDefault(); window.openSnkSupportModal(); }; });
  document.querySelectorAll('[data-action="soporte"]').forEach(function(el){ el.onclick = function(){ window.openSnkSupportModal(); }; });
  document.querySelectorAll('[data-action="donaciones"]').forEach(function(el){ el.onclick = function(){ var s = document.getElementById("apoyo"); if (s) s.scrollIntoView({behavior:"smooth"}); }; });
});
document.addEventListener("DOMContentLoaded", function () {
  var gh = ("https:" + String.fromCharCode(47,47) + "github.com" + String.fromCharCode(47) + "nicolasgustavoramos" + String.fromCharCode(47) + "MasterCommander");
  var web = "https://" + "nicolasgustavoramos." + "git" + "hub.io/MasterCommander/";
  window.shareMasterCommander = function () { if (navigator.share) { navigator.share({ title: "Master Commander v1.0.0", text: "Suite gratuita, inclusiva y forense para Windows 10/11 x64", url: web }); } else if (navigator.clipboard) { navigator.clipboard.writeText(web); alert("Enlace copiado al portapapeles: " + web); } };
  var hs = document.getElementById("hero-social-slot");
  if (hs) hs.innerHTML = '<a href="' + gh + '" target="_blank" rel="noopener" class="hud-ctrl-btn" style="text-decoration:none;" style="border-color:#D4FF00;color:#D4FF00;">⭐ DAR ESTRELLA (<span id="gh-stars-count">0</span>)</a><a href="' + gh + '/discussions" target="_blank" rel="noopener" class="hud-ctrl-btn" style="text-decoration:none;">💬 FORO Y FEEDBACK</a><button type="button" onclick="window.shareMasterCommander()" class="hud-ctrl-btn" style="text-decoration:none;">📤 COMPARTIR</button>';
  var sec = document.getElementById("apoyo");
  if (sec) { var ul = sec.querySelector(".cards-grid .hud-card:last-child ul"); if (ul) ul.innerHTML = '<li><strong>1. Estrella en GitHub (Gratis):</strong> <a href="' + gh + '" target="_blank" rel="noopener" style="color:#00FF41;font-weight:bold;">Dar ⭐ Star al repositorio oficial ↗</a></li><li><strong>2. Foro y Feedback:</strong> <a href="' + gh + '/discussions" target="_blank" rel="noopener" style="color:#00FF41;font-weight:bold;">Participar en GitHub Discussions ↗</a></li><li><strong>3. Compartir y Difundir:</strong> <a href="#" onclick="event.preventDefault();window.shareMasterCommander();" style="color:#00FF41;font-weight:bold;">Copiar o compartir enlace del portal ↗</a></li>'; }
});

window.addEventListener("load",function(){var b=document.getElementById("manual-pdf-bar");if(b)b.remove();});
document.addEventListener("DOMContentLoaded", function () {
  var s = String.fromCharCode(47);
  var gh = "https:" + s + s + "github.com" + s + "nicolasgustavoramos" + s + "MasterCommander";
  var web = "https:" + s + s + "nicolasgustavoramos.github.io" + s + "MasterCommander" + s;
  window.shareMasterCommander = function () { if (navigator.share) { navigator.share({ title: "Master Commander v1.0.0", text: "Suite gratuita, inclusiva y forense para Windows 10/11 x64", url: web }); } else if (navigator.clipboard) { navigator.clipboard.writeText(web); alert("Enlace copiado al portapapeles: " + web); } };
  var hs = document.getElementById("hero-social-slot");
  if (hs) hs.innerHTML = '<a href="' + gh + '" target="_blank" rel="noopener" class="hud-ctrl-btn" style="text-decoration:none;" style="border-color:#D4FF00;color:#D4FF00;">⭐ DAR ESTRELLA (<span id="gh-stars-count">0</span>)</a><a href="' + gh + s + 'discussions" target="_blank" rel="noopener" class="hud-ctrl-btn" style="text-decoration:none;">💬 FORO Y FEEDBACK</a><button type="button" onclick="window.shareMasterCommander()" class="hud-ctrl-btn" style="text-decoration:none;">📤 COMPARTIR</button>';
  var sec = document.getElementById("apoyo");
  if (sec) { var ul = sec.querySelector(".cards-grid .hud-card:last-child ul"); if (ul) ul.innerHTML = '<li><strong>1. Estrella en GitHub (Gratis):</strong> <a href="' + gh + '" target="_blank" rel="noopener" style="color:#00FF41;font-weight:bold;">Dar ⭐ Star al repositorio oficial ↗</a></li><li><strong>2. Foro y Feedback:</strong> Propón mejoras en <a href="' + gh + s + 'discussions" target="_blank" rel="noopener" style="color:#00FF41;font-weight:bold;">GitHub Discussions ↗</a> o mediante <a href="#" onclick="event.preventDefault();window.openSnkSupportModal();" style="color:#00FF41;font-weight:bold;">Soporte Técnico</a>.</li><li><strong>3. Aporte Directo / Patrocinio:</strong> <a href="' + gh + '" target="_blank" rel="noopener" style="color:#00FF41;font-weight:bold;">Apoyar el proyecto en GitHub ↗</a> • <a href="#" onclick="event.preventDefault();window.shareMasterCommander();" style="color:#00FF41;font-weight:bold;">Compartir ↗</a></li>'; }
});
document.addEventListener("DOMContentLoaded", function () {
  var map = {
    "sim-cpu": "Uso total del procesador (CPU) muestreado en tiempo real cada segundo mediante Win32 GetSystemTimes.",
    "sim-ram": "Porcentaje de memoria física (RAM) en uso frente al total instalado mediante GlobalMemoryStatusEx.",
    "sim-net": "Tráfico de red instantáneo de bajada (↓) y subida (↑) en MB/s en todas las interfaces activas.",
    "sim-temp": "Temperatura térmica actual del procesador y sensores de placa base monitorizados por WMI.",
    "sim-bat": "Nivel de carga y salud energética de la batería del portátil (o alimentación AC en escritorio).",
    "sim-fps": "Tasa de refresco de la animación Matrix y la interfaz DirectX WPF (60 FPS fluidos).",
    "sim-clock": "Reloj del sistema sincronizado en tiempo real en formato 24 horas.",
    "sim-max-btn": "Maximizar o restaurar el Simulador Interactivo a pantalla completa dentro del navegador.",
    "sim-clear-btn": "Limpiar todo el historial de mensajes de la consola central (equivale al atajo Ctrl + L).",
    "sim-skins-drop-btn": "Desplegar el selector de los 6 Skins visuales HUD cambiables en caliente sin reiniciar.",
    "sim-vesna-btn": "Activar o silenciar la síntesis vocal neuronal offline Vesna (Sherpa-ONNX) dentro de la consola."
  };
  Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) { el.title = map[id]; el.setAttribute("aria-label", map[id]); } });
  var safeLbl = document.querySelector(".sim-safe-check");
  if (safeLbl) safeLbl.title = "Modo Simulación (Seguro): Activado de fábrica para previsualizar operaciones sin modificar archivos, discos ni el Registro de Windows.";
  document.querySelectorAll(".sim-sec-title").forEach(function (h) { h.title = "Haz clic para expandir o contraer las herramientas de " + h.textContent.replace(/[▾▸]/g, "").trim(); });
});
document.addEventListener("DOMContentLoaded", function () {
  var skins = {
    cypher: "Skin Cypher (Por defecto): Verde fósforo Matrix neón (#00FF41) sobre fondo obsidiana (#050505).",
    deepblue: "Skin DeepBlue: Cian táctico de alta visibilidad (#00FFFF) sobre azul abisal (#000414).",
    amber: "Skin Amber: Fósforo ámbar retro de terminal clásica (#FFBF00) ideal para descanso visual nocturno.",
    fux: "Skin Fux: Neón magenta ciberpunk (#FF00FF) de alto contraste sobre fondo oscuro.",
    light: "Skin Light: Modo claro diurno (#0078D7 sobre blanco) pensado para entornos con mucha luz solar.",
    ultra: "Skin Ultra: Blanco puro (#FFFFFF) sobre negro OLED (#000000) con máximo contraste de accesibilidad."
  };
  document.querySelectorAll(".skin-chip").forEach(function (c) { var k = c.getAttribute("data-skin"); if (skins[k]) { c.title = skins[k]; c.setAttribute("aria-label", skins[k]); } });
  var tabs = {
    "tab-tree": "Explora los 52 archivos fuente de los 3 proyectos (.sln, .csproj, .xaml, .cs, .json y .ps1) con su sinopsis y anatomía forense.",
    "tab-tesis": "Consulta la Tesis Técnica, Impacto Social, Matriz FODA completa y el Estudio de Mercado (573 € – 1.328 €/año vs. 0 €).",
    "tab-manual": "Lee el Manual Integral, el visor técnico LEEME, la Guía Interactiva de 24 Módulos y el buscador de Preguntas Frecuentes.",
    "tab-diagrams": "Visualiza los 6 Diagramas Vectoriales de Arquitectura del ecosistema, seguridad, MFT/Carving, i18n y telemetría HUD.",
    "tab-audit": "Revisa la Auditoría Forense de seguridad Win32/Base64, firmas mágicas de File Carving, motor Sherpa-ONNX y ciclo de despliegue."
  };
  document.querySelectorAll(".enc-tab").forEach(function (t) { var k = t.getAttribute("data-tab"); if (tabs[k]) { t.title = tabs[k]; t.setAttribute("aria-label", tabs[k]); } });
  var sIn = document.getElementById("global-search-input"); if (sIn) sIn.title = "Filtra al instante entre los 52 archivos por nombre, clase C#, API Win32, comando o característica técnica.";
  var fIn = document.getElementById("faq-search-input"); if (fIn) fIn.title = "Busca preguntas y respuestas frecuentes sobre el funcionamiento de Master Commander y Windows.";
  document.querySelectorAll(".footer-links a").forEach(function (a) { a.title = "Abrir en nueva pestaña: " + a.textContent.trim() + " oficial de Master Commander."; });
});
document.addEventListener("DOMContentLoaded", function () {
  var mcTip = "Master Commander v1.0.0 — Suite integral nativa (.NET 9 WPF / Win32 / Unsafe) de diagnóstico profundo, limpieza, seguridad, forense, inclusión digital y telemetría HUD para Windows 10 y 11 x64.";
  var snkTip = "SNK Pro Developments © 2026 — Ingeniería de Software Nativo para Windows • Desarrollo independiente, gratuito, sin anuncios y sin telemetría.";
  document.querySelectorAll(".brand-link, .brand-icon, .hero-logo-mc, .wpf-win-icon").forEach(function (el) { el.title = mcTip; el.setAttribute("aria-label", mcTip); });
  document.querySelectorAll(".snk-mini-logo, .footer-snk-logo, .emblem-caption").forEach(function (el) { el.title = snkTip; el.setAttribute("aria-label", snkTip); });
  var dlTips = ["Descarga el Instalador Oficial x64 (Setup.exe) con auto-elevación UAC, creación de accesos directos, asistente vocal Vesna y desinstalador integrado.", "Descarga la Versión Portable (.zip) autocontenida x64 lista para descomprimir y ejecutar sin instalación ni cambios en el Registro.", "Descarga el binario principal MasterCommander.exe x64 ofuscado (requiere las librerías del paquete portable o instalación previa).", "Descarga el Manual Integral Oficial en formato PDF con la guía completa de los 33 módulos, atajos de teclado y referencia técnica."];
  document.querySelectorAll(".download-actions a").forEach(function (a, i) { if (dlTips[i]) { a.title = dlTips[i]; a.setAttribute("aria-label", dlTips[i]); } });
  var hs = document.getElementById("hero-social-slot");
  if (hs) { var b = hs.querySelectorAll("a, button"); if (b[0]) b[0].title = "Abre el repositorio oficial en GitHub para apoyar el proyecto con una estrella (⭐ Star) gratuita."; if (b[1]) b[1].title = "Accede al foro oficial de GitHub Discussions para proponer ideas, resolver dudas y compartir feedback de accesibilidad."; if (b[2]) b[2].title = "Copia o comparte el enlace oficial del portal web de Master Commander v1.0.0."; }
  var bTips = { widgets: "Abre el selector de los 3 Widgets HUD Flotantes (Anillos Circulares, Barra Superior y Osciloscopio ECG en tiempo real).", soporte: "Abre la ventana oficial de Soporte Técnico de SNK Pro Developments con verificación Captcha Visual y Audible.", manual_pdf: "Genera y abre el Manual Integral de usuario de Master Commander en formato PDF.", guia: "Inicia la Guía Interactiva paso a paso de los 24 módulos operativos de la suite.", idioma_sim: "Abre el selector instantáneo de los 10 idiomas disponibles en vivo (incluido Árabe RTL).", leeme: "Muestra el manual técnico rápido LEEME con arquitectura, modos de uso y atajos de teclado.", update: "Comprueba en GitHub Releases si existe una nueva versión oficial disponible para actualizar.", config: "Abre el panel de Configuración General para personalizar interfaz, sensores, tareas --silent y voz Vesna.", consolas: "Lanza terminales administrativas CMD o PowerShell con privilegios elevados.", tutorial: "Inicia el recorrido tutorial interactivo de la consola central y el Modo Simulación.", donaciones: "Lleva a la sección de Mecenazgo e Inclusión Digital para conocer cómo apoyar el proyecto." };
  document.querySelectorAll(".wpf-bottombar [data-action]").forEach(function (el) { var k = el.getAttribute("data-action"); if (bTips[k]) { el.title = bTips[k]; el.setAttribute("aria-label", bTips[k]); } });
  var langB = document.getElementById("web-lang-btn"); if (langB) langB.title = "Cambia al instante el idioma de toda la interfaz web entre 10 idiomas (incluyendo soporte RTL en Árabe).";
  var vTog = document.getElementById("web-voice-toggle"); if (vTog) vTog.title = "Activa o desactiva la narración vocal neuronal Vesna para escuchar cada sección, botón y diagnóstico al pasar el ratón.";
  var vGear = document.getElementById("web-voice-settings-btn"); if (vGear) vGear.title = "Ajusta la velocidad de lectura, el volumen y prueba la síntesis vocal de Vesna.";
});

document.addEventListener("DOMContentLoaded", function () {
  var c7 = Array.from(document.querySelectorAll("article")).find(function (a) { return a.textContent.indexOf("7. Automatización") !== -1; });
  if (!c7 || !c7.parentElement || document.getElementById("arsenal-visual-banner")) return;
  var box = document.createElement("article"); box.id = "arsenal-visual-banner"; box.className = c7.className;
  box.style.cssText = "grid-column: span 2; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; height: 100%; overflow: hidden;";
  box.innerHTML = '<img src="assets/img/banner_arsenal_mc.jpg" alt="Master Commander Software Suite — Arquitectura Visual HUD" style="width:100%;flex:1;min-height:220px;object-fit:cover;border-radius:6px;border:1px solid rgba(0,255,65,0.38);" /><div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:0.74rem;color:#8CB898;"><span>// ECOSISTEMA NATIVO X64 • 33 HERRAMIENTAS + TELEMETRÍA EN VIVO</span><strong style="color:#00FF41;">SNK PRO DEVELOPMENTS</strong></div>';
  c7.parentElement.appendChild(box);
});
document.addEventListener("DOMContentLoaded", function () {
  var win = document.getElementById("wpf-sim-window");
  if (win && !document.getElementById("sim-full-matrix")) {
    var cv = document.createElement("canvas"); cv.id = "sim-full-matrix"; win.insertBefore(cv, win.firstChild);
    var ctx = cv.getContext("2d"), glyph = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789#$%&*", drops = [];
    var fit = function () { cv.width = win.clientWidth || 960; cv.height = win.clientHeight || 620; drops = Array(Math.floor(cv.width / 16)).fill(1); };
    fit(); window.addEventListener("resize", fit);
    setInterval(function () { ctx.fillStyle = "rgba(4,8,6,0.12)"; ctx.fillRect(0, 0, cv.width, cv.height); ctx.fillStyle = getComputedStyle(win).getPropertyValue("--sim-accent") || "#00FF41"; ctx.font = "14px Consolas, monospace"; drops.forEach(function (y, i) { ctx.fillText(glyph[Math.floor(Math.random() * glyph.length)], i * 16, y * 16); if (y * 16 > cv.height && Math.random() > 0.96) drops[i] = 0; drops[i]++; }); }, 65);
  }
  var bar = document.querySelector(".wpf-bottombar");
  if (bar) {
    bar.innerHTML = '<div class="wpf-bottom-left" style="display:flex;align-items:center;gap:10px;"><button type="button" class="sim-tool-btn" id="sim-vesna-btn" style="padding:6px 9px;font-size:1.05rem;">🤖</button><span class="wpf-brand-foot">SNK PRO Developments 2026</span></div><div class="wpf-bottom-right" style="display:flex;flex-wrap:wrap;align-items:center;gap:5px;"><button type="button" class="sim-tool-btn" data-action="widgets">⊞</button><button type="button" class="sim-tool-btn" data-action="soporte">🔧</button><button type="button" class="sim-tool-btn" data-action="manual_pdf">📖</button><button type="button" class="sim-tool-btn" data-action="guia">🧭</button><button type="button" class="sim-tool-btn" data-action="idioma_sim">🌐 ES</button><button type="button" class="sim-tool-btn" data-action="leeme">ⓘ</button><button type="button" class="sim-tool-btn" data-action="update">⬇</button><button type="button" class="sim-tool-btn" data-action="config">⚙️</button><button type="button" class="sim-tool-btn" data-action="consolas">🖥️</button><div style="position:relative;display:inline-block;"><button type="button" class="sim-tool-btn" id="sim-skins-drop-btn">🎨 SKINS</button><div id="sim-skins-drop-menu" style="display:none;position:absolute;bottom:34px;right:0;background:#050B08;border:1px solid var(--sim-accent);padding:6px;flex-direction:column;gap:4px;z-index:60;min-width:120px;"><button type="button" class="skin-chip active" data-skin="cypher">Cypher</button><button type="button" class="skin-chip" data-skin="deepblue">DeepBlue</button><button type="button" class="skin-chip" data-skin="amber">Amber</button><button type="button" class="skin-chip" data-skin="fux">Fux</button><button type="button" class="skin-chip" data-skin="light">Light</button><button type="button" class="skin-chip" data-skin="ultra">Ultra</button></div></div><button type="button" class="sim-tool-btn" data-action="vesna_panel">🔊</button><button type="button" class="sim-tool-btn" data-action="tutorial">?</button><button type="button" class="sim-tool-btn" data-action="donaciones" style="font-weight:bold;letter-spacing:0.6px;">DONACIONES</button></div>';
    var dBtn = document.getElementById("sim-skins-drop-btn"), dMenu = document.getElementById("sim-skins-drop-menu");
    dBtn.onclick = function (e) { e.stopPropagation(); dMenu.style.display = dMenu.style.display === "flex" ? "none" : "flex"; };
    dMenu.querySelectorAll(".skin-chip").forEach(function (ch) { ch.onclick = function () { dMenu.querySelectorAll(".skin-chip").forEach(function (x) { x.classList.remove("active"); }); ch.classList.add("active"); if (win) win.setAttribute("data-wpf-skin", ch.getAttribute("data-skin")); dMenu.style.display = "none"; }; });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  var toolTips = {
    autopiloto: "Auto-Piloto en 5 Fases: Ejecuta secuencialmente limpieza de Papelera, temporales, caché DNS, cachés multi-perfil de 6 navegadores y registros de eventos calculando el espacio exacto recuperado.",
    diagnostico: "Diagnóstico Global del Sistema: Analiza salud de CPU, RAM, discos físicos SMART, red, Windows Update, seguridad y servicios críticos en un informe unificado.",
    hardware: "Visor de Hardware Completo WMI: Inspecciona procesador, placa base, BIOS/UEFI, módulos RAM, GPU, discos NVMe/SSD/HDD, tarjetas de red y sensores térmicos en 8 categorías.",
    red_ping: "Estado de Conexión y Ping: Verifica puerta de enlace, resolución DNS, latencia ICMP en milisegundos, pérdida de paquetes y conectividad real a Internet.",
    speedtest: "Test de Velocidad de Red: Mide la velocidad real de descarga (Mbps), subida (Mbps) y ping sin abrir navegadores ni publicidad.",
    bateria: "Reporte de Batería: Genera y analiza el informe energético oficial powercfg /batteryreport con capacidad de diseño vs. carga actual y ciclos de desgaste.",
    vss: "Gestor de Restauraciones VSS: Crea y administra puntos de restauración instantáneos del sistema saltando el bloqueo nativo de Windows de 1 punto cada 24 horas.",
    backup_reg: "Backup de Registros: Realiza copias de seguridad completas de los subárboles HKLM y HKCU en formato .reg antes de cualquier optimización profunda.",
    carpeta_backups: "Abrir /Backups: Abre directamente la carpeta local donde se almacenan los respaldos del Registro, informes y copias de seguridad.",
    recuperador: "Recuperador Forense de Archivos: Escanea en 3 niveles (Papelera $I, registros borrados MFT FILE0 y File Carving raw unsafe de +25 firmas mágicas) para rescatar datos eliminados.",
    limpieza_profunda: "Limpieza Profunda: Purga archivos temporales de usuario y sistema, volcados de memoria, caché de Windows Update y residuos obsoletos con listas de exclusión protegida.",
    caches_ocultas: "Limpiar Cachés Ocultas: Elimina cachés de miniaturas, iconos, DirectX Shader Cache, Delivery Optimization y paquetes residuales ocultos.",
    navegadores: "Limpiar Navegadores: Limpia cachés y temporales de todos los perfiles de Chrome, Edge, Brave, Opera, Vivaldi y Firefox sin borrar contraseñas ni marcadores.",
    duplicados: "Buscador de Duplicados MD5: Localiza archivos idénticos comparando tamaño exacto y huella criptográfica MD5, protegiendo siempre el archivo original.",
    desinstalador: "Desinstalador de Programas: Lista aplicaciones Win32/UWP instaladas y ofrece Destrucción Forzada para eliminar software rebelde y sus restos en el Registro.",
    bloatware: "Eliminador de Bloatware: Detecta y desinstala aplicaciones preinstaladas innecesarias de Windows (AppX/Provisioned) liberando RAM y procesos en segundo plano.",
    procesos: "Gestor de Procesos: Monitoriza consumo de CPU/RAM/hilos en tiempo real y permite terminar procesos o árboles completos con escudo anti-BSOD integrado.",
    servicios: "Gestor de Servicios Win32: Permite iniciar, detener, reiniciar y cambiar el tipo de inicio (Automático, Manual, Deshabilitado) protegiendo servicios vitales del kernel.",
    inicio: "Gestor y Analizador de Inicio: Audita entradas Run/RunOnce, carpetas Startup, StartupApproved y tareas programadas que ralentizan el arranque de Windows.",
    optimizar_disco: "Optimizador de Disco: Ejecuta TRIM inteligente en unidades NVMe/SSD, desfragmentación en HDD mecánicos y motor nativo para volúmenes FAT32/exFAT.",
    reparar_red: "Reparar Red Total: Restablece pila Winsock, catálogo TCP/IP, renueva concesiones DHCP, vacía caché DNS y aplica perfiles DNS rápidos (Cloudflare, Google, Quad9).",
    tracert: "Trazador de Rutas (Tracert): Muestra salto a salto cada nodo y latencia entre tu equipo y cualquier dominio o servidor remoto.",
    puertos: "Gestor de Puertos y Firewall: Lista sockets TCP/UDP activos, identifica el proceso propietario, verifica su firma digital Authenticode y bloquea IPs maliciosas.",
    seguridad: "Escaneo de Seguridad y Auditor: Evalúa el estado de Windows Defender, Firewall, UAC, BitLocker, RDP y políticas críticas asignando una puntuación de 0 a 100.",
    reparar_sistema: "Reparar Sistema (SFC / DISM): Ejecuta comprobación y reparación automática de archivos protegidos de Windows e imagen del sistema (RestoreHealth).",
    drivers: "Actualizador de Drivers: Inventaría controladores instalados mediante pnputil/WMI, detecta dispositivos con error y respalda drivers críticos.",
    cazador: "Cazador de Archivos: Búsqueda ultrarrápida por nombre, extensión, tamaño mínimo o fecha de modificación en cualquier unidad.",
    formateo: "Formateo Seguro de Unidades: Formatea unidades USB o particiones secundarias en NTFS, exFAT o FAT32 con bloqueo estricto sobre la unidad del sistema operativo.",
    particiones: "Gestor de Particiones GPT/MBR: Visualiza discos y volúmenes mediante gráfico circular/proporcional con cola transaccional segura y doble confirmación.",
    vesna: "Asistente de Voz Vesna (Sherpa-ONNX): Abre el panel de control vocal neuronal 100 % offline con ajuste de velocidad, ganancia (0 %–150 %) y modelos multilingües.",
    programador: "Programador de Tareas (--silent): Configura ejecuciones automáticas periódicas en el Programador de Windows en modo silencioso sin ventanas.",
    exportar_pdf: "Exportación Ejecutiva PDF (QuestPDF): Genera informes técnicos profesionales en PDF con métricas del sistema, resultados de auditoría y marca corporativa.",
    masterlog: "MasterLog y Auditoría: Abre el visor de registros detallados de todas las operaciones, diagnósticos y simulaciones realizadas."
  };
  document.querySelectorAll(".wpf-sidebar [data-tool]").forEach(function (btn) { var k = btn.getAttribute("data-tool"); if (toolTips[k]) { btn.title = toolTips[k]; btn.setAttribute("aria-label", toolTips[k]); } });
  var botTips = {
    widgets: "Widgets HUD Flotantes: Abre el selector de los 3 monitores flotantes siempre visibles (Anillos Circulares, Barra Superior y Osciloscopio ECG).",
    soporte: "Soporte Técnico Oficial: Abre la ventana de asistencia de SNK Pro Developments con verificación Captcha Visual y Audible.",
    manual_pdf: "Manual Integral PDF: Abre o descarga la documentación completa oficial de Master Commander v1.0.0.",
    guia: "Guía Interactiva de 24 Módulos: Inicia el recorrido guiado paso a paso por todas las capacidades de la suite.",
    idioma_sim: "Selector de 10 Idiomas: Cambia el idioma de la interfaz en tiempo real (ES, CA, EN, PT, IT, FR, ZH, HI, AR con RTL y RU).",
    leeme: "Visor Técnico LEEME: Muestra la ficha técnica rápida, arquitectura, modos de operación y atajos de teclado.",
    update: "Actualizar OTA: Comprueba en GitHub Releases si existe una nueva versión oficial verificada mediante SHA-256.",
    config: "Configuración General: Personaliza botones visibles, colores HUD, muestreo de sensores, tareas --silent y parámetros de voz.",
    consolas: "Consolas Administrativas: Lanza terminales CMD o PowerShell con privilegios elevados de Administrador.",
    vesna_panel: "Configuración de Voz Vesna: Ajusta volumen, velocidad de lectura y lectura automática de controles al navegar.",
    tutorial: "Tutorial Interactivo: Inicia la visita guiada rápida sobre el uso seguro de la consola y el Modo Simulación.",
    donaciones: "Apoyar el Proyecto / Donaciones: Abre la sección de Mecenazgo e Inclusión Digital para colaborar con el desarrollo gratuito."
  };
  document.querySelectorAll(".wpf-bottombar [data-action]").forEach(function (btn) { var k = btn.getAttribute("data-action"); if (botTips[k]) { btn.title = botTips[k]; btn.setAttribute("aria-label", botTips[k]); } });
  var vBot = document.getElementById("sim-vesna-btn"); if (vBot) { vBot.title = "Asistente de Voz Neuronal Vesna (Sherpa-ONNX Offline): Haz clic para activar o silenciar la narración vocal de la consola y sus herramientas."; vBot.setAttribute("aria-label", vBot.title); }
  var skBtn = document.getElementById("sim-skins-drop-btn"); if (skBtn) { skBtn.title = "Selector de 6 Skins Visuales HUD: Cambia en vivo entre Cypher, DeepBlue, Amber, Fux, Light y Ultra."; skBtn.setAttribute("aria-label", skBtn.title); }
});
document.addEventListener("DOMContentLoaded", function () {
  var bar = document.querySelector(".wpf-bottombar");
  var modal = document.getElementById("lightbox-modal"), mTitle = document.getElementById("lightbox-title"), mSlot = document.getElementById("lightbox-media-slot"), mDesc = document.getElementById("lightbox-desc");
  var speak = function (txt) { if (!window.MC_SIM_VOICE_ON || !("speechSynthesis" in window)) return; window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(txt); u.lang = "es-ES"; u.rate = 1.02; window.speechSynthesis.speak(u); };
  var openBox = function (t, html, d) { if (!modal) return; mTitle.textContent = t; mSlot.innerHTML = html; mDesc.textContent = d; modal.hidden = false; speak(t); };
  if (bar) {
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("button"); if (!btn) return;
      if (btn.id === "sim-vesna-btn") { window.MC_SIM_VOICE_ON = !window.MC_SIM_VOICE_ON; btn.style.boxShadow = window.MC_SIM_VOICE_ON ? "0 0 12px var(--sim-accent)" : "none"; btn.style.background = window.MC_SIM_VOICE_ON ? "rgba(0,255,65,0.22)" : ""; var out = document.getElementById("sim-console-output"); if (out) { var p = document.createElement("p"); p.style.color = "#00FF41"; p.textContent = window.MC_SIM_VOICE_ON ? "> [VESNA AI] Síntesis vocal neuronal activada." : "> [VESNA AI] Síntesis vocal silenciada."; out.appendChild(p); out.scrollTop = out.scrollHeight; } if (window.MC_SIM_VOICE_ON) speak("Asistente vocal Vesna activado."); return; }
      var act = btn.getAttribute("data-action"); if (!act) return;
      if (act === "soporte" && window.openSnkSupportModal) { window.openSnkSupportModal(); return; }
      if (act === "donaciones") { var ap = document.getElementById("apoyo"); if (ap) ap.scrollIntoView({ behavior: "smooth" }); return; }
      if (act === "manual_pdf") { window.open("assets/docs/Manual_MasterCommander_v1.0.0.pdf", "_blank"); return; }
      var views = {
        widgets: ["⊞ WIDGETS HUD FLOTANTES", "<div style='padding:18px;' class='doc-grid'><div class='doc-card'><h3>1. Monitor Anillos HUD</h3><ul><li>Arcos circulares CPU y RAM arrastrables en escritorio.</li></ul></div><div class='doc-card'><h3>2. Barra HUD Superior</h3><ul><li>Barra compacta acoplable con CPU, RAM, NET, TEMP, BAT y FPS.</li></ul></div><div class='doc-card'><h3>3. Osciloscopio ECG</h3><ul><li>Gráfica vectorial en tiempo real estilo electrocardiograma.</li></ul></div></div>", "Tres monitores flotantes independientes sincronizados con el skin activo."],
        guia: ["🧭 GUÍA INTERACTIVA DE 24 MÓDULOS", "<div style='padding:18px;' class='doc-card'><h3>Recorrido Completo Paso a Paso</h3><ul><li>Consulta el desglose completo de los 24 módulos en la sección Enciclopedia -> Manual Integral.</li></ul></div>", "Guía pedagógica integrada en Master Commander v1.0.0."],
        idioma_sim: ["🌐 SELECTOR DE 10 IDIOMAS EN VIVO", "<div style='padding:18px;' class='doc-card'><h3>10 Idiomas con Paridad Completa (6,403 líneas c/u)</h3><ul><li>Español, Català, English, Português, Italiano, Français, 中文, हिन्दी, العربية (RTL) y Русский.</li></ul></div>", "Traducción instantánea sin reiniciar la aplicación."],
        leeme: ["ⓘ MANUAL TÉCNICO LEEME", "<div style='padding:18px;' class='doc-card'><h3>Master Commander v1.0.0 x64</h3><ul><li>33 herramientas nativas (.NET 9 WPF / Win32 / Unsafe) • Modo Simulación seguro • Cero telemetría • Atajos: F1 Guía, F5 Diagnóstico, Ctrl+L Limpiar.</li></ul></div>", "Documentación rápida incluida en el paquete oficial."],
        update: ["⬇ ACTUALIZACIONES OTA (GITHUB RELEASES)", "<div style='padding:18px;' class='doc-card'><h3>Estado: Actualizado (v1.0.0 Oficial)</h3><ul><li>Tu instalación está al día con la última compilación verificada mediante SHA256SUMS.txt.</li></ul></div>", "Comprobación segura contra el repositorio oficial."],
        config: ["⚙️ CONFIGURACIÓN GENERAL", "<div style='padding:18px;' class='doc-grid'><div class='doc-card'><h3>Interfaz y Sensores</h3><ul><li>Personalización de botones laterales, frecuencia de muestreo y colores HUD.</li></ul></div><div class='doc-card'><h3>Automatización y Voz</h3><ul><li>Tareas silenciosas (--silent), limpieza de /Logs y parámetros de Vesna AI.</li></ul></div></div>", "Panel de control integral de Master Commander."],
        consolas: ["🖥️ CONSOLAS ADMINISTRATIVAS", "<div style='padding:18px;' class='doc-card'><h3>Terminales con Privilegios Elevados</h3><ul><li>Permite lanzar CMD.exe o PowerShell.exe como Administrador directamente en la ruta del sistema.</li></ul></div>", "Acceso rápido a consolas de sistema."],
        vesna_panel: ["🔊 PANEL DE CONFIGURACIÓN DE VOZ VESNA", "<div style='padding:18px;' class='doc-card'><h3>Motor Neuronal Sherpa-ONNX (VITS-Piper Offline)</h3><ul><li>Control de volumen (0 %–150 %), velocidad de locución y lectura automática de botones al navegar con Tab o ratón.</li></ul></div>", "Accesibilidad universal 100 % sin conexión a Internet."],
        tutorial: ["? TUTORIAL INTERACTIVO DE CONSOLA", "<div style='padding:18px;' class='doc-card'><h3>Cómo usar Master Commander de forma segura</h3><ul><li>1. Selecciona cualquiera de los 33 módulos en el panel izquierdo. 2. Observa la salida detallada en la consola central. 3. Cambia entre los 6 Skins o activa la voz Vesna en la barra inferior.</li></ul></div>", "Introducción rápida a la interfaz Cypher HUD."]
      };
      if (views[act]) openBox(views[act][0], views[act][1], views[act][2]);
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  var byText = [
    ["AUTO PILOTO", "Auto-Piloto en 5 Fases: Ejecuta secuencialmente limpieza de Papelera, temporales de usuario/sistema, caché DNS, cachés multi-perfil de 6 navegadores y registros de eventos calculando el espacio exacto recuperado."],
    ["DIAGNÓSTICO GLOBAL", "Diagnóstico Global del Sistema: Analiza salud de CPU, RAM, discos físicos SMART, red, Windows Update, seguridad y servicios críticos en un informe unificado."],
    ["VISOR DE HARDWARE", "Visor de Hardware Completo WMI: Inspecciona procesador, placa base, BIOS/UEFI, módulos RAM, GPU, discos NVMe/SSD/HDD, tarjetas de red y sensores térmicos en 8 categorías."],
    ["CONEXIÓN Y PING", "Estado de Conexión y Ping: Verifica puerta de enlace, resolución DNS, latencia ICMP en milisegundos, pérdida de paquetes y conectividad real a Internet."],
    ["TEST DE VELOCIDAD", "Test de Velocidad de Red: Mide la velocidad real de descarga (Mbps), subida (Mbps) y ping sin abrir navegadores ni publicidad."],
    ["REPORTE DE BATERÍA", "Reporte de Batería: Genera y analiza el informe energético oficial powercfg /batteryreport con capacidad de diseño vs. carga actual y ciclos de desgaste."],
    ["RESTAURACIONES", "Gestor de Restauraciones VSS: Crea y administra puntos de restauración instantáneos del sistema saltando el bloqueo nativo de Windows de 1 punto cada 24 horas."],
    ["BACKUP DE REGISTROS", "Backup de Registros: Realiza copias de seguridad completas de los subárboles HKLM y HKCU en formato .reg antes de cualquier optimización profunda."],
    ["/BACKUPS", "Abrir /Backups: Abre directamente la carpeta local donde se almacenan los respaldos del Registro, informes y copias de seguridad."],
    ["RECUPERADOR DE ARCHIVOS", "Recuperador Forense de Archivos: Escanea en 3 niveles (Papelera $I, registros borrados MFT FILE0 y File Carving raw unsafe de +25 firmas mágicas) para rescatar datos eliminados."],
    ["LIMPIEZA PROFUNDA", "Limpieza Profunda: Purga archivos temporales de usuario y sistema, volcados de memoria, caché de Windows Update y residuos obsoletos con listas de exclusión protegida."],
    ["CACHÉS OCULTAS", "Limpiar Cachés Ocultas: Elimina cachés de miniaturas, iconos, DirectX Shader Cache, Delivery Optimization y paquetes residuales ocultos."],
    ["LIMPIAR NAVEGADORES", "Limpiar Navegadores: Limpia cachés y temporales de todos los perfiles de Chrome, Edge, Brave, Opera, Vivaldi y Firefox sin borrar contraseñas ni marcadores."],
    ["BUSCADOR DE DUPLICADOS", "Buscador de Duplicados MD5: Localiza archivos idénticos comparando tamaño exacto y huella criptográfica MD5, protegiendo siempre el archivo original."],
    ["DESINSTALADOR", "Desinstalador de Programas: Lista aplicaciones Win32/UWP instaladas y ofrece Destrucción Forzada para eliminar software rebelde y sus restos en el Registro."],
    ["BLOATWARE", "Eliminador de Bloatware: Detecta y desinstala aplicaciones preinstaladas innecesarias de Windows (AppX/Provisioned) liberando RAM y procesos en segundo plano."],
    ["GESTOR DE PROCESOS", "Gestor de Procesos: Monitoriza consumo de CPU/RAM/hilos en tiempo real y permite terminar procesos o árboles completos con escudo anti-BSOD integrado."],
    ["GESTOR DE SERVICIOS", "Gestor de Servicios Win32: Permite iniciar, detener, reiniciar y cambiar el tipo de inicio (Automático, Manual, Deshabilitado) protegiendo servicios vitales del kernel."],
    ["INICIO", "Gestor y Analizador de Inicio: Audita entradas Run/RunOnce, carpetas Startup, StartupApproved y tareas programadas que ralentizan el arranque de Windows."],
    ["OPTIMIZAR DISCO", "Optimizador de Disco: Ejecuta TRIM inteligente en unidades NVMe/SSD, desfragmentación en HDD mecánicos y motor nativo para volúmenes FAT32/exFAT."],
    ["REPARAR RED", "Reparar Red Total: Restablece pila Winsock, catálogo TCP/IP, renueva concesiones DHCP, vacía caché DNS y aplica perfiles DNS rápidos (Cloudflare, Google, Quad9)."],
    ["TRAZADOR DE RUTAS", "Trazador de Rutas (Tracert): Muestra salto a salto cada nodo y latencia entre tu equipo y cualquier dominio o servidor remoto."],
    ["GESTOR DE PUERTOS", "Gestor de Puertos y Firewall: Lista sockets TCP/UDP activos, identifica el proceso propietario, verifica su firma digital Authenticode y bloquea IPs maliciosas."],
    ["ESCANEO DE SEGURIDAD", "Escaneo de Seguridad y Auditor: Evalúa el estado de Windows Defender, Firewall, UAC, BitLocker, RDP y políticas críticas asignando una puntuación de 0 a 100."],
    ["REPARAR SISTEMA", "Reparar Sistema (SFC / DISM): Ejecuta comprobación y reparación automática de archivos protegidos de Windows e imagen del sistema (RestoreHealth)."],
    ["DRIVERS", "Actualizador de Drivers: Inventaría controladores instalados mediante pnputil/WMI, detecta dispositivos con error y respalda drivers críticos."],
    ["CAZADOR DE ARCHIVOS", "Cazador de Archivos: Búsqueda ultrarrápida por nombre, extensión, tamaño mínimo o fecha de modificación en cualquier unidad."],
    ["FORMATEO SEGURO", "Formateo Seguro de Unidades: Formatea unidades USB o particiones secundarias en NTFS, exFAT o FAT32 con bloqueo estricto sobre la unidad del sistema operativo."],
    ["PARTICIONES", "Gestor de Particiones GPT/MBR: Visualiza discos y volúmenes mediante gráfico circular/proporcional con cola transaccional segura y doble confirmación."],
    ["ASISTENTE DE VOZ", "Asistente de Voz Vesna (Sherpa-ONNX): Abre el panel de control vocal neuronal 100 % offline con ajuste de velocidad, ganancia (0 %–150 %) y modelos multilingües."],
    ["PROGRAMADOR DE TAREAS", "Programador de Tareas (--silent): Configura ejecuciones automáticas periódicas en el Programador de Windows en modo silencioso sin ventanas."],
    ["EXPORTACIÓN", "Exportación Ejecutiva PDF (QuestPDF): Genera informes técnicos profesionales en PDF con métricas del sistema, resultados de auditoría y marca corporativa."],
    ["MASTERLOG", "MasterLog y Auditoría: Abre el visor de registros detallados de todas las operaciones, diagnósticos y simulaciones realizadas."]
  ];
  document.querySelectorAll(".wpf-sidebar button").forEach(function (btn) { var t = btn.textContent.toUpperCase(); for (var i = 0; i < byText.length; i++) { if (t.indexOf(byText[i][0]) !== -1) { btn.title = byText[i][1]; btn.setAttribute("aria-label", byText[i][1]); break; } } });
  var botMap = { widgets: "Widgets HUD Flotantes: Abre el selector de los 3 monitores flotantes siempre visibles (Anillos Circulares, Barra Superior y Osciloscopio ECG).", soporte: "Soporte Técnico Oficial: Abre la ventana de asistencia de SNK Pro Developments con verificación Captcha Visual y Audible.", manual_pdf: "Manual Integral PDF: Abre o descarga la documentación completa oficial de Master Commander v1.0.0.", guia: "Guía Interactiva de 24 Módulos: Inicia el recorrido guiado paso a paso por todas las capacidades de la suite.", idioma_sim: "Selector de 10 Idiomas: Cambia el idioma de la interfaz en tiempo real (ES, CA, EN, PT, IT, FR, ZH, HI, AR con RTL y RU).", leeme: "Visor Técnico LEEME: Muestra la ficha técnica rápida, arquitectura, modos de operación y atajos de teclado.", update: "Actualizar OTA: Comprueba en GitHub Releases si existe una nueva versión oficial verificada mediante SHA-256.", config: "Configuración General: Personaliza botones visibles, colores HUD, muestreo de sensores, tareas --silent y parámetros de voz.", consolas: "Consolas Administrativas: Lanza terminales CMD o PowerShell con privilegios elevados de Administrador.", vesna_panel: "Configuración de Voz Vesna: Ajusta volumen, velocidad de lectura y lectura automática de controles al navegar.", tutorial: "Tutorial Interactivo: Inicia la visita guiada rápida sobre el uso seguro de la consola y el Modo Simulación.", donaciones: "Apoyar el Proyecto / Donaciones: Abre la sección de Mecenazgo e Inclusión Digital para colaborar con el desarrollo gratuito." };
  document.querySelectorAll(".wpf-bottombar [data-action]").forEach(function (b) { var k = b.getAttribute("data-action"); if (botMap[k]) { b.title = botMap[k]; b.setAttribute("aria-label", botMap[k]); } });
  var vb = document.getElementById("sim-vesna-btn"); if (vb) { vb.title = "Asistente de Voz Neuronal Vesna (Sherpa-ONNX Offline): Haz clic para activar o silenciar la narración vocal de la consola y sus herramientas."; vb.setAttribute("aria-label", vb.title); }
});
document.addEventListener("DOMContentLoaded", function () {
  var oldMx = document.getElementById("sim-full-matrix"); if (oldMx) oldMx.remove();
  var win = document.getElementById("wpf-sim-window");
  var clr = document.getElementById("sim-clear-btn");
  if (clr) clr.onclick = function () { var out = document.getElementById("sim-console-output"); if (out) out.innerHTML = "<p>&gt; Consola limpiada. Esperando...</p>"; };
  window.MC_VESNA_RATE = 1.0; window.MC_VESNA_VOL = 100; window.MC_FX_ON = true; window.MC_HUD_ON = true;
  var say = function (t) { if (!window.MC_SIM_VOICE_ON || !("speechSynthesis" in window)) return; window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = "es-ES"; u.rate = window.MC_VESNA_RATE; u.volume = Math.min(1, window.MC_VESNA_VOL / 100); window.speechSynthesis.speak(u); };
  var vBtn = document.getElementById("sim-vesna-btn");
  if (vBtn) {
    var oldVm = document.getElementById("sim-vesna-menu"); if (oldVm) oldVm.remove();
    vBtn.parentElement.style.position = "relative";
    var vm = document.createElement("div"); vm.id = "sim-vesna-menu";
    vm.style.cssText = "display:none;position:absolute;bottom:38px;left:0;background:#050B08;border:1px solid var(--sim-accent);padding:6px;flex-direction:column;gap:4px;z-index:90;min-width:195px;font-size:0.76rem;";
    vm.innerHTML = '<button type="button" class="skin-chip" id="vm-toggle" style="text-align:left;">🔊 Voz Vesna: OFF</button><div class="vesna-sub-item"><button type="button" class="skin-chip" style="width:100%;display:flex;justify-content:space-between;"><span>Velocidad</span><span>▸</span></button><div class="vesna-sub-fly"><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Velocidad</span><strong id="vm-rate-val">1.0x</strong></div><input type="range" id="vm-rate" min="0.5" max="2.0" step="0.1" value="1.0" style="width:100%;accent-color:var(--sim-accent);"></div></div><div class="vesna-sub-item"><button type="button" class="skin-chip" style="width:100%;display:flex;justify-content:space-between;"><span>Volumen</span><span>▸</span></button><div class="vesna-sub-fly"><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Volumen</span><strong id="vm-vol-val">100%</strong></div><input type="range" id="vm-vol" min="0" max="150" step="5" value="100" style="width:100%;accent-color:var(--sim-accent);"></div></div><button type="button" class="skin-chip" id="vm-test" style="text-align:left;">▶ Probar Voz</button>';
    vBtn.parentElement.appendChild(vm);
    vBtn.onclick = function (e) { e.stopPropagation(); vm.style.display = vm.style.display === "flex" ? "none" : "flex"; };
    vm.onclick = function (e) { e.stopPropagation(); };
    document.addEventListener("click", function () { vm.style.display = "none"; });
    var syncV = function () { var t = document.getElementById("vm-toggle"); if (t) { t.textContent = window.MC_SIM_VOICE_ON ? "🔊 Voz Vesna: ON" : "🔇 Voz Vesna: OFF"; t.classList.toggle("active", !!window.MC_SIM_VOICE_ON); } vBtn.classList.toggle("active", !!window.MC_SIM_VOICE_ON); vBtn.style.boxShadow = window.MC_SIM_VOICE_ON ? "0 0 12px var(--sim-accent)" : "none"; vBtn.style.background = window.MC_SIM_VOICE_ON ? "rgba(0,255,65,0.22)" : ""; };
    document.getElementById("vm-toggle").onclick = function () { window.MC_SIM_VOICE_ON = !window.MC_SIM_VOICE_ON; syncV(); if (window.MC_SIM_VOICE_ON) say("Asistente vocal Vesna activado."); else if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
    document.getElementById("vm-rate").oninput = function (e) { window.MC_VESNA_RATE = parseFloat(e.target.value); document.getElementById("vm-rate-val").textContent = window.MC_VESNA_RATE.toFixed(1) + "x"; };
    document.getElementById("vm-vol").oninput = function (e) { window.MC_VESNA_VOL = parseInt(e.target.value, 10); document.getElementById("vm-vol-val").textContent = window.MC_VESNA_VOL + "%"; };
    document.getElementById("vm-test").onclick = function () { window.MC_SIM_VOICE_ON = true; syncV(); say("Master Commander listo. Todos los módulos operativos."); };
  }
  var sm = document.getElementById("sim-skins-drop-menu");
  if (sm) {
    sm.innerHTML = '<button type="button" class="skin-chip active" data-skin="cypher">Cypher</button><button type="button" class="skin-chip" data-skin="deepblue">DeepBlue</button><button type="button" class="skin-chip" data-skin="amber">Amber</button><button type="button" class="skin-chip" data-skin="fux">Fux</button><button type="button" class="skin-chip" data-skin="light">Light</button><button type="button" class="skin-chip" data-skin="ultra">Ultra</button><hr style="border:0;border-top:1px solid rgba(0,255,65,0.25);margin:3px 0;"><button type="button" class="skin-chip active" id="sm-fx-btn">FX</button><button type="button" class="skin-chip active" id="sm-hud-btn">HUD</button>';
    sm.querySelectorAll("[data-skin]").forEach(function (ch) { ch.onclick = function (e) { e.stopPropagation(); sm.querySelectorAll("[data-skin]").forEach(function (x) { x.classList.remove("active"); }); ch.classList.add("active"); if (win) win.setAttribute("data-wpf-skin", ch.getAttribute("data-skin")); sm.style.display = "none"; }; });
    document.getElementById("sm-fx-btn").onclick = function (e) { e.stopPropagation(); window.MC_FX_ON = !window.MC_FX_ON; this.textContent = window.MC_FX_ON ? "FX" : "No FX"; this.classList.toggle("active", window.MC_FX_ON); var mx = document.getElementById("sim-inner-matrix"); if (mx) mx.style.visibility = window.MC_FX_ON ? "visible" : "hidden"; };
    document.getElementById("sm-hud-btn").onclick = function (e) { e.stopPropagation(); window.MC_HUD_ON = !window.MC_HUD_ON; this.textContent = window.MC_HUD_ON ? "HUD" : "No HUD"; this.classList.toggle("active", window.MC_HUD_ON); var tel = document.querySelector(".wpf-telemetry-strip"); if (tel) tel.style.visibility = window.MC_HUD_ON ? "visible" : "hidden"; };
  }
});
document.addEventListener("DOMContentLoaded", function () {
  var win = document.getElementById("wpf-sim-window"), vBtn = document.getElementById("sim-vesna-btn"), topV = document.getElementById("web-voice-toggle");
  var syncBothVoice = function (on) {
    window.MC_SIM_VOICE_ON = !!on;
    if (vBtn) { vBtn.classList.toggle("active", !!on); vBtn.style.opacity = on ? "1" : "0.45"; vBtn.style.boxShadow = on ? "0 0 12px var(--sim-accent)" : "none"; vBtn.style.background = on ? "rgba(0,255,65,0.22)" : ""; }
    if (topV) { topV.classList.toggle("active", !!on); topV.textContent = on ? "🔊 VOZ ON" : "🔇 VOZ OFF"; }
  };
  var sayNow = function (txt) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt); u.lang = "es-ES";
    u.rate = window.MC_VESNA_RATE || 1.0; u.volume = Math.min(1, (window.MC_VESNA_VOL != null ? window.MC_VESNA_VOL : 100) / 100);
    window.speechSynthesis.speak(u);
  };
  if (vBtn) {
    var oldVm = document.getElementById("sim-vesna-menu"); if (oldVm) oldVm.remove();
    vBtn.parentElement.style.position = "relative";
    var vm = document.createElement("div"); vm.id = "sim-vesna-menu";
    vm.style.cssText = "display:none;position:absolute;bottom:38px;left:0;background:#050B08;border:1px solid var(--sim-accent);padding:6px;flex-direction:column;gap:4px;z-index:90;min-width:185px;font-size:0.76rem;";
    vm.innerHTML = '<div class="vesna-sub-item"><button type="button" class="skin-chip" style="width:100%;display:flex;justify-content:space-between;"><span>Velocidad</span><span>▸</span></button><div class="vesna-sub-fly"><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Velocidad</span><strong id="vm-rate-val">1.0x</strong></div><input type="range" id="vm-rate" min="0.5" max="2.0" step="0.1" value="1.0" style="width:100%;accent-color:var(--sim-accent);"></div></div><div class="vesna-sub-item"><button type="button" class="skin-chip" style="width:100%;display:flex;justify-content:space-between;"><span>Volumen</span><span>▸</span></button><div class="vesna-sub-fly"><div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Volumen</span><strong id="vm-vol-val">100%</strong></div><input type="range" id="vm-vol" min="0" max="150" step="5" value="100" style="width:100%;accent-color:var(--sim-accent);"></div></div><button type="button" class="skin-chip" id="vm-test" style="text-align:left;">▶ Probar Voz</button>';
    vBtn.parentElement.appendChild(vm);
    vBtn.onclick = function (e) { e.stopPropagation(); vm.style.display = "none"; var next = !window.MC_SIM_VOICE_ON; syncBothVoice(next); if (next) sayNow("Asistente vocal Vesna activado."); else if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
    vBtn.oncontextmenu = function (e) { e.preventDefault(); e.stopPropagation(); vm.style.display = vm.style.display === "flex" ? "none" : "flex"; };
    vm.onclick = function (e) { e.stopPropagation(); };
    document.addEventListener("click", function () { vm.style.display = "none"; });
    document.getElementById("vm-rate").oninput = function (e) { window.MC_VESNA_RATE = parseFloat(e.target.value); document.getElementById("vm-rate-val").textContent = window.MC_VESNA_RATE.toFixed(1) + "x"; var tr = document.getElementById("voice-rate-range"); if (tr) tr.value = window.MC_VESNA_RATE; if (window.MC_SIM_VOICE_ON) sayNow("Velocidad " + window.MC_VESNA_RATE.toFixed(1)); };
    document.getElementById("vm-vol").oninput = function (e) { window.MC_VESNA_VOL = parseInt(e.target.value, 10); document.getElementById("vm-vol-val").textContent = window.MC_VESNA_VOL + "%"; if (window.MC_SIM_VOICE_ON) sayNow("Volumen " + window.MC_VESNA_VOL + " por ciento"); };
    document.getElementById("vm-test").onclick = function () { syncBothVoice(true); sayNow("Master Commander listo. Todos los módulos operativos."); };
    if (topV) topV.addEventListener("click", function () { setTimeout(function () { syncBothVoice(topV.classList.contains("active")); }, 20); });
    syncBothVoice(topV && topV.classList.contains("active"));
  }
  var hudBtn = document.getElementById("sm-hud-btn");
  if (hudBtn) hudBtn.onclick = function (e) { e.stopPropagation(); window.MC_HUD_ON = !window.MC_HUD_ON; this.textContent = window.MC_HUD_ON ? "HUD" : "No HUD"; this.classList.toggle("active", window.MC_HUD_ON); document.querySelectorAll(".wpf-telemetry, .wpf-telemetry-strip").forEach(function (el) { el.style.display = window.MC_HUD_ON ? "" : "none"; }); };
});
document.addEventListener("DOMContentLoaded", function () {
  var hudBtn = document.getElementById("sm-hud-btn");
  if (hudBtn) {
    hudBtn.onclick = function (e) {
      e.stopPropagation();
      window.MC_HUD_ON = !window.MC_HUD_ON;
      this.textContent = window.MC_HUD_ON ? "HUD" : "No HUD";
      this.classList.toggle("active", window.MC_HUD_ON);
      document.querySelectorAll(".wpf-tel-strip, .wpf-telemetry, .wpf-telemetry-strip").forEach(function (el) {
        if (window.MC_HUD_ON) el.style.removeProperty("display");
        else el.style.setProperty("display", "none", "important");
      });
    };
  }
  var autoCloseOnLeave = function (wrap, menu) {
    if (!wrap || !menu) return;
    var timer = null;
    var enter = function () { if (timer) { clearTimeout(timer); timer = null; } };
    var leave = function () { timer = setTimeout(function () { menu.style.display = "none"; }, 220); };
    wrap.addEventListener("mouseenter", enter); menu.addEventListener("mouseenter", enter);
    wrap.addEventListener("mouseleave", leave); menu.addEventListener("mouseleave", leave);
  };
  var vBtn = document.getElementById("sim-vesna-btn"), vMenu = document.getElementById("sim-vesna-menu");
  if (vBtn && vMenu) autoCloseOnLeave(vBtn.parentElement, vMenu);
  var sBtn = document.getElementById("sim-skins-drop-btn"), sMenu = document.getElementById("sim-skins-drop-menu");
  if (sBtn && sMenu) autoCloseOnLeave(sBtn.parentElement, sMenu);
});
document.addEventListener("DOMContentLoaded", function () {
  var win = document.getElementById("wpf-sim-window");
  var maxBtn = document.getElementById("sim-max-btn");
  if (win && maxBtn) {
    maxBtn.onclick = function (e) {
      e.stopPropagation();
      var on = !win.classList.contains("is-maximized");
      win.classList.toggle("is-maximized", on);
      win.setAttribute("data-maximized", on ? "true" : "false");
      maxBtn.textContent = on ? "❐" : "□";
    };
  }
  var hudBtn = document.getElementById("sm-hud-btn");
  if (hudBtn) {
    hudBtn.onclick = function (e) {
      e.stopPropagation();
      window.MC_HUD_ON = !window.MC_HUD_ON;
      this.textContent = window.MC_HUD_ON ? "HUD" : "No HUD";
      this.classList.toggle("active", window.MC_HUD_ON);
      var cpu = document.getElementById("sim-cpu");
      var strip = cpu ? cpu.parentElement : null;
      if (strip && strip.parentElement && strip.parentElement.textContent.indexOf("RAM") !== -1 && strip.parentElement.textContent.indexOf("FPS") !== -1) strip = strip.parentElement;
      if (strip) {
        if (window.MC_HUD_ON) strip.style.removeProperty("display");
        else strip.style.setProperty("display", "none", "important");
      }
    };
  }
});
document.addEventListener("DOMContentLoaded", function () {
  var hudBtn = document.getElementById("sm-hud-btn");
  if (hudBtn) {
    hudBtn.onclick = function (e) {
      e.stopPropagation();
      window.MC_HUD_ON = !window.MC_HUD_ON;
      this.textContent = window.MC_HUD_ON ? "HUD" : "No HUD";
      this.classList.toggle("active", window.MC_HUD_ON);
      var cpu = document.getElementById("sim-cpu");
      var hudBox = cpu ? cpu.parentElement : null;
      if (hudBox) hudBox.style.visibility = window.MC_HUD_ON ? "visible" : "hidden";
    };
  }
});

document.addEventListener("DOMContentLoaded", function () {
  var win = document.getElementById("wpf-sim-window"); if (!win) return;
  new MutationObserver(function () {
    var big = /max|full/i.test(win.className) || win.style.position === "fixed";
    if (big && !win.classList.contains("is-maximized")) win.classList.add("is-maximized");
    else if (!big && win.classList.contains("is-maximized")) win.classList.remove("is-maximized");
  }).observe(win, { attributes: true, attributeFilter: ["class", "style"] });
});

document.addEventListener("DOMContentLoaded", function () {
  var _langGen = 0, _activeDict = null;
  var NAMES = { ES:"Español", CA:"Català", EN:"English", PT:"Português", IT:"Italiano", FR:"Français", ZH:"中文", HI:"हिन्दी", AR:"العربية (RTL)", RU:"Русский" };
  var norm = function (s) { return (s || "").replace(/\s+/g, " ").trim(); };
  var isExcluded = function (el) { return !el || !el.closest || !!el.closest("#web-lang-menu, [data-lang], script, style"); };
  var showLoadingHud = function (lang, show) {
    var ov = document.getElementById("mc-lang-loading-hud");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "mc-lang-loading-hud";
      ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(3,8,5,0.88);display:flex;align-items:center;justify-content:center;";
      ov.innerHTML = '<div style="border:1px solid #00FF41;background:#050D08;padding:22px 28px;text-align:center;font-family:Consolas,monospace;color:#00FF41;box-shadow:0 0 28px rgba(0,255,65,0.3);"><div id="mc-hud-l1" style="font-size:15px;font-weight:bold;margin-bottom:6px;"></div><div id="mc-hud-l2" style="font-size:12px;color:#A8E6BA;"></div></div>';
      document.body.appendChild(ov);
    }
    ov.style.display = show ? "flex" : "none";
    var HUD_SUB = { ES:"Traduciendo interfaz completa...", CA:"Traduint tota la interfície...", EN:"Translating full interface...", PT:"Traduzindo toda a interface...", IT:"Traduzione dell'intera interfaccia...", FR:"Traduction de toute l'interface...", ZH:"正在翻译完整界面...", HI:"संपूर्ण इंटरफ़ेस का अनुवाद किया जा रहा है...", AR:"جارٍ ترجمة الواجهة بالكامل...", RU:"Перевод всего интерфейса..." };
    if (show) { document.getElementById("mc-hud-l1").textContent = "🌐 " + (NAMES[lang] || lang); document.getElementById("mc-hud-l2").textContent = HUD_SUB[lang] || HUD_SUB.EN; }
  };
  var lookup = function (k, dict) {
    if (!k || !dict || /^(Master Commander|SNK Pro Developments|Vesna|Sherpa-ONNX)$/i.test(k)) return null;
    var direct = dict[k] || dict[k.toLowerCase()]; if (direct && direct !== k) return direct;
    var mPar = k.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    if (mPar) { var pb = lookup(norm(mPar[1]), dict); if (pb) return pb + " (" + mPar[2] + ")"; }
    return null;
  };
  var applyToDom = function (dict, isEs, gen) {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (gen && gen !== _langGen) return;
      if (isExcluded(n.parentElement)) continue;
      if (!n._mcOrigSaved) { n._mcRawEs = n.nodeValue; n._mcOrigEs = norm(n.nodeValue); n._mcOrigSaved = true; }
      if (isEs) { if (n.nodeValue !== n._mcRawEs) n.nodeValue = n._mcRawEs; continue; }
      var k = n._mcOrigEs; if (!k || !dict) continue;
      var tr = lookup(k, dict); if (tr) { var l = (n._mcRawEs.match(/^\s*/) || [""])[0], r = (n._mcRawEs.match(/\s*$/) || [""])[0]; n.nodeValue = l + tr + r; }
    }
    document.querySelectorAll("[title],[placeholder],[aria-label],[data-tooltip]").forEach(function (el) {
      if (isExcluded(el)) return;
      ["title","placeholder","aria-label","data-tooltip"].forEach(function (a) {
        var v = el.getAttribute(a); if (!v) return;
        var ba = "data-mc-orig-" + a; if (!el.hasAttribute(ba)) el.setAttribute(ba, norm(v));
        var orig = el.getAttribute(ba); if (isEs) { el.setAttribute(a, orig); return; }
        var trA = dict && lookup(orig, dict); if (trA) el.setAttribute(a, trA);
      });
    });
  };
  applyToDom(null, true, 0);
  window.applyWebLanguage = function (raw) {
    var lang = (raw || "ES").toUpperCase(); var gen = ++_langGen;
    _activeDict = null; window.MC_ACTIVE_PACK = null; showLoadingHud(lang, true);
    var oldSc = document.getElementById("mc-active-lang-script"); if (oldSc) oldSc.remove();
    try { localStorage.setItem("mc_web_lang", lang); } catch (e) {}
    WEB_STATE.lang = lang; document.documentElement.lang = lang.toLowerCase(); document.documentElement.dir = lang === "AR" ? "rtl" : "ltr";
    var lBtn = document.getElementById("web-lang-btn"); if (lBtn) lBtn.innerHTML = '<img src="assets/flags/flag_' + lang.toLowerCase() + '.png" alt="' + lang + '" class="flag-img" />' + lang + ' ▾';
    var vTog = document.getElementById("web-voice-toggle"), ov = document.getElementById("voice-notice-overlay"), pr = window.MC_DATA_UI && window.MC_DATA_UI.i18nPresets && window.MC_DATA_UI.i18nPresets[lang];
    var VNO_I18N = {
      ZH: { h:"🤖 VESNA AI — 无内置语音的语言 (ZH)", p1:"在 <strong>Master Commander</strong> 中，<strong>中文 (ZH)、印地语 (HI)、阿拉伯语 (AR) 和俄语 (RU)</strong> 100% 翻译整个界面，但默认关闭语音。", p2:"要在 <strong>ZH</strong> 中启用离线神经语音合成，请从官方 Sherpa-ONNX 模型库下载语音包：", b:"⬇ 下载 Sherpa-ONNX 神经语音模型 ↗" },
      HI: { h:"🤖 VESNA AI — बिना मूल आवाज़ वाली भाषा (HI)", p1:"<strong>Master Commander</strong> में <strong>चीनी (ZH), हिंदी (HI), अरबी (AR) और रूसी (RU)</strong> पूरे इंटरफ़ेस का 100% अनुवाद करते हैं, लेकिन आवाज़ डिफ़ॉल्ट रूप से बंद रहती है।", p2:"<strong>HI</strong> में ऑफ़लाइन न्यूरल वॉयस संश्लेषण सक्रिय करने के लिए, आधिकारिक Sherpa-ONNX रिपॉजिटरी से वॉयस पैक डाउनलोड करें:", b:"⬇ Sherpa-ONNX न्यूरल मॉडल डाउनलोड करें ↗" },
      AR: { h:"🤖 VESNA AI — لغة بدون صوت مدمج (AR)", p1:"في <strong>Master Commander</strong>، تترجم لغات <strong>الصينية (ZH) والهندية (HI) والعربية (AR) والروسية (RU)</strong> الواجهة بنسبة 100%، ولكن الصوت معطل افتراضيًا.", p2:"لتفعيل النطق الصوتي العصبي دون إنترنت باللغة <strong>AR</strong>، قم بتنزيل حزمة الصوت الرسمية من مستودع Sherpa-ONNX:", b:"⬇ تنزيل نماذج Sherpa-ONNX الصوتية ↗" },
      RU: { h:"🤖 VESNA AI — ЯЗЫК БЕЗ ВСТРОЕННОГО ГОЛОСА (RU)", p1:"В <strong>Master Commander</strong> языки <strong>китайский (ZH), хинди (HI), арабский (AR) и русский (RU)</strong> переводят 100% интерфейса, но голос отключен по умолчанию.", p2:"Чтобы включить автономный нейронный синтез речи на <strong>RU</strong>, скачайте голосовой пакет из официального репозитория Sherpa-ONNX:", b:"⬇ Скачать нейронные модели Sherpa-ONNX ↗" }
    };
    if (NO_VOICE_LANGS[lang]) {
      WEB_STATE.voiceEnabled = false; if (vTog && pr) { vTog.textContent = pr.voiceOff; vTog.classList.remove("active"); } showNoVoiceOverlay(lang);
      var vi = VNO_I18N[lang];
      if (ov && vi) { var ps = ov.querySelectorAll("p"), sp = ov.querySelector(".vno-header span"), lk = ov.querySelector(".vno-link"); if (sp) sp.textContent = vi.h; if (ps[0]) ps[0].innerHTML = vi.p1; if (ps[1]) ps[1].innerHTML = vi.p2; if (lk) lk.textContent = vi.b; }
    }
    else { if (ov) ov.hidden = true; if (vTog && pr) vTog.textContent = WEB_STATE.voiceEnabled ? pr.voiceOn : pr.voiceOff; }
    var sc = document.createElement("script"); sc.id = "mc-active-lang-script"; sc.src = "languages/" + lang.toLowerCase() + ".js?v=20261210";
    sc.onload = function () {
      if (gen !== _langGen || !window.MC_ACTIVE_PACK) { showLoadingHud(lang, false); return; }
      if (lang === "ES") { window.MC_ACTIVE_PACK = null; applyToDom(null, true, gen); showLoadingHud(lang, false); return; }
      var rawE = window.MC_ACTIVE_PACK.entries || {}, map = Object.create(null);
      Object.keys(rawE).forEach(function (k) { var v = rawE[k]; if (v && v !== k) { map[k] = v; map[k.toLowerCase()] = v; } });
      _activeDict = map; window.MC_ACTIVE_PACK = null; applyToDom(map, false, gen); showLoadingHud(lang, false);
    };
    sc.onerror = function () { showLoadingHud(lang, false); };
    document.head.appendChild(sc);
  };
  document.addEventListener("click", function (e) {
    var clrB = e.target.closest("#sim-clear-btn, .wpf-clear-btn, .wpf-console-wrap button");
    if (clrB && (clrB.id === "sim-clear-btn" || clrB.classList.contains("wpf-clear-btn") || /🗑|limpiar/i.test(clrB.textContent + clrB.title))) {
      e.preventDefault(); e.stopImmediatePropagation();
      var out = document.getElementById("sim-console-output"); if (out) out.innerHTML = "<p>&gt; Consola limpiada. Esperando...</p>";
      return;
    }
    var btn = e.target.closest("[data-lang]"); if (!btn) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var code = (btn.getAttribute("data-lang") || "").toUpperCase(); if (!code) return;
    var menu = document.getElementById("web-lang-menu"); if (menu) menu.hidden = true;
    window.applyWebLanguage(code);
  }, true);
  var _mcObsTimer = null; new MutationObserver(function (muts) { var hasEl = muts.some(function (m) { return m.addedNodes && m.addedNodes.length > 0; }); if (!hasEl) return; clearTimeout(_mcObsTimer); _mcObsTimer = setTimeout(function () { applyToDom(_activeDict, !_activeDict, _langGen); }, 60); }).observe(document.body, { childList: true, subtree: true });
});

window.addEventListener('keydown', function(e){ if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='l'){ var o=document.getElementById('sim-console-output'); if(o){ e.preventDefault(); o.innerHTML='<p>&gt; Consola limpiada. Esperando...</p>'; } } });


document.addEventListener('pointerdown', function(e){ var b=document.getElementById('sim-clear-btn'); var o=document.getElementById('sim-console-output'); if(!b||!o) return; var r=b.getBoundingClientRect(); if(e.clientX>=r.left-4 && e.clientX<=r.right+4 && e.clientY>=r.top-4 && e.clientY<=r.bottom+4){ e.preventDefault(); e.stopImmediatePropagation(); o.innerHTML='<p class="c-muted">&gt; Consola limpiada. Esperando...</p>'; } }, true);




document.addEventListener("DOMContentLoaded", function () {
  document.addEventListener("DOMContentLoaded", function () {
  var foot = document.getElementById("footer-mount");
  if (!foot || document.getElementById("apoyo")) return;
  var s = String.fromCharCode(47);
  var gh = "https:" + s + s + "github.com" + s + "nicolasgustavoramos" + s + "MasterCommander";
  var sec = document.createElement("section");
  sec.id = "apoyo";
  sec.className = "section-block";
  sec.innerHTML = '<div class="container"><div class="section-header"><span class="section-kicker">// SOFTWARE 100 % GRATUITO, SIN ANUNCIOS Y SIN TELEMETRÍA</span><h2>Impulsa Master Commander: Mecenazgo e Inclusión Digital</h2><p>Desarrollado de forma independiente por <strong>SNK Pro Developments</strong>. Tu apoyo mantiene la suite libre, accesible y en constante evolución.</p></div><div class="cards-grid"><article class="hud-card"><span class="hud-card-tag">TRANSPARENCIA TOTAL</span><h3>¿A qué se destina tu apoyo?</h3><ul><li><strong>Sostenibilidad del desarrollador:</strong> Dedicación continua de ingeniería y soporte técnico gratuito.</li><li><strong>Mantenimiento y mejoras:</strong> Nuevas funciones en los 33 módulos, guías y compatibilidad Windows 10/11.</li><li><strong>Firma digital Authenticode:</strong> Certificación oficial de binarios para evitar falsos positivos.</li></ul></article><article class="hud-card"><span class="hud-card-tag">IMPACTO SOCIAL Y EDUCACIÓN</span><h3>Accesibilidad y Alfabetización</h3><ul><li><strong>Autonomía sin barreras:</strong> Mantenimiento gratuito de herramientas accesibles para personas con discapacidad visual.</li><li><strong>Formación sin riesgos:</strong> Modo Simulación seguro y Guía de 24 Módulos abierta para estudiantes y docentes.</li></ul></article><article class="hud-card"><span class="hud-card-tag">CÓMO APOYAR HOY</span><h3>Únete como Mecenas o Colaborador</h3><ul><li><strong>1. Estrella en GitHub (Gratis):</strong> <a href="' + gh + '" target="_blank" rel="noopener" style="color:#00FF41;font-weight:bold;">Dar ⭐ Star al repositorio oficial ↗</a></li><li><strong>2. Foro y Feedback:</strong> Propón mejoras en <a href="' + gh + s + 'discussions" target="_blank" rel="noopener" style="color:#00FF41;font-weight:bold;">GitHub Discussions ↗</a> o mediante <a href="#" onclick="event.preventDefault();window.openSnkSupportModal();" style="color:#00FF41;font-weight:bold;">Soporte Técnico</a>.</li><li><strong>3. Aporte Directo / Patrocinio:</strong> <a href="' + gh + '" target="_blank" rel="noopener" style="color:#00FF41;font-weight:bold;">Apoyar el proyecto en GitHub ↗</a> • <a href="#" onclick="event.preventDefault();window.shareMasterCommander();" style="color:#00FF41;font-weight:bold;">Compartir ↗</a></li></ul></article></div></div>';
  foot.parentNode.insertBefore(sec, foot);
});
var mountBackTopButtons = function () {
    var secs = Array.from(document.querySelectorAll("main > section, #simulador, #arsenal, #multimedia, #enciclopedia, #apoyo"));
    var seen = new Set();
    secs.forEach(function (sec, idx) {
      if (!sec || seen.has(sec) || idx === 0 || sec.classList.contains("hero-section") || sec.querySelector(".sec-back-top-row")) return;
      seen.add(sec);
      var box = sec.querySelector(".container") || sec;
      var row = document.createElement("div"); row.className = "sec-back-top-row";
      var btn = document.createElement("button"); btn.type = "button"; btn.className = "sec-back-top-btn";
      btn.textContent = "⬆ Volver arriba";
      btn.setAttribute("title", "Regresar inmediatamente al inicio superior de la página.");
      btn.setAttribute("aria-label", "Regresar inmediatamente al inicio superior de la página.");
      btn.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };
      row.appendChild(btn);
      box.appendChild(row);
    });
  };
  mountBackTopButtons();
  setTimeout(mountBackTopButtons, 500);
});



document.addEventListener("DOMContentLoaded", function () {
  var oldFaq = document.getElementById("manual-faq-box");
  if (oldFaq) oldFaq.remove();
  var oldPdf = document.getElementById("manual-pdf-bar");
  if (oldPdf) oldPdf.remove();
});