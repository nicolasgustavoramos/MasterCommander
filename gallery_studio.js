(function () {
  var CSS = [
    ".mc-studio-wrap{display:flex;flex-direction:column;gap:14px;margin-top:18px;}",
    ".mc-studio-toolbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:rgba(6,13,8,0.94);border:1px solid var(--btn-border);padding:12px 14px;border-radius:6px;}",
    ".mc-studio-cats{display:flex;flex-wrap:wrap;gap:6px;}",
    ".mc-cat-btn{padding:6px 11px;background:var(--btn-bg);border:1px solid var(--btn-border);color:var(--text-primary);font-family:var(--font-mono);font-size:0.74rem;font-weight:700;cursor:pointer;border-radius:3px;}",
    ".mc-cat-btn:hover,.mc-cat-btn.active{background:var(--accent);color:#050505;border-color:var(--accent);}",
    ".mc-studio-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;}",
    ".mc-studio-search{background:#040806;border:1px solid var(--accent);color:var(--text-primary);padding:6px 10px;font-family:var(--font-mono);font-size:0.78rem;border-radius:3px;min-width:210px;}",
    ".mc-deck-main{display:grid;grid-template-columns:320px 1fr;gap:14px;align-items:stretch;}",
    ".mc-deck-list{background:rgba(6,13,8,0.94);border:1px solid var(--btn-border);border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;}",
    ".mc-deck-list-hdr{padding:10px 12px;background:rgba(0,255,65,0.12);border-bottom:1px solid var(--btn-border);color:var(--accent);font-size:0.78rem;font-weight:800;display:flex;justify-content:space-between;}",
    ".mc-deck-items{overflow-y:auto;padding:6px;display:flex;flex-direction:column;gap:4px;max-height:265px;}",
    ".mc-deck-item{display:flex;align-items:flex-start;gap:8px;padding:7px 9px;background:transparent;border:1px solid transparent;color:var(--text-primary);font-family:var(--font-mono);font-size:0.74rem;text-align:left;cursor:pointer;border-radius:3px;}",
    ".mc-deck-item:hover,.mc-deck-item.active{background:var(--btn-hover);border-color:var(--accent);color:var(--accent);}",
    ".mc-deck-num{color:var(--accent);font-weight:800;flex-shrink:0;}",
    ".mc-deck-stage{background:rgba(6,13,8,0.95);border:1.5px solid var(--accent);border-radius:6px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;}",
    ".mc-stage-screen{background:#020503;border:1px solid var(--btn-border);border-radius:4px;overflow:hidden;display:flex;align-items:center;justify-content:center;min-height:360px;cursor:zoom-in;}",
    ".mc-stage-screen img{width:100%;max-height:430px;object-fit:contain;display:block;}",
    ".mc-stage-nav{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;}",
    ".mc-stage-meta{flex:1 1 auto;background:rgba(4,9,6,0.92);border:1px solid var(--btn-border);border-radius:4px;padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;}",
    ".mc-stage-meta h3{color:var(--accent);font-size:1.02rem;margin:6px 0;}",
    ".mc-stage-meta p{color:#E4FFEB;font-size:0.86rem;margin:0;line-height:1.68;}",
    ".mc-filmstrip-wrap{background:rgba(6,13,8,0.94);border:1px solid var(--btn-border);border-radius:6px;padding:10px;}",
    ".mc-filmstrip{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;}",
    ".mc-thumb{flex:0 0 132px;background:#030604;border:1.5px solid var(--btn-border);border-radius:4px;overflow:hidden;cursor:pointer;padding:0;text-align:left;}",
    ".mc-thumb:hover,.mc-thumb.active{border-color:var(--accent);}",
    ".mc-thumb img{width:100%;height:74px;object-fit:cover;display:block;}",
    ".mc-thumb span{display:block;padding:4px 6px;font-family:var(--font-mono);font-size:0.68rem;color:var(--accent);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    "@media(max-width:960px){.mc-deck-main{grid-template-columns:1fr;}}"
  ].join("\n");

  function el(tag, cls, txt) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (txt != null) d.textContent = txt;
    return d;
  }

  function injectCss() {
    if (document.getElementById("mc-studio-css")) return;
    var s = document.createElement("style");
    s.id = "mc-studio-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  window.renderMultimediaGallery = function () {
    injectCss();
    var grid = document.getElementById("screenshots-grid");
    var shots = (window.MC_DATA_UI && window.MC_DATA_UI.screenshots) || [];
    var vMount = document.getElementById("video-mount");
    if (vMount) {
      var bImg = vMount.querySelector("img");
      if (bImg) bImg.src = "assets/img/banner_arsenal_mc.jpg";
    }
    if (!grid || !shots.length) return;

    var host = grid.parentElement;
    var old = document.getElementById("mc-visual-studio");
    if (old) old.remove();

    var studio = el("div", "mc-studio-wrap");
    studio.id = "mc-visual-studio";
    host.insertBefore(studio, grid);

    var state = { cat: "Todas", query: "", activeIdx: 0, view: "deck", tourTimer: null };
    var cats = ["Todas"];
    shots.forEach(function (s) { if (cats.indexOf(s.category) === -1) cats.push(s.category); });

    function filtered() {
      var q = state.query.trim().toLowerCase();
      return shots.filter(function (s) {
        var cOk = state.cat === "Todas" || s.category === state.cat;
        var qOk = !q || s.title.toLowerCase().indexOf(q) !== -1 || s.desc.toLowerCase().indexOf(q) !== -1 || s.num.indexOf(q) !== -1;
        return cOk && qOk;
      });
    }

    function openLightbox(item) {
      var m = document.getElementById("lightbox-modal");
      var mt = document.getElementById("lightbox-title");
      var ms = document.getElementById("lightbox-media-slot");
      var md = document.getElementById("lightbox-desc");
      if (!m || !item) return;
      mt.textContent = "#" + item.num + " — " + item.title;
      md.textContent = item.desc;
      ms.innerHTML = "";
      var im = el("img");
      im.src = item.src;
      im.alt = item.title;
      ms.appendChild(im);
      m.hidden = false;
    }

    function stopTour() {
      if (state.tourTimer) { clearInterval(state.tourTimer); state.tourTimer = null; }
    }

    function render() {
      var list = filtered();
      if (state.activeIdx >= list.length) state.activeIdx = 0;
      var cur = list[state.activeIdx] || shots[0];
      studio.innerHTML = "";

      // Toolbar
      var bar = el("div", "mc-studio-toolbar");
      var catBox = el("div", "mc-studio-cats");
      cats.forEach(function (c) {
        var cnt = c === "Todas" ? shots.length : shots.filter(function (x) { return x.category === c; }).length;
        var b = el("button", "mc-cat-btn" + (state.cat === c ? " active" : ""), c + " (" + cnt + ")");
        b.type = "button";
        b.onclick = function () { stopTour(); state.cat = c; state.activeIdx = 0; render(); };
        catBox.appendChild(b);
      });
      bar.appendChild(catBox);

      var ctrls = el("div", "mc-studio-controls");
      var qIn = el("input", "mc-studio-search");
      qIn.type = "search";
      qIn.placeholder = "Filtrar entre las 65 capturas...";
      qIn.value = state.query;
      qIn.oninput = function () { stopTour(); state.query = qIn.value; state.activeIdx = 0; render(); var f = studio.querySelector(".mc-studio-search"); if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); } };
      ctrls.appendChild(qIn);

      var tourB = el("button", "hud-ctrl-btn", state.tourTimer ? "⏸ PAUSAR TOUR" : "▶ AUTO-TOUR");
      tourB.type = "button";
      tourB.onclick = function () {
        if (state.tourTimer) { stopTour(); render(); return; }
        state.view = "deck";
        state.tourTimer = setInterval(function () {
          var l = filtered();
          if (!l.length) return;
          state.activeIdx = (state.activeIdx + 1) % l.length;
          render();
          if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            var u = new SpeechSynthesisUtterance("Captura " + l[state.activeIdx].num + ": " + l[state.activeIdx].title + ". " + l[state.activeIdx].desc);
            u.lang = "es-ES";
            window.speechSynthesis.speak(u);
          }
        }, 7000);
        render();
      };
      ctrls.appendChild(tourB);

      var viewB = el("button", "hud-ctrl-btn", state.view === "deck" ? "⊞ VISTA CUADRÍCULA" : "🎞️ VISTA VISOR SLIDER");
      viewB.type = "button";
      viewB.onclick = function () { stopTour(); state.view = state.view === "deck" ? "grid" : "deck"; render(); };
      ctrls.appendChild(viewB);
      bar.appendChild(ctrls);
      studio.appendChild(bar);

      if (state.view === "deck") {
        var main = el("div", "mc-deck-main");

        // Left index + vertical banner
        var left = el("aside", "mc-deck-list");
        var hdr = el("div", "mc-deck-list-hdr");
        hdr.appendChild(el("span", "", "ÍNDICE DE CAPTURAS"));
        hdr.appendChild(el("span", "", list.length + " / " + shots.length));
        left.appendChild(hdr);

        var itemsWrap = el("div", "mc-deck-items");
        list.forEach(function (it, i) {
          var row = el("button", "mc-deck-item" + (i === state.activeIdx ? " active" : ""));
          row.type = "button";
          row.appendChild(el("span", "mc-deck-num", "#" + it.num));
          row.appendChild(el("span", "", it.title));
          row.onclick = function () { stopTour(); state.activeIdx = i; render(); };
          itemsWrap.appendChild(row);
        });
        left.appendChild(itemsWrap);

        var vBox = el("div");
        vBox.style.cssText = "flex:1 1 auto;padding:10px;border-top:1px solid var(--btn-border);background:#030604;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:6px;";
        var vImg = el("img");
        vImg.src = "assets/img/banner_vertical_mc.jpg";
        vImg.alt = "Master Commander Software Suite";
        vImg.style.cssText = "width:100%;height:100%;object-fit:contain;border-radius:4px;border:1px solid rgba(0,255,65,0.35);";
        var vCap = el("span", "", "// MASTER COMMANDER SUITE x64");
        vCap.style.cssText = "font-size:0.68rem;color:var(--accent);font-weight:700;letter-spacing:0.6px;";
        vBox.appendChild(vImg);
        vBox.appendChild(vCap);
        left.appendChild(vBox);
        main.appendChild(left);

        // Right stage
        var right = el("div", "mc-deck-stage");
        var scr = el("div", "mc-stage-screen");
        scr.title = "Haz clic para ampliar en Alta Definición 1:1";
        var bigIm = el("img");
        bigIm.src = cur.src;
        bigIm.alt = cur.title;
        scr.appendChild(bigIm);
        scr.onclick = function () { openLightbox(cur); };
        right.appendChild(scr);

        var nav = el("div", "mc-stage-nav");
        var navL = el("div");
        navL.style.cssText = "display:flex;gap:8px;";
        var prevB = el("button", "hud-ctrl-btn", "◀ ANTERIOR");
        prevB.type = "button";
        prevB.onclick = function () { stopTour(); state.activeIdx = (state.activeIdx - 1 + list.length) % list.length; render(); };
        var nextB = el("button", "hud-ctrl-btn", "SIGUIENTE ▶");
        nextB.type = "button";
        nextB.onclick = function () { stopTour(); state.activeIdx = (state.activeIdx + 1) % list.length; render(); };
        navL.appendChild(prevB);
        navL.appendChild(nextB);
        var midLbl = el("span", "", "CAPTURA #" + cur.num + " DE " + shots.length + " • " + cur.category.toUpperCase());
        midLbl.style.cssText = "color:var(--accent);font-size:0.78rem;font-weight:800;";
        var navR = el("div");
        navR.style.cssText = "display:flex;gap:8px;";
        var readB = el("button", "hud-ctrl-btn", "🔊 LEER CON VESNA");
        readB.type = "button";
        readB.onclick = function () {
          if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            var u = new SpeechSynthesisUtterance("Captura " + cur.num + ": " + cur.title + ". " + cur.desc);
            u.lang = "es-ES";
            window.speechSynthesis.speak(u);
          }
        };
        var hdB = el("button", "hud-ctrl-btn", "🔍 AMPLIAR HD");
        hdB.type = "button";
        hdB.onclick = function () { openLightbox(cur); };
        navR.appendChild(readB);
        navR.appendChild(hdB);
        nav.appendChild(navL);
        nav.appendChild(midLbl);
        nav.appendChild(navR);
        right.appendChild(nav);

        var meta = el("div", "mc-stage-meta");
        var metaTop = el("div");
        metaTop.appendChild(el("span", "hud-card-tag", "CAPTURA #" + cur.num + " // " + cur.category.toUpperCase() + " • 🎙️ AUDIODESCRIPCIÓN VESNA AI"));
        metaTop.appendChild(el("h3", "", cur.title));
        metaTop.appendChild(el("p", "", cur.desc));
        meta.appendChild(metaTop);
        var metaFoot = el("div");
        metaFoot.style.cssText = "padding-top:10px;border-top:1px solid var(--btn-border);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;font-size:0.74rem;color:var(--text-secondary);";
        metaFoot.appendChild(el("span", "", "// ARQUITECTURA NATIVA .NET 9 WPF x64 • ZERO-TELEMETRY • MODO SIMULACIÓN SEGURO"));
        var snk = el("strong", "", "SNK PRO DEVELOPMENTS");
        snk.style.color = "var(--accent)";
        metaFoot.appendChild(snk);
        meta.appendChild(metaFoot);
        right.appendChild(meta);
        main.appendChild(right);
        studio.appendChild(main);

        // Filmstrip
        var stripWrap = el("div", "mc-filmstrip-wrap");
        var strip = el("div", "mc-filmstrip");
        list.forEach(function (it, i) {
          var th = el("button", "mc-thumb" + (i === state.activeIdx ? " active" : ""));
          th.type = "button";
          th.title = "#" + it.num + " — " + it.title;
          var ti = el("img");
          ti.src = it.src.replace("gallery/mc_", "gallery/thumbs/mc_").replace(".png", ".jpg");
          ti.loading = "lazy";
          ti.alt = it.title;
          th.appendChild(ti);
          th.appendChild(el("span", "", "#" + it.num + " " + it.title));
          th.onclick = function () { stopTour(); state.activeIdx = i; render(); };
          strip.appendChild(th);
        });
        stripWrap.appendChild(strip);
        studio.appendChild(stripWrap);
        grid.style.display = "none";
        var actTh = strip.querySelector(".mc-thumb.active");
        if (actTh) { strip.scrollLeft = actTh.offsetLeft - (strip.clientWidth / 2) + (actTh.clientWidth / 2); }
      } else {
        grid.style.display = "grid";
        grid.innerHTML = "";
        list.forEach(function (it) {
          var card = el("div", "shot-card");
          card.tabIndex = 0;
          card.setAttribute("role", "button");
          var med = el("div", "shot-media");
          var cim = el("img");
          cim.src = it.src.replace("gallery/mc_", "gallery/thumbs/mc_").replace(".png", ".jpg");
          cim.loading = "lazy";
          cim.alt = it.title;
          med.appendChild(cim);
          var inf = el("div", "shot-info");
          inf.appendChild(el("span", "hud-card-tag", "#" + it.num + " • " + it.category));
          inf.appendChild(el("h4", "", it.title));
          inf.appendChild(el("p", "", it.desc));
          card.appendChild(med);
          card.appendChild(inf);
          card.onclick = function () { openLightbox(it); };
          grid.appendChild(card);
        });
      }
    }
    render();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.renderMultimediaGallery);
  } else {
    window.renderMultimediaGallery();
  }
})();

(function attachStudioTooltips() {
  var CAT_TIPS = {
    "Todas": "Muestra las 65 capturas oficiales ordenadas cronológicamente desde la pantalla de bienvenida inicial hasta las 10 traducciones en vivo.",
    "Onboarding & Legal": "Muestra el flujo de primer arranque: pantalla de bienvenida multimedia, aceptación de términos EULA y visor legal.",
    "Consola & Diagnóstico": "Muestra la consola central Cypher Matrix HUD, el protocolo Auto-Piloto en 5 fases, hardware WMI, red, batería y limpieza.",
    "Forense & Respaldo": "Muestra las herramientas de continuidad y rescate: puntos VSS sin límite de 24h, backup de Registro y Recuperador Forense MFT/Carving.",
    "Limpieza & Saneamiento": "Muestra el Buscador de Duplicados por huella MD5, el Desinstalador con Destrucción Forzada y el Eliminador de Bloatware UWP.",
    "Control & Procesos": "Muestra el control en tiempo real del sistema: Procesos con escudo anti-BSOD, Servicios Win32, Inicio y Optimizador TRIM/HDD.",
    "Red, Seguridad & Discos": "Muestra gestión de adaptadores y DNS, Traceroute, Topología de Puertos, Escaneo Antimalware, Auditor, SFC/DISM, Drivers y Particiones.",
    "Widgets, Reportes & Config": "Muestra el Programador de Tareas silenciosas, Historial PDF/TXT, 410 FAQ, los 3 Widgets HUD flotantes, Guía 24 Módulos y Ajustes.",
    "6 Skins & 10 Idiomas": "Muestra el cambio en caliente entre los 6 temas visuales HUD (Cypher, Light, Fux, Amber, DeepBlue, Ultra) y los 10 idiomas incluidos RTL."
  };

  function applyRichTooltips() {
    var st = document.getElementById("mc-visual-studio");
    if (!st) return;
    var shots = (window.MC_DATA_UI && window.MC_DATA_UI.screenshots) || [];

    st.querySelectorAll(".mc-cat-btn").forEach(function (b) {
      var raw = b.textContent.replace(/\s*\(\d+\)\s*$/, "").trim();
      var tip = CAT_TIPS[raw] || ("Filtra la galería para mostrar únicamente las capturas pertenecientes al bloque " + raw + ".");
      b.title = tip;
      b.setAttribute("aria-label", tip);
    });

    var qIn = st.querySelector(".mc-studio-search");
    if (qIn) {
      var qTip = "Escribe el nombre de una herramienta, función técnica o número de captura para filtrar al instante entre las 65 pantallas.";
      qIn.title = qTip;
      qIn.setAttribute("aria-label", qTip);
    }

    st.querySelectorAll(".hud-ctrl-btn").forEach(function (b) {
      var tx = b.textContent.trim();
      var tip = "";
      if (tx.indexOf("AUTO-TOUR") !== -1 || tx.indexOf("PAUSAR TOUR") !== -1) {
        tip = "Activa o detiene la presentación guiada automática que recorre captura por captura narrando su audiodescripción completa con Vesna AI.";
      } else if (tx.indexOf("CUADRÍCULA") !== -1) {
        tip = "Cambia el estudio panorámico por una cuadrícula completa donde explorar todas las capturas ordenadas secuencialmente del #01 al #65.";
      } else if (tx.indexOf("VISOR SLIDER") !== -1) {
        tip = "Vuelve al estudio interactivo con índice lateral, audiodescripción detallada para Vesna AI y tira deslizante horizontal.";
      } else if (tx.indexOf("ANTERIOR") !== -1) {
        tip = "Retrocede a la captura previa en la secuencia de uso (también puedes pulsar la tecla Flecha Izquierda).";
      } else if (tx.indexOf("SIGUIENTE") !== -1) {
        tip = "Avanza a la siguiente captura en la secuencia de uso (también puedes pulsar la tecla Flecha Derecha).";
      } else if (tx.indexOf("VESNA") !== -1) {
        tip = "Inicia la locución audiodescriptiva completa en 6 dimensiones para que personas con discapacidad visual puedan imaginar toda la pantalla.";
      } else if (tx.indexOf("AMPLIAR HD") !== -1) {
        tip = "Abre esta captura en el visor modal de alta definición (1366x768) junto con su ficha audiodescriptiva ampliada.";
      }
      if (tip) {
        b.title = tip;
        b.setAttribute("aria-label", tip);
      }
    });

    st.querySelectorAll(".mc-deck-item").forEach(function (item) {
      var numEl = item.querySelector(".mc-deck-num");
      var numCode = numEl ? numEl.textContent.replace("#", "").trim() : "";
      var found = shots.find(function (s) { return s.num === numCode; });
      var tip = found
        ? ("Inspeccionar en el visor la captura #" + found.num + " [" + found.category + "]: " + found.desc.slice(0, 175) + "...")
        : "Seleccionar esta captura para cargarla en el visor principal y escuchar su audiodescripción.";
      item.title = tip;
      item.setAttribute("aria-label", tip);
    });

    st.querySelectorAll(".mc-thumb").forEach(function (th, idx) {
      var img = th.querySelector("img");
      var altTxt = img ? img.alt : "";
      var found = shots.find(function (s) { return s.title === altTxt; }) || shots[idx];
      var tip = found
        ? ("Miniatura #" + found.num + " (" + found.category + "): Haz clic para visualizar esta interfaz y leer su audiodescripción de 6 dimensiones.")
        : "Haz clic para cargar esta captura en el visor principal.";
      th.title = tip;
      th.setAttribute("aria-label", tip);
    });

    var vb = st.querySelector(".mc-deck-list img");
    if (vb) {
      var vTip = "Emblema visual oficial de Master Commander Software Suite x64 desarrollada por SNK Pro Developments.";
      vb.title = vTip;
      vb.setAttribute("aria-label", vTip);
    }

    var scr = st.querySelector(".mc-stage-screen");
    if (scr) {
      var sTip = "Pantalla activa en vista previa. Haz clic sobre la imagen para ampliarla a resolución completa en el Lightbox HD.";
      scr.title = sTip;
      scr.setAttribute("aria-label", sTip);
    }
  }

  window.addEventListener("load", function () {
    setTimeout(applyRichTooltips, 240);
    var st = document.getElementById("mc-visual-studio");
    if (st) new MutationObserver(applyRichTooltips).observe(st, { childList: true, subtree: true });
  });
})();

(function fixLightboxViewport() {
  var st = document.createElement("style");
  st.textContent = [
    "#lightbox-modal{position:fixed!important;inset:0!important;z-index:99999!important;background:rgba(2,6,4,0.92)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important;}",
    "#lightbox-modal[hidden]{display:none!important;}",
    "#lightbox-modal .lightbox-dialog{width:min(1040px,95vw)!important;max-height:92vh!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;background:#060D08!important;border:1.5px solid #00FF41!important;border-radius:6px!important;}",
    "#lightbox-modal .lightbox-topbar{flex:0 0 auto!important;display:flex!important;justify-content:space-between!important;align-items:center!important;padding:10px 16px!important;background:rgba(0,255,65,0.14)!important;border-bottom:1px solid rgba(0,255,65,0.35)!important;}",
    "#lightbox-modal .lightbox-body{flex:1 1 auto!important;overflow-y:auto!important;padding:12px!important;display:flex!important;align-items:center!important;justify-content:center!important;}",
    "#lightbox-modal .lightbox-body img{max-width:100%!important;max-height:56vh!important;width:auto!important;height:auto!important;object-fit:contain!important;}",
    "#lightbox-modal .lightbox-caption{flex:0 0 auto!important;max-height:22vh!important;overflow-y:auto!important;padding:12px 16px!important;text-align:left!important;font-size:0.84rem!important;line-height:1.55!important;border-top:1px solid rgba(0,255,65,0.35)!important;}"
  ].join("");
  document.head.appendChild(st);
  document.addEventListener("keydown", function (e) {
    var m = document.getElementById("lightbox-modal");
    if (e.key === "Escape" && m && !m.hidden) m.hidden = true;
  });
})();

(function applyUniversalWebTooltips() {
  var CAT_TIPS = {
    "Todas": "Muestra las 65 capturas oficiales ordenadas secuencialmente desde la pantalla de bienvenida inicial hasta las 10 traducciones en vivo.",
    "Onboarding & Legal": "Filtra el flujo de primer arranque: pantalla de bienvenida multimedia con lluvia Matrix, aceptación de términos EULA y visor legal.",
    "Consola & Diagnóstico": "Filtra la consola central Cypher Matrix HUD, el protocolo Auto-Piloto en 5 fases, hardware WMI, red, batería y limpieza.",
    "Forense & Respaldo": "Filtra las herramientas de continuidad y rescate: puntos VSS sin límite de 24h, backup de Registro y Recuperador Forense MFT/Carving.",
    "Limpieza & Saneamiento": "Filtra el Buscador de Duplicados por huella MD5, el Desinstalador con Destrucción Forzada y el Eliminador de Bloatware UWP.",
    "Control & Procesos": "Filtra el control en tiempo real del sistema: Procesos con escudo anti-BSOD, Servicios Win32, Inicio y Optimizador TRIM/HDD.",
    "Red, Seguridad & Discos": "Filtra gestión de adaptadores y DNS, Traceroute, Topología de Puertos, Escaneo Antimalware, Auditor, SFC/DISM, Drivers y Particiones.",
    "Widgets, Reportes & Config": "Filtra el Programador de Tareas silenciosas, Historial PDF/TXT, 410 FAQ, los 3 Widgets HUD flotantes, Guía 24 Módulos y Ajustes.",
    "6 Skins & 10 Idiomas": "Filtra el cambio en caliente entre los 6 temas visuales HUD (Cypher, Light, Fux, Amber, DeepBlue, Ultra) y los 10 idiomas incluidos RTL."
  };

  var LANG_TIPS = {
    "ES": "Cambiar toda la interfaz web al Español (idioma nativo completo con síntesis vocal Vesna incluida).",
    "CA": "Traducir al instante toda la interfaz web al Catalán (Català).",
    "EN": "Traducir al instante toda la interfaz web al Inglés (English).",
    "PT": "Traducir al instante toda la interfaz web al Portugués (Português).",
    "IT": "Traducir al instante toda la interfaz web al Italiano (Italiano).",
    "FR": "Traducir al instante toda la interfaz web al Francés (Français).",
    "ZH": "Traducir al instante toda la interfaz web al Chino Simplificado (中文).",
    "HI": "Traducir al instante toda la interfaz web al Hindi (हिन्दी) en escritura Devanagari.",
    "AR": "Traducir al instante toda la interfaz web al Árabe (العربية) activando la dirección de lectura derecha a izquierda (RTL).",
    "RU": "Traducir al instante toda la interfaz web al Ruso (Русский) en alfabeto cirílico."
  };

  function setTip(el, tip) {
    if (!el || !tip) return;
    el.setAttribute("title", tip);
    el.setAttribute("aria-label", tip);
  }

  function hydrateAllTooltips() {
    var shots = (window.MC_DATA_UI && window.MC_DATA_UI.screenshots) || [];

    // 1. Galeria Visual y Demostracion Operativa
    var vm = document.getElementById("video-mount");
    if (vm) {
      setTip(vm, "Demostración visual panorámica de Master Commander v1.0.0: consola Cypher Matrix HUD, Auto-Piloto en 5 fases, recuperación forense MFT/Carving y voz neuronal Vesna AI.");
    }

    var st = document.getElementById("mc-visual-studio");
    if (st) {
      st.querySelectorAll(".mc-cat-btn").forEach(function (b) {
        var raw = b.textContent.replace(/\s*\(\d+\)\s*$/, "").trim();
        setTip(b, CAT_TIPS[raw] || ("Filtra la galería para mostrar únicamente las capturas de la sección " + raw + "."));
      });

      var qIn = st.querySelector(".mc-studio-search");
      if (qIn) setTip(qIn, "Escribe el nombre de una herramienta, función técnica o número de captura (#01 a #65) para filtrar al instante.");

      st.querySelectorAll(".hud-ctrl-btn").forEach(function (b) {
        var tx = b.textContent.trim();
        if (tx.indexOf("AUTO-TOUR") !== -1 || tx.indexOf("PAUSAR TOUR") !== -1) {
          setTip(b, "Inicia o pausa la presentación automática guiada que recorre las capturas una por una narrando su audiodescripción con Vesna AI.");
        } else if (tx.indexOf("CUADRÍCULA") !== -1) {
          setTip(b, "Alterna a una cuadrícula panorámica donde explorar todas las capturas ordenadas secuencialmente del #01 al #65.");
        } else if (tx.indexOf("VISOR SLIDER") !== -1) {
          setTip(b, "Vuelve al estudio interactivo con índice lateral, audiodescripción detallada y tira deslizante horizontal.");
        } else if (tx.indexOf("ANTERIOR") !== -1) {
          setTip(b, "Muestra la captura anterior en la secuencia de uso.");
        } else if (tx.indexOf("SIGUIENTE") !== -1) {
          setTip(b, "Avanza a la siguiente captura en la secuencia de uso.");
        } else if (tx.indexOf("VESNA") !== -1) {
          setTip(b, "Escucha la narración audiodescriptiva completa de esta pantalla para imaginar su diseño, colores, textos y controles.");
        } else if (tx.indexOf("AMPLIAR HD") !== -1) {
          setTip(b, "Abre esta captura en resolución original 1366x768 dentro del visor modal junto con su ficha audiodescriptiva.");
        }
      });

      st.querySelectorAll(".mc-deck-item").forEach(function (item) {
        var numEl = item.querySelector(".mc-deck-num");
        var code = numEl ? numEl.textContent.replace("#", "").trim() : "";
        var found = shots.find(function (s) { return s.num === code; });
        if (found) setTip(item, "Cargar captura #" + found.num + " [" + found.category + "]: " + found.desc.slice(0, 180) + "...");
      });

      st.querySelectorAll(".mc-thumb").forEach(function (th, idx) {
        var img = th.querySelector("img");
        var alt = img ? img.alt : "";
        var found = shots.find(function (s) { return s.title === alt; }) || shots[idx];
        if (found) setTip(th, "Miniatura #" + found.num + " (" + found.category + ") — Haz clic para ver esta pantalla y leer o escuchar su audiodescripción.");
      });

      var vb = st.querySelector(".mc-deck-list img");
      if (vb) setTip(vb, "Emblema oficial de Master Commander Software Suite x64 desarrollada por SNK Pro Developments.");

      var scr = st.querySelector(".mc-stage-screen");
      if (scr) setTip(scr, "Vista previa de la captura activa. Haz clic sobre la imagen para abrirla a tamaño completo en el visor HD.");
    }

    document.querySelectorAll("#screenshots-grid .shot-card").forEach(function (card, idx) {
      var h = card.querySelector("h4");
      var t = h ? h.textContent.trim() : "";
      var found = shots.find(function (s) { return s.title === t; }) || shots[idx];
      if (found) setTip(card, "Captura #" + found.num + " [" + found.category + "] — Haz clic para ampliar en alta definición: " + found.desc.slice(0, 175) + "...");
    });

    // 2. Controles globales de idioma, voz, simulador, arsenal, enciclopedia y modales
    document.querySelectorAll("#web-lang-menu button[data-lang]").forEach(function (b) {
      var code = (b.getAttribute("data-lang") || "").toUpperCase();
      if (LANG_TIPS[code]) setTip(b, LANG_TIPS[code]);
    });

    var rSlider = document.getElementById("web-voice-rate");
    if (rSlider) setTip(rSlider, "Ajusta la velocidad de lectura del asistente vocal Vesna entre 0.50x (lento) y 2.00x (rápido).");
    var vSlider = document.getElementById("web-voice-vol");
    if (vSlider) setTip(vSlider, "Ajusta el nivel de volumen de salida de la narración vocal de Vesna entre 0 % y 100 %.");
    var tVoice = document.getElementById("web-voice-test");
    if (tVoice) setTip(tVoice, "Reproduce una frase de prueba con Vesna en el idioma seleccionado para verificar velocidad y volumen.");
    var hVoiceCta = document.getElementById("hero-voice-cta");
    if (hVoiceCta) setTip(hVoiceCta, "Activa o desactiva la narración vocal accesible para escuchar cada sección y botón al navegar por la web.");

    document.querySelectorAll(".wpf-win-controls button").forEach(function (b) {
      var tx = b.textContent.trim();
      if (tx === "_") setTip(b, "Minimizar o restaurar el cuerpo de la ventana del Simulador Interactivo.");
      else if (tx === "□" || tx === "❐") setTip(b, "Maximizar o restaurar el Simulador Interactivo a pantalla completa dentro del navegador.");
      else if (tx === "X") setTip(b, "Simula el cierre o minimizado a la bandeja del sistema de Master Commander.");
    });

    var lbClose = document.getElementById("lightbox-close");
    if (lbClose) setTip(lbClose, "Cierra la vista ampliada en alta definición y vuelve a la página principal (también puedes pulsar la tecla Escape).");

    document.querySelectorAll("#features-grid .hud-card").forEach(function (card) {
      var h3 = card.querySelector("h3");
      var p = card.querySelector("p");
      if (h3) setTip(card, h3.textContent.trim() + ": " + (p ? p.textContent.trim() : "Bloque de herramientas nativas de Master Commander."));
    });

    var ab = document.getElementById("arsenal-visual-banner");
    if (ab) setTip(ab, "Esquema visual del ecosistema nativo x64 de Master Commander: 33 herramientas en 7 secciones, telemetría HUD y voz offline Vesna.");

    document.querySelectorAll("#project-file-tree .tree-item").forEach(function (btn) {
      var fp = btn.getAttribute("data-file-path") || btn.textContent.trim();
      setTip(btn, "Inspeccionar anatomía forense, líneas de código y arquitectura técnica del archivo " + fp + ".");
    });

    document.querySelectorAll("#apoyo .hud-card").forEach(function (card) {
      var h3 = card.querySelector("h3");
      if (h3) setTip(card, h3.textContent.trim() + " — Iniciativa 100 % gratuita, sin anuncios y sin telemetría de SNK Pro Developments.");
    });
  }

  window.addEventListener("load", function () {
    setTimeout(hydrateAllTooltips, 320);
    setTimeout(hydrateAllTooltips, 1200);
    var obsTimer = null;
    new MutationObserver(function () {
      clearTimeout(obsTimer);
      obsTimer = setTimeout(hydrateAllTooltips, 120);
    }).observe(document.body, { childList: true, subtree: true });
  });
})();