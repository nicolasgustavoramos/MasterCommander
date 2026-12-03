document.addEventListener("DOMContentLoaded", function () {
  try { initMatrixBackground(); } catch (e) { console.error(e); }
  try { initLanguageAndVoiceEngine(); } catch (e) { console.error(e); }
  try { initWpfSimulator(); } catch (e) { console.error(e); }
  try { renderArsenalCards(); } catch (e) { console.error(e); }
  try { renderMultimediaGallery(); } catch (e) { console.error(e); }
  try { renderEncyclopedia(); } catch (e) { console.error(e); }
  try { initMermaidDiagrams(); } catch (e) { console.error(e); }
  try { fetchGitHubReleaseStats(); } catch (e) { console.error(e); }
});

function initMatrixBackground() {
  var canvas = document.getElementById("matrix-bg");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*";
  var fontSize = 16;
  var columns = 0;
  var drops = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = [];
    for (var i = 0; i < columns; i++) drops.push(Math.floor(Math.random() * -50));
  }
  resize();
  window.addEventListener("resize", resize);

  setInterval(function () {
    ctx.fillStyle = "rgba(5, 5, 5, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = "bold " + fontSize + "px Consolas, monospace";
    for (var i = 0; i < drops.length; i++) {
      var ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = Math.random() > 0.94 ? "#FFFFFF" : "#00FF41";
      ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }, 45);
}

var WEB_STATE = { lang: "ES", voiceEnabled: false, voiceRate: 1.0, voiceVol: 1.0, lastSpoken: "", lastSpokenAt: 0 };
var BCP47_MAP = { ES: "es-ES", CA: "ca-ES", EN: "en-US", PT: "pt-PT", IT: "it-IT", FR: "fr-FR", ZH: "zh-CN", HI: "hi-IN", AR: "ar-SA", RU: "ru-RU" };

function speakWeb(text, force) {
  if (!WEB_STATE.voiceEnabled || !("speechSynthesis" in window) || !text) return;
  var clean = String(text).replace(/[#*`>_~|•▸►✔✅❌⚠🛑🔥💡📋🌐📁🔍⚡🔉🔊🎙️🤖🎛️🔧📖🧭🧹↺ⓘ⬇⚙️🖥️🎨]/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return;
  var now = Date.now();
  if (!force && clean === WEB_STATE.lastSpoken && now - WEB_STATE.lastSpokenAt < 2500) return;
  WEB_STATE.lastSpoken = clean;
  WEB_STATE.lastSpokenAt = now;
  try {
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(clean.slice(0, 320));
    utter.lang = BCP47_MAP[WEB_STATE.lang] || "es-ES";
    utter.rate = WEB_STATE.voiceRate;
    utter.volume = WEB_STATE.voiceVol;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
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
    langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (voicePanel) voicePanel.hidden = true;
      langMenu.hidden = !langMenu.hidden;
    });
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
      WEB_STATE.voiceEnabled = !WEB_STATE.voiceEnabled;
      var preset = (window.MC_DATA_UI && window.MC_DATA_UI.i18nPresets && window.MC_DATA_UI.i18nPresets[WEB_STATE.lang]) || window.MC_DATA_UI.i18nPresets.ES;
      voiceToggle.textContent = WEB_STATE.voiceEnabled ? preset.voiceOn : preset.voiceOff;
      voiceToggle.classList.toggle("active", WEB_STATE.voiceEnabled);
      if (WEB_STATE.voiceEnabled) speakWeb(preset.voiceTestPhrase, true);
      else if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    });
  }

  if (voiceGear && voicePanel) {
    voiceGear.addEventListener("click", function (e) {
      e.stopPropagation();
      if (langMenu) langMenu.hidden = true;
      voicePanel.hidden = !voicePanel.hidden;
    });
  }

  if (rateSlider && rateVal) {
    rateSlider.addEventListener("input", function () {
      WEB_STATE.voiceRate = parseFloat(rateSlider.value);
      rateVal.textContent = WEB_STATE.voiceRate.toFixed(2) + "x";
    });
  }

  if (volSlider && volVal) {
    volSlider.addEventListener("input", function () {
      WEB_STATE.voiceVol = parseInt(volSlider.value, 10) / 100;
      volVal.textContent = volSlider.value + "%";
    });
  }

  if (testBtn) {
    testBtn.addEventListener("click", function () {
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
    if (!WEB_STATE.voiceEnabled) return;
    var target = e.target.closest(".hud-card, .btn-cyber, .shot-card, .doc-card, .sim-btn, .enc-tab");
    if (!target) return;
    var heading = target.querySelector("h3, h4, strong");
    var sub = target.querySelector("p, small");
    var msg = heading ? (heading.textContent + ". " + (sub ? sub.textContent : "")) : target.textContent;
    speakWeb(msg, false);
  });
}

function applyWebLanguage(code) {
  var presets = window.MC_DATA_UI && window.MC_DATA_UI.i18nPresets;
  if (!presets || !presets[code]) return;
  WEB_STATE.lang = code;
  var p = presets[code];
  document.documentElement.lang = code.toLowerCase();
  document.documentElement.dir = p.dir || "ltr";
  var langBtn = document.getElementById("web-lang-btn");
  if (langBtn) langBtn.textContent = p.flag;
  var heroSub = document.querySelector(".hero-subtitle");
  if (heroSub) heroSub.textContent = p.heroSub;
  var setupStrong = document.querySelector("#btn-download-setup strong");
  if (setupStrong) setupStrong.textContent = p.btnSetup;
  var exeStrong = document.querySelector("#btn-download-exe strong");
  if (exeStrong) exeStrong.textContent = p.btnExe;
  var navMap = { "#simulador": p.navSim, "#arsenal": p.navTools, "#multimedia": p.navMedia, "#enciclopedia": p.navEnc, "#descargas": p.navDl };
  Object.keys(navMap).forEach(function (href) {
    var a = document.querySelector('.nav-links a[href="' + href + '"]');
    if (a) a.textContent = navMap[href];
  });
  var voiceToggle = document.getElementById("web-voice-toggle");
  if (voiceToggle) voiceToggle.textContent = WEB_STATE.voiceEnabled ? p.voiceOn : p.voiceOff;
  if (WEB_STATE.voiceEnabled) speakWeb(p.voiceTestPhrase, true);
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
    var now = new Date();
    var clk = document.getElementById("sim-clock");
    if (clk) clk.textContent = now.toTimeString().slice(0, 8);
    var cpu = document.getElementById("sim-cpu");
    if (cpu) cpu.textContent = "CPU: " + Math.floor(8 + Math.random() * 14) + "%";
    var net = document.getElementById("sim-net");
    if (net) net.textContent = "NET: ↓ " + (0.8 + Math.random() * 1.9).toFixed(1) + " MB/s | ↑ " + (0.2 + Math.random() * 0.6).toFixed(1) + " MB/s";
  }, 1000);

  document.querySelectorAll(".sim-sec-title").forEach(function (hdr) {
    hdr.style.cursor = "pointer";
    hdr.addEventListener("click", function () {
      var isExpanded = hdr.textContent.trim().indexOf("▾") === 0;
      hdr.textContent = hdr.textContent.replace(isExpanded ? "▾" : "▸", isExpanded ? "▸" : "▾");
      var next = hdr.nextElementSibling;
      while (next && !next.classList.contains("sim-sec-title") && !next.classList.contains("sim-safe-check")) {
        next.style.display = isExpanded ? "none" : "block";
        next = next.nextElementSibling;
      }
    });
  });

  if (maxBtn && simWindow) {
    maxBtn.addEventListener("click", function () {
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

  document.querySelectorAll(".skin-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".skin-chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      var skin = chip.getAttribute("data-skin");
      if (simWindow) simWindow.setAttribute("data-wpf-skin", skin);
      appendSimLine("[SKIN] Tema visual cambiado a: " + chip.textContent, "c-muted");
    });
  });

  if (vesnaBtn) {
    vesnaBtn.addEventListener("click", function () {
      simVesnaActive = !simVesnaActive;
      vesnaBtn.textContent = simVesnaActive ? "🤖 VESNA ON" : "🔇 VESNA OFF";
      vesnaBtn.classList.toggle("active", simVesnaActive);
      appendSimLine(simVesnaActive ? "[ROBOT] 🤖 Asistente de voz Vesna ACTIVADA." : "[ROBOT] 🔇 Asistente de voz Vesna DESACTIVADA.", "c-accent");
    });
  }

  if (clearBtn && consoleOut) {
    clearBtn.addEventListener("click", function () {
      consoleOut.innerHTML = '<p class="c-muted">&gt; Consola limpiada por el usuario.</p>';
    });
  }

  function appendSimLine(text, cls) {
    if (!consoleOut) return;
    var p = document.createElement("p");
    p.className = cls || "c-accent";
    p.textContent = text;
    consoleOut.appendChild(p);
    consoleOut.scrollTop = consoleOut.scrollHeight;
  }

  document.querySelectorAll(".sim-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-action");
      var data = window.MC_DATA_UI && window.MC_DATA_UI.simulatorResponses && window.MC_DATA_UI.simulatorResponses[key];
      if (!data) return;

      var isSafe = safeCheck ? safeCheck.checked : true;
      if (statusText) statusText.textContent = "Estado: " + data.status;
      if (progressBar) {
        progressBar.style.width = "35%";
        setTimeout(function () { progressBar.style.width = "100%"; }, 220);
        setTimeout(function () {
          progressBar.style.width = "0%";
          if (statusText) statusText.textContent = "Estado: Listo (100%)";
        }, 1100);
      }

      if (isSafe && (key === "limpieza" || key === "formateo" || key === "particiones" || key === "reparar_red")) {
        appendSimLine("> " + btn.textContent + "...", "c-accent");
        appendSimLine("[SIMULACIÓN] Modo Seguro activo: Vista previa lista sin modificar datos reales. Desmarca MODO SIMULACIÓN para simular ejecución.", "c-warn");
      } else {
        data.lines.forEach(function (l, idx) {
          setTimeout(function () { appendSimLine(l.text, l.cls); }, idx * 90);
        });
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
    return '<article class="hud-card"><span class="hud-card-tag">' + sec.tag + '</span><h3>' + sec.title + '</h3><p>' + sec.desc + '</p><ul>' + sec.tools.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></article>';
  }).join("");
}

function createCyberSvgPlaceholder(title, subtitle) {
  return '<svg xmlns="http://w3.org" viewBox="0 0 960 540" width="100%" height="100%"><rect width="960" height="540" fill="#050806"/><rect x="14" y="14" width="932" height="512" rx="6" fill="none" stroke="#00FF41" stroke-width="2"/><text x="480" y="250" fill="#00FF41" font-family="Consolas, monospace" font-size="22" font-weight="bold" text-anchor="middle">' + title + '</text><text x="480" y="290" fill="#7FA88B" font-family="Consolas, monospace" font-size="14" text-anchor="middle">' + subtitle + '</text></svg>';
}

function renderMultimediaGallery() {
  var grid = document.getElementById("screenshots-grid");
  var shots = (window.MC_DATA_UI && window.MC_DATA_UI.screenshots) || [];
  var modal = document.getElementById("lightbox-modal");
  var modalTitle = document.getElementById("lightbox-title");
  var modalSlot = document.getElementById("lightbox-media-slot");
  var modalDesc = document.getElementById("lightbox-desc");
  var modalClose = document.getElementById("lightbox-close");

  var videoEl = document.getElementById("demo-video");
  var videoFallback = document.getElementById("video-fallback-svg");
  if (videoEl && videoFallback) {
    fetch("assets/video/demo_master_commander.mp4", { method: "HEAD" })
      .then(function (res) { if (!res.ok) throw new Error("No video"); })
      .catch(function () {
        videoEl.hidden = true;
        videoFallback.hidden = false;
        videoFallback.innerHTML = createCyberSvgPlaceholder("DEMOSTRACIÓN EN VIDEO (1080p 60FPS)", "Sube tu grabación MP4 como assets/video/demo_master_commander.mp4 para reproducirla aquí");
      });
  }

  if (!grid) return;
  grid.innerHTML = shots.map(function (s, idx) {
    return '<div class="shot-card" data-shot-idx="' + idx + '" tabindex="0" role="button"><div class="shot-media" id="shot-media-' + idx + '"><img src="' + s.src + '" alt="' + s.title + '" loading="lazy" /></div><div class="shot-info"><h4>' + s.title + '</h4><p>' + s.desc + '</p></div></div>';
  }).join("");

  grid.querySelectorAll(".shot-card").forEach(function (card) {
    card.addEventListener("click", function () {
      var idx = parseInt(card.getAttribute("data-shot-idx"), 10);
      var item = shots[idx];
      if (!item || !modal) return;
      modalTitle.textContent = item.title;
      modalDesc.textContent = item.desc;
      var currentMedia = document.getElementById("shot-media-" + idx);
      modalSlot.innerHTML = currentMedia ? currentMedia.innerHTML : createCyberSvgPlaceholder(item.title, item.desc);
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
      if (targetId === "tab-diagrams" && window.mermaid) {
        try { window.mermaid.run(); } catch (e) {}
      }
    });
  });

  function showFileDetail(fileObj) {
    if (!detailViewer || !fileObj) return;
    detailViewer.innerHTML = '<div class="detail-header"><h3>' + fileObj.path + '</h3><div class="detail-badges"><span class="detail-badge">Capa: ' + fileObj.group + '</span><span class="detail-badge">' + fileObj.lines.toLocaleString() + ' líneas</span><span class="detail-badge">' + fileObj.role + '</span></div></div><div class="detail-section"><h4>Sinopsis Técnica y Funcional</h4><p>' + fileObj.summary + '</p></div><div class="detail-section"><h4>Anatomía Forense y Puntos Clave</h4><ul>' + fileObj.details.map(function (d) { return '<li>' + d + '</li>'; }).join("") + '</ul></div>';
  }

function renderTree(filterQuery) {
if (!treeContainer) return;
var q = (filterQuery || "").trim().toLowerCase();
var filtered = q ? files.filter(function (f) {
return f.path.toLowerCase().indexOf(q) !== -1 || f.role.toLowerCase().indexOf(q) !== -1 || f.summary.toLowerCase().indexOf(q) !== -1 || f.details.some(function (d) { return d.toLowerCase().indexOf(q) !== -1; });
}) : files;
if (searchCount) searchCount.textContent = filtered.length + " de " + files.length + " archivos";
var groups = {};
filtered.forEach(function (f) {
if (!groups[f.group]) groups[f.group] = [];
groups[f.group].push(f);
});
treeContainer.innerHTML = Object.keys(groups).map(function (grp) {
var items = groups[grp];
return '' + grp + ' (' + items.length + ')' + items.map(function (it) {
var fileName = it.path.split(String.fromCharCode(92)).pop();
return '' + fileName + '' + it.lines + ' lín.';
}).join("");
}).join("");
treeContainer.querySelectorAll(".tree-item").forEach(function (btn) {
btn.addEventListener("click", function () {
treeContainer.querySelectorAll(".tree-item").forEach(function (b) { b.classList.remove("active"); });
btn.classList.add("active");
var p = btn.getAttribute("data-file-path");
var found = files.find(function (x) { return x.path === p; });
if (found) showFileDetail(found);
});
});
if (filtered.length > 0) {
var firstBtn = treeContainer.querySelector(".tree-item");
if (firstBtn) firstBtn.classList.add("active");
showFileDetail(filtered[0]);
}
}
renderTree("");
if (searchInput) searchInput.addEventListener("input", function () { renderTree(searchInput.value); });
function renderDocCards(containerId, cards) {
var el = document.getElementById(containerId);
if (!el || !cards) return;
el.innerHTML = cards.map(function (c) {
return '' + c.title + '' + c.items.map(function (i) { return '' + i + ''; }).join("") + '';
}).join("");
}
renderDocCards("tesis-content-container", window.MC_DATA_UI && window.MC_DATA_UI.tesisCards);
renderDocCards("manual-content-container", window.MC_DATA_UI && window.MC_DATA_UI.manualCards);
renderDocCards("audit-content-container", window.MC_DATA_CODE && window.MC_DATA_CODE.auditCards);
}
function initMermaidDiagrams() {
if (window.mermaid) {
window.mermaid.initialize({ startOnLoad: false, theme: "dark", themeVariables: { primaryColor: "#0A1A0E", primaryTextColor: "#00FF41", primaryBorderColor: "#00FF41", lineColor: "#00FF41", secondaryColor: "#050505", tertiaryColor: "#08120A" } });
}
}
function fetchGitHubReleaseStats() {
var verEl = document.getElementById("gh-version");
var dlEl = document.getElementById("gh-downloads");
var badgeEl = document.getElementById("nav-release-badge");
fetch("github.com")
.then(function (resp) { if (!resp.ok) throw new Error("No releases"); return resp.json(); })
.then(function (releases) {
if (!Array.isArray(releases) || releases.length === 0) return;
var latest = releases[0];
var totalDownloads = 0;
releases.forEach(function (r) { (r.assets || []).forEach(function (a) { totalDownloads += (a.download_count || 0); }); });
if (verEl && latest.tag_name) verEl.textContent = latest.tag_name;
if (badgeEl && latest.tag_name) badgeEl.textContent = latest.tag_name + " LIVE";
if (dlEl) dlEl.textContent = totalDownloads.toLocaleString();
})
.catch(function () { if (dlEl) dlEl.textContent = "v1.0.0 Disponible"; });
}

