/* ==========================================================================
   MASTER COMMANDER v1.0.0 — MOTOR INTERACTIVO WEB (SNK PRO DEVELOPMENTS)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMatrixBackground();
  initLanguageAndVoiceEngine();
  initWpfSimulator();
  renderArsenalCards();
  renderMultimediaGallery();
  renderEncyclopedia();
  initMermaidDiagrams();
  fetchGitHubReleaseStats();
});

/* ======================== 1. LLUVIA MATRIX DE FONDO ======================= */
function initMatrixBackground() {
  const canvas = document.getElementById("matrix-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const chars = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*";
  const fontSize = 16;
  let columns = 0;
  let drops = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -50));
  }

  resize();
  window.addEventListener("resize", resize);

  setInterval(() => {
    ctx.fillStyle = "rgba(5, 5, 5, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `bold ${fontSize}px Consolas, monospace`;

    for (let i = 0; i < drops.length; i++) {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = Math.random() > 0.94 ? "#FFFFFF" : "#00FF41";
      ctx.fillText(ch, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }, 45);
}

/* ======================== 2. MOTOR 10 IDIOMAS + ASISTENTE DE VOZ WEB ====== */
const WEB_STATE = {
  lang: "ES",
  voiceEnabled: false,
  voiceRate: 1.0,
  voiceVol: 1.0,
  lastSpoken: "",
  lastSpokenAt: 0
};

const BCP47_MAP = {
  ES: "es-ES", CA: "ca-ES", EN: "en-US", PT: "pt-PT", IT: "it-IT",
  FR: "fr-FR", ZH: "zh-CN", HI: "hi-IN", AR: "ar-SA", RU: "ru-RU"
};

function speakWeb(text, force = false) {
  if (!WEB_STATE.voiceEnabled || !("speechSynthesis" in window) || !text) return;
  const clean = text.replace(/[#*`>_~|•▸►✔✅❌⚠🛑🔥💡📋🌐📁🔍⚡🔉🔊🎙️🤖🎛️🔧📖🧭🧹↺ⓘ⬇⚙️🖥️🎨]/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return;

  const now = Date.now();
  if (!force && clean === WEB_STATE.lastSpoken && now - WEB_STATE.lastSpokenAt < 2500) return;
  WEB_STATE.lastSpoken = clean;
  WEB_STATE.lastSpokenAt = now;

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean.slice(0, 320));
    utter.lang = BCP47_MAP[WEB_STATE.lang] || "es-ES";
    utter.rate = WEB_STATE.voiceRate;
    utter.volume = WEB_STATE.voiceVol;
    window.speechSynthesis.speak(utter);
  } catch (_) {}
}

function initLanguageAndVoiceEngine() {
  const langBtn = document.getElementById("web-lang-btn");
  const langMenu = document.getElementById("web-lang-menu");
  const voiceToggle = document.getElementById("web-voice-toggle");
  const voiceGear = document.getElementById("web-voice-settings-btn");
  const voicePanel = document.getElementById("web-voice-panel");
  const rateSlider = document.getElementById("web-voice-rate");
  const volSlider = document.getElementById("web-voice-vol");
  const rateVal = document.getElementById("web-voice-rate-val");
  const volVal = document.getElementById("web-voice-vol-val");
  const testBtn = document.getElementById("web-voice-test");

  if (langBtn && langMenu) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (voicePanel) voicePanel.hidden = true;
      langMenu.hidden = !langMenu.hidden;
    });

    langMenu.querySelectorAll("button[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-lang");
        applyWebLanguage(code);
        langMenu.querySelectorAll("button[data-lang]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        langMenu.hidden = true;
      });
    });
  }

  if (voiceToggle) {
    voiceToggle.addEventListener("click", () => {
      WEB_STATE.voiceEnabled = !WEB_STATE.voiceEnabled;
      const preset = window.MC_DATA_UI?.i18nPresets?.[WEB_STATE.lang] || window.MC_DATA_UI.i18nPresets.ES;
      voiceToggle.textContent = WEB_STATE.voiceEnabled ? preset.voiceOn : preset.voiceOff;
      voiceToggle.classList.toggle("active", WEB_STATE.voiceEnabled);
      if (WEB_STATE.voiceEnabled) {
        speakWeb(preset.voiceTestPhrase, true);
      } else if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    });
  }

  if (voiceGear && voicePanel) {
    voiceGear.addEventListener("click", (e) => {
      e.stopPropagation();
      if (langMenu) langMenu.hidden = true;
      voicePanel.hidden = !voicePanel.hidden;
    });
  }

  if (rateSlider && rateVal) {
    rateSlider.addEventListener("input", () => {
      WEB_STATE.voiceRate = parseFloat(rateSlider.value);
      rateVal.textContent = `${WEB_STATE.voiceRate.toFixed(2)}x`;
    });
  }

  if (volSlider && volVal) {
    volSlider.addEventListener("input", () => {
      WEB_STATE.voiceVol = parseInt(volSlider.value, 10) / 100;
      volVal.textContent = `${volSlider.value}%`;
    });
  }

  if (testBtn) {
    testBtn.addEventListener("click", () => {
      WEB_STATE.voiceEnabled = true;
      const preset = window.MC_DATA_UI?.i18nPresets?.[WEB_STATE.lang] || window.MC_DATA_UI.i18nPresets.ES;
      if (voiceToggle) {
        voiceToggle.textContent = preset.voiceOn;
        voiceToggle.classList.add("active");
      }
      speakWeb(preset.voiceTestPhrase, true);
    });
  }

  document.addEventListener("click", (e) => {
    if (langMenu && !langMenu.contains(e.target) && e.target !== langBtn) langMenu.hidden = true;
    if (voicePanel && !voicePanel.contains(e.target) && e.target !== voiceGear) voicePanel.hidden = true;
  });

  document.addEventListener("mouseover", (e) => {
    if (!WEB_STATE.voiceEnabled) return;
    const target = e.target.closest(".hud-card, .btn-cyber, .shot-card, .doc-card, .sim-btn, .enc-tab");
    if (!target) return;
    const heading = target.querySelector("h3, h4, strong");
    const msg = heading ? `${heading.textContent}. ${target.querySelector("p, small")?.textContent || ""}` : target.textContent;
    speakWeb(msg, false);
  });
}

function applyWebLanguage(code) {
  const presets = window.MC_DATA_UI?.i18nPresets;
  if (!presets || !presets[code]) return;
  WEB_STATE.lang = code;
  const p = presets[code];

  document.documentElement.lang = code.toLowerCase();
  document.documentElement.dir = p.dir || "ltr";

  const langBtn = document.getElementById("web-lang-btn");
  if (langBtn) langBtn.textContent = p.flag;

  const heroSub = document.querySelector(".hero-subtitle");
  if (heroSub) heroSub.textContent = p.heroSub;

  const setupStrong = document.querySelector("#btn-download-setup strong");
  if (setupStrong) setupStrong.textContent = p.btnSetup;

  const exeStrong = document.querySelector("#btn-download-exe strong");
  if (exeStrong) exeStrong.textContent = p.btnExe;

  const navMap = {
    "#simulador": p.navSim,
    "#arsenal": p.navTools,
    "#multimedia": p.navMedia,
    "#enciclopedia": p.navEnc,
    "#descargas": p.navDl
  };
  Object.entries(navMap).forEach(([href, label]) => {
const a = document.querySelector(".nav-links a[href=\"" + href + "\"]");
if (a) a.textContent = label;
});
const voiceToggle = document.getElementById("web-voice-toggle");
if (voiceToggle) {
voiceToggle.textContent = WEB_STATE.voiceEnabled ? p.voiceOn : p.voiceOff;
}
if (WEB_STATE.voiceEnabled) {
speakWeb(p.voiceTestPhrase, true);
}
}
/* ======================== 3. SIMULADOR INTERACTIVO VENTANA WPF ============ */
function initWpfSimulator() {
const simWindow = document.getElementById("wpf-sim-window");
const consoleOut = document.getElementById("sim-console-output");
const statusText = document.getElementById("sim-status-text");
const progressBar = document.getElementById("sim-progress-bar");
const safeCheck = document.getElementById("sim-safe-mode");
const clearBtn = document.getElementById("sim-clear-console");
const vesnaBtn = document.getElementById("sim-vesna-btn");
const maxBtn = document.getElementById("sim-max-btn");
let simVesnaActive = true;
setInterval(() => {
const now = new Date();
const clk = document.getElementById("sim-clock");
if (clk) clk.textContent = now.toTimeString().slice(0, 8);
const cpu = document.getElementById("sim-cpu");
if (cpu) cpu.textContent = CPU: ${Math.floor(8 + Math.random() * 14)}%;
const net = document.getElementById("sim-net");
if (net) net.textContent = NET: ↓ ${(0.8 + Math.random() * 1.9).toFixed(1)} MB/s | ↑ ${(0.2 + Math.random() * 0.6).toFixed(1)} MB/s;
}, 1000);
// Colapsar / expandir secciones del panel lateral
document.querySelectorAll(".sim-sec-title").forEach((hdr) => {
hdr.style.cursor = "pointer";
hdr.addEventListener("click", () => {
const isExpanded = hdr.textContent.trim().startsWith("▾");
hdr.textContent = hdr.textContent.replace(isExpanded ? "▾" : "▸", isExpanded ? "▸" : "▾");
let next = hdr.nextElementSibling;
while (next && !next.classList.contains("sim-sec-title") && !next.classList.contains("sim-safe-check")) {
next.style.display = isExpanded ? "none" : "block";
next = next.nextElementSibling;
}
});
});
if (maxBtn && simWindow) {
maxBtn.addEventListener("click", () => {
simWindow.classList.toggle("sim-expanded");
if (simWindow.classList.contains("sim-expanded")) {
simWindow.style.position = "fixed";
simWindow.style.inset = "16px";
simWindow.style.zIndex = "500";
} else {
simWindow.style.position = "";
simWindow.style.inset = "";
simWindow.style.zIndex = "";
}
});
}
document.querySelectorAll(".skin-chip").forEach((chip) => {
chip.addEventListener("click", () => {
document.querySelectorAll(".skin-chip").forEach(c => c.classList.remove("active"));
chip.classList.add("active");
const skin = chip.getAttribute("data-skin");
if (simWindow) simWindow.setAttribute("data-wpf-skin", skin);
appendSimLine([SKIN] Tema visual cambiado a: ${chip.textContent}, "c-muted");
});
});
if (vesnaBtn) {
vesnaBtn.addEventListener("click", () => {
simVesnaActive = !simVesnaActive;
vesnaBtn.textContent = simVesnaActive ? "🤖 VESNA ON" : "🔇 VESNA OFF";
vesnaBtn.classList.toggle("active", simVesnaActive);
appendSimLine(simVesnaActive ? "[ROBOT] 🤖 Asistente de voz Vesna ACTIVADA." : "[ROBOT] 🔇 Asistente de voz Vesna DESACTIVADA.", "c-accent");
});
}
if (clearBtn && consoleOut) {
clearBtn.addEventListener("click", () => {
consoleOut.innerHTML = <p class="c-muted">&gt; Consola limpiada por el usuario.</p>;
});
}
function appendSimLine(text, cls = "c-accent") {
if (!consoleOut) return;
const p = document.createElement("p");
p.className = cls;
p.textContent = text;
consoleOut.appendChild(p);
consoleOut.scrollTop = consoleOut.scrollHeight;
}
document.querySelectorAll(".sim-btn").forEach((btn) => {
btn.addEventListener("click", () => {
const key = btn.getAttribute("data-action");
const data = window.MC_DATA_UI?.simulatorResponses?.[key];
if (!data) return;
const isSafe = safeCheck ? safeCheck.checked : true;
if (statusText) statusText.textContent = Estado: ${data.status};
if (progressBar) {
progressBar.style.width = "35%";
setTimeout(() => { progressBar.style.width = "100%"; }, 220);
setTimeout(() => {
progressBar.style.width = "0%";
if (statusText) statusText.textContent = "Estado: Listo (100%)";
}, 1100);
}
if (isSafe && (key === "limpieza" || key === "formateo" || key === "particiones" || key === "reparar_red")) {
appendSimLine(\n> ${btn.textContent}..., "c-accent");
appendSimLine([SIMULACIÓN] Modo Seguro activo: Vista previa lista sin modificar datos reales. Desmarca 'MODO SIMULACIÓN (SEGURO)' para simular ejecución completa., "c-warn");
} else {
data.lines.forEach((l, idx) => {
setTimeout(() => appendSimLine(l.text, l.cls), idx * 90);
});
}
if (simVesnaActive && WEB_STATE.voiceEnabled) {
speakWeb(data.voice, true);
}
});
});
}
/* ======================== 4. RENDER ARSENAL DE 7 SECCIONES ================ */
function renderArsenalCards() {
const grid = document.getElementById("features-grid");
const sections = window.MC_DATA_UI?.arsenalSections || [];
if (!grid) return;
grid.innerHTML = sections.map(sec => `

${sec.tag}
${sec.title}
${sec.desc}
{sec.tools.map(t => `<li>{t}`).join("")}
`).join("");
}
/* ======================== 5. MULTIMEDIA Y LIGHTBOX ======================== */
function createCyberSvgPlaceholder(title, subtitle) {
return `


`;
}
function renderMultimediaGallery() {
const grid = document.getElementById("screenshots-grid");
const shots = window.MC_DATA_UI?.screenshots || [];
const modal = document.getElementById("lightbox-modal");
const modalTitle = document.getElementById("lightbox-title");
const modalSlot = document.getElementById("lightbox-media-slot");
const modalDesc = document.getElementById("lightbox-desc");
const modalClose = document.getElementById("lightbox-close");
// Comprobar si existe el archivo de vídeo MP4; si no existe, mostrar banner Cypher limpio sin icono roto
const videoEl = document.getElementById("demo-video");
const videoFallback = document.getElementById("video-fallback-svg");
if (videoEl && videoFallback) {
fetch("assets/video/demo_master_commander.mp4", { method: "HEAD" })
.then(res => {
if (!res.ok) throw new Error("No video yet");
})
.catch(() => {
videoEl.hidden = true;
videoFallback.hidden = false;
videoFallback.innerHTML = createCyberSvgPlaceholder(
"DEMOSTRACIÓN EN VIDEO (1080p 60FPS)",
"Sube tu grabación MP4 como assets/video/demo_master_commander.mp4 para reproducirla aquí"
);
});
}
if (!grid) return;
grid.innerHTML = shots.map((s, idx) => `





${s.title}
${s.desc}
`).join("");
shots.forEach((s, idx) => {
const mediaBox = document.getElementById(shot-media-${idx});
const img = mediaBox?.querySelector("img");
if (img) {
img.addEventListener("error", () => {
mediaBox.innerHTML = createCyberSvgPlaceholder(s.title, s.src);
});
}
});
grid.querySelectorAll(".shot-card").forEach((card) => {
card.addEventListener("click", () => {
const idx = parseInt(card.getAttribute("data-shot-idx"), 10);
const item = shots[idx];
if (!item || !modal) return;
modalTitle.textContent = item.title;
modalDesc.textContent = item.desc;
const currentMedia = document.getElementById(shot-media-${idx});
modalSlot.innerHTML = currentMedia ? currentMedia.innerHTML : createCyberSvgPlaceholder(item.title, item.desc);
modal.hidden = false;
});
});
if (modalClose && modal) {
modalClose.addEventListener("click", () => { modal.hidden = true; });
modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
}
}
/* ======================== 6. ENCICLOPEDIA DE 52 ARCHIVOS Y BUSCADOR ======== */
function renderEncyclopedia() {
const files = window.MC_DATA_CODE?.files || [];
const treeContainer = document.getElementById("project-file-tree");
const detailViewer = document.getElementById("file-detail-viewer");
const searchInput = document.getElementById("global-search-input");
const searchCount = document.getElementById("search-results-count");
document.querySelectorAll(".enc-tab").forEach((tab) => {
tab.addEventListener("click", () => {
document.querySelectorAll(".enc-tab").forEach(t => t.classList.remove("active"));
document.querySelectorAll(".enc-panel").forEach(p => p.classList.remove("active"));
tab.classList.add("active");
const targetId = tab.getAttribute("data-tab");
document.getElementById(targetId)?.classList.add("active");
// Re-renderizar diagramas Mermaid cuando la pestaña sea visible
if (targetId === "tab-diagrams" && window.mermaid) {
try { window.mermaid.run(); } catch (_) {}
}
});
});
function showFileDetail(fileObj) {
if (!detailViewer || !fileObj) return;
detailViewer.innerHTML = `

${fileObj.path}

Capa: ${fileObj.group}
${fileObj.lines.toLocaleString()} líneas
${fileObj.role}



Sinopsis Técnica y Funcional
${fileObj.summary}
Anatomía Forense y Puntos Clave
{fileObj.details.map(d => `<li>{d}`).join("")}
`;
}
function renderTree(filterQuery = "") {
if (!treeContainer) return;
const q = filterQuery.trim().toLowerCase();
const filtered = q
? files.filter(f =>
f.path.toLowerCase().includes(q) ||
f.role.toLowerCase().includes(q) ||
f.summary.toLowerCase().includes(q) ||
f.details.some(d => d.toLowerCase().includes(q))
)
: files;
if (searchCount) searchCount.textContent = ${filtered.length} de ${files.length} archivos;
const groups = {};
filtered.forEach((f, idx) => {
if (!groups[f.group]) groups[f.group] = [];
groups[f.group].push({ ...f, _idx: idx });
});
treeContainer.innerHTML = Object.entries(groups).map(([grp, items]) => <div class="tree-group-title">${grp} (${items.length})</div> ${items.map(it =>

${it.path.split("\").pop()}
${it.lines} lín.

).join("")} ).join("");
treeContainer.querySelectorAll(".tree-item").forEach((btn) => {
btn.addEventListener("click", () => {
treeContainer.querySelectorAll(".tree-item").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
const p = btn.getAttribute("data-file-path");
const found = files.find(x => x.path === p);
if (found) showFileDetail(found);
});
});
if (filtered.length > 0) {
const firstBtn = treeContainer.querySelector(".tree-item");
if (firstBtn) firstBtn.classList.add("active");
showFileDetail(filtered[0]);
} else if (detailViewer) {
detailViewer.innerHTML = <p class="c-muted">No se encontraron archivos que coincidan con "${filterQuery}".</p>;
}
}
renderTree();
if (searchInput) {
searchInput.addEventListener("input", () => renderTree(searchInput.value));
}
const renderDocCards = (containerId, cards) => {
const el = document.getElementById(containerId);
if (!el || !cards) return;
el.innerHTML = cards.map(c => `

${c.title}
{c.items.map(i => `<li>{i}`).join("")}
`).join("");
};
renderDocCards("tesis-content-container", window.MC_DATA_UI?.tesisCards);
renderDocCards("manual-content-container", window.MC_DATA_UI?.manualCards);
renderDocCards("audit-content-container", window.MC_DATA_CODE?.auditCards);
}
/* ======================== 7. MERMAID & API GITHUB RELEASES ================ */
function initMermaidDiagrams() {
if (window.mermaid) {
window.mermaid.initialize({
startOnLoad: false,
theme: "dark",
themeVariables: {
primaryColor: "#0A1A0E",
primaryTextColor: "#00FF41",
primaryBorderColor: "#00FF41",
lineColor: "#00FF41",
secondaryColor: "#050505",
tertiaryColor: "#08120A"
}
});
}
}
async function fetchGitHubReleaseStats() {
const verEl = document.getElementById("gh-version");
const dlEl = document.getElementById("gh-downloads");
const badgeEl = document.getElementById("nav-release-badge");
try {
const resp = await fetch("github.com");
if (!resp.ok) throw new Error("Sin releases");
const releases = await resp.json();
if (!Array.isArray(releases) || releases.length === 0) {
if (dlEl) dlEl.textContent = "Lanzamiento v1.0.0";
return;
}
const latest = releases[0];
let totalDownloads = 0;
releases.forEach(r => {
(r.assets || []).forEach(a => { totalDownloads += (a.download_count || 0); });
});
if (verEl && latest.tag_name) verEl.textContent = latest.tag_name;
if (badgeEl && latest.tag_name) badgeEl.textContent = ${latest.tag_name} LIVE;
if (dlEl) dlEl.textContent = totalDownloads.toLocaleString();
} catch (_) {
if (dlEl) dlEl.textContent = "Disponible en Releases";
}
}

