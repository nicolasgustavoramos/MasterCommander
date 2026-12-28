(function initFaqInteractiveStudio() {
  var CSS = [
    ".mc-faq-studio{display:flex;flex-direction:column;gap:14px;margin-top:8px;}",
    ".mc-faq-bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:rgba(6,13,8,0.94);border:1px solid var(--btn-border);padding:12px 14px;border-radius:6px;}",
    ".mc-faq-cats{display:flex;flex-wrap:wrap;gap:6px;}",
    ".mc-faq-cat{padding:5px 10px;background:var(--btn-bg);border:1px solid var(--btn-border);color:var(--text-primary);font-family:var(--font-mono);font-size:0.72rem;font-weight:700;cursor:pointer;border-radius:3px;}",
    ".mc-faq-cat:hover,.mc-faq-cat.active{background:var(--accent);color:#050505;border-color:var(--accent);}",
    ".mc-faq-ctrls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%;justify-content:space-between;padding-top:8px;border-top:1px solid rgba(0,255,65,0.18);}",
    ".mc-faq-search{background:#040806;border:1px solid var(--accent);color:var(--text-primary);padding:7px 11px;font-family:var(--font-mono);font-size:0.80rem;border-radius:3px;min-width:260px;flex:1 1 280px;}",
    ".mc-faq-deck{display:grid;grid-template-columns:360px 1fr;gap:14px;align-items:stretch;}",
    ".mc-faq-index{background:rgba(6,13,8,0.94);border:1px solid var(--btn-border);border-radius:6px;display:flex;flex-direction:column;overflow:hidden;}",
    ".mc-faq-index-hdr{padding:10px 12px;background:rgba(0,255,65,0.12);border-bottom:1px solid var(--btn-border);color:var(--accent);font-size:0.78rem;font-weight:800;display:flex;justify-content:space-between;}",
    ".mc-faq-items{overflow-y:auto;padding:6px;display:flex;flex-direction:column;gap:4px;max-height:430px;}",
    ".mc-faq-item{display:flex;align-items:flex-start;gap:8px;padding:7px 9px;background:transparent;border:1px solid transparent;color:var(--text-primary);font-family:var(--font-mono);font-size:0.74rem;text-align:left;cursor:pointer;border-radius:3px;line-height:1.4;}",
    ".mc-faq-item:hover,.mc-faq-item.active{background:var(--btn-hover);border-color:var(--accent);color:var(--accent);}",
    ".mc-faq-num{color:var(--accent);font-weight:800;flex-shrink:0;}",
    ".mc-faq-stage{background:rgba(6,13,8,0.95);border:1.5px solid var(--accent);border-radius:6px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;}",
    ".mc-faq-card-main{background:rgba(4,9,6,0.92);border:1px solid var(--btn-border);border-radius:5px;padding:20px;display:flex;flex-direction:column;gap:14px;flex:1 1 auto;}",
    ".mc-faq-q{color:var(--accent);font-size:1.12rem;margin:0;line-height:1.45;}",
    ".mc-faq-a{color:#E4FFEB;font-size:0.92rem;margin:0;line-height:1.75;white-space:pre-line;}",
    ".mc-faq-nav{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;}",
    ".mc-faq-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:14px;max-height:620px;overflow-y:auto;padding-right:4px;}",
    "@media(max-width:960px){.mc-faq-deck{grid-template-columns:1fr;}}"
  ].join("\n");

  function el(tag, cls, txt) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (txt != null) d.textContent = txt;
    return d;
  }

  function setTip(node, tip) {
    if (!node || !tip) return;
    node.setAttribute("title", tip);
    node.setAttribute("aria-label", tip);
  }

  function revealPage() {
    document.body.style.opacity = "1";
    var st = document.getElementById("mc-anti-fouc");
    if (st) st.remove();
  }

  function speakFaq(item) {
    if (!("speechSynthesis" in window) || !item) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance("Pregunta " + parseInt(item.num, 10) + ": " + item.q + " Respuesta: " + item.a);
    u.lang = "es-ES";
    u.rate = (typeof WEB_STATE !== "undefined" && WEB_STATE.voiceRate) ? WEB_STATE.voiceRate : 1.0;
    window.speechSynthesis.speak(u);
  }

  function buildStudio(hostContainer, faqs) {
    var studio = el("div", "mc-faq-studio");
    hostContainer.appendChild(studio);

    var state = { sec: "Todas", query: "", activeIdx: 0, view: "deck" };
    var secs = ["Todas"];
    faqs.forEach(function (f) { if (secs.indexOf(f.section) === -1) secs.push(f.section); });

    function filtered() {
      var q = state.query.trim().toLowerCase();
      return faqs.filter(function (f) {
        var sOk = state.sec === "Todas" || f.section === state.sec;
        var qOk = !q || f.q.toLowerCase().indexOf(q) !== -1 || f.a.toLowerCase().indexOf(q) !== -1 || f.num.indexOf(q) !== -1;
        return sOk && qOk;
      });
    }

    function render() {
      var list = filtered();
      if (state.activeIdx >= list.length) state.activeIdx = 0;
      var cur = list[state.activeIdx] || faqs[0];
      studio.innerHTML = "";

      var bar = el("div", "mc-faq-bar");
      var catBox = el("div", "mc-faq-cats");
      secs.forEach(function (secName) {
        var cnt = secName === "Todas" ? faqs.length : faqs.filter(function (x) { return x.section === secName; }).length;
        var b = el("button", "mc-faq-cat" + (state.sec === secName ? " active" : ""), secName + " (" + cnt + ")");
        b.type = "button";
        setTip(b, secName === "Todas"
          ? "Muestra las 410 preguntas y respuestas oficiales ordenadas secuencialmente del #001 al #410."
          : ("Filtra la enciclopedia para mostrar únicamente las " + cnt + " preguntas pertenecientes a " + secName + "."));
        b.onclick = function () { state.sec = secName; state.activeIdx = 0; render(); };
        catBox.appendChild(b);
      });
      bar.appendChild(catBox);

      var ctrls = el("div", "mc-faq-ctrls");
      var qIn = el("input", "mc-faq-search");
      qIn.type = "search";
      qIn.placeholder = "Buscar entre las 410 preguntas y respuestas por palabra clave, herramienta o número (#001-#410)...";
      qIn.value = state.query;
      setTip(qIn, "Escribe cualquier término técnico (Vesna, MFT, TRIM, BSOD, Base64, RTL, QuestPDF) o número para filtrar al instante.");
      qIn.oninput = function () {
        state.query = qIn.value;
        state.activeIdx = 0;
        render();
        var f = studio.querySelector(".mc-faq-search");
        if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
      };
      ctrls.appendChild(qIn);

      var rBtns = el("div");
      rBtns.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:center;";
      var countBadge = el("span", "", list.length + " de " + faqs.length + " preguntas");
      countBadge.style.cssText = "color:var(--accent);font-size:0.78rem;font-weight:800;";
      rBtns.appendChild(countBadge);

      var viewB = el("button", "hud-ctrl-btn", state.view === "deck" ? "⊞ VISTA TARJETAS" : "🎞️ MODO VISOR");
      viewB.type = "button";
      setTip(viewB, state.view === "deck"
        ? "Cambia el visor individual por una cuadrícula donde explorar todas las preguntas filtradas en tarjetas."
        : "Vuelve al estudio interactivo con índice lateral numerado y lectura detallada.");
      viewB.onclick = function () { state.view = state.view === "deck" ? "grid" : "deck"; render(); };
      rBtns.appendChild(viewB);

      ctrls.appendChild(rBtns);
      bar.appendChild(ctrls);
      studio.appendChild(bar);

      if (!list.length) {
        var empty = el("div", "doc-card");
        empty.appendChild(el("h3", "", "Sin coincidencias para '" + state.query + "'"));
        empty.appendChild(el("p", "", "Prueba con otra palabra clave o pulsa 'Todas (410)' para volver al índice completo."));
        studio.appendChild(empty);
        return;
      }

      if (state.view === "deck") {
        var deck = el("div", "mc-faq-deck");

        var idxBox = el("aside", "mc-faq-index");
        var idxHdr = el("div", "mc-faq-index-hdr");
        idxHdr.appendChild(el("span", "", "ÍNDICE DE PREGUNTAS"));
        idxHdr.appendChild(el("span", "", list.length + " / " + faqs.length));
        idxBox.appendChild(idxHdr);

        var itemsList = el("div", "mc-faq-items");
        list.forEach(function (it, i) {
          var row = el("button", "mc-faq-item" + (i === state.activeIdx ? " active" : ""));
          row.type = "button";
          row.appendChild(el("span", "mc-faq-num", "#" + it.num));
          row.appendChild(el("span", "", it.q));
          setTip(row, "Leer pregunta #" + it.num + " [" + it.section + "]: " + it.q);
          row.onclick = function () { state.activeIdx = i; render(); };
          itemsList.appendChild(row);
        });
        idxBox.appendChild(itemsList);
        deck.appendChild(idxBox);

var stage = el("div", "mc-faq-stage");
var nav = el("div", "mc-faq-nav");
var navL = el("div");
navL.style.cssText = "display:flex;gap:8px;";
var prevB = el("button", "hud-ctrl-btn", "◀ ANTERIOR");
prevB.type = "button";
setTip(prevB, "Retrocede a la pregunta anterior en la lista filtrada.");
prevB.onclick = function () { state.activeIdx = (state.activeIdx - 1 + list.length) % list.length; render(); };
var nextB = el("button", "hud-ctrl-btn", "SIGUIENTE ▶");
nextB.type = "button";
setTip(nextB, "Avanza a la siguiente pregunta en la lista filtrada.");
nextB.onclick = function () { state.activeIdx = (state.activeIdx + 1) % list.length; render(); };
navL.appendChild(prevB);
navL.appendChild(nextB);
var mid = el("span", "", "PREGUNTA #" + cur.num + " DE " + faqs.length);
mid.style.cssText = "color:var(--accent);font-size:0.80rem;font-weight:800;";
var navR = el("div");
navR.style.cssText = "display:flex;gap:8px;";
var readB = el("button", "hud-ctrl-btn", "🔊 ESCUCHAR CON VESNA");
readB.type = "button";
setTip(readB, "Inicia la lectura en voz alta de la pregunta #" + cur.num + " y su respuesta completa mediante el asistente vocal Vesna.");
readB.onclick = function () { speakFaq(cur); };
var copyB = el("button", "hud-ctrl-btn", "📋 COPIAR FAQ");
copyB.type = "button";
setTip(copyB, "Copia al portapapeles el número, la pregunta y la respuesta completa de esta ficha.");
copyB.onclick = function () {
if (navigator.clipboard) {
navigator.clipboard.writeText("#" + cur.num + " " + cur.q + "\n" + cur.a);
copyB.textContent = "✔ COPIADA";
setTimeout(function () { copyB.textContent = "📋 COPIAR FAQ"; }, 1400);
}
};
navR.appendChild(readB);
navR.appendChild(copyB);
nav.appendChild(navL);
nav.appendChild(mid);
nav.appendChild(navR);
stage.appendChild(nav);
var cardMain = el("div", "mc-faq-card-main");
cardMain.appendChild(el("span", "hud-card-tag", "PREGUNTA #" + cur.num + " // " + cur.section.toUpperCase()));
cardMain.appendChild(el("h3", "mc-faq-q", cur.q));
cardMain.appendChild(el("p", "mc-faq-a", cur.a));
stage.appendChild(cardMain);
var foot = el("div");
foot.style.cssText = "display:flex;justify-content:space-between;align-items:center;font-size:0.74rem;color:var(--text-secondary);";
foot.appendChild(el("span", "", "// ENCICLOPEDIA OFICIAL DE AYUDA • MASTER COMMANDER v1.0.0"));
var snk = el("strong", "", "SNK PRO DEVELOPMENTS");
snk.style.color = "var(--accent)";
foot.appendChild(snk);
stage.appendChild(foot);
deck.appendChild(stage);
studio.appendChild(deck);
var actRow = itemsList.querySelector(".mc-faq-item.active");
if (actRow) itemsList.scrollTop = Math.max(0, actRow.offsetTop - itemsList.clientHeight / 2);
} else {
var grid = el("div", "mc-faq-grid");
list.forEach(function (it, idx) {
var card = el("article", "doc-card");
card.style.cursor = "pointer";
setTip(card, "Haz clic para abrir la pregunta #" + it.num + " en el visor detallado o escucharla con Vesna.");
card.appendChild(el("span", "hud-card-tag", "#" + it.num + " • " + it.section));
card.appendChild(el("h3", "", it.q));
var p = el("p", "", it.a);
p.style.cssText = "font-size:0.84rem;color:#E4FFEB;line-height:1.6;";
card.appendChild(p);
var btnRow = el("div");
btnRow.style.cssText = "margin-top:10px;display:flex;gap:8px;";
var sp = el("button", "hud-ctrl-btn", "🔊 Escuchar");
sp.type = "button";
setTip(sp, "Escuchar la pregunta #" + it.num + " y su respuesta con Vesna AI.");
sp.onclick = function (e) { e.stopPropagation(); speakFaq(it); };
btnRow.appendChild(sp);
card.appendChild(btnRow);
card.onclick = function () { state.activeIdx = idx; state.view = "deck"; render(); };
grid.appendChild(card);
});
studio.appendChild(grid);
}
}
render();
}
function tryMount() {
var faqs = window.MC_DATA_FAQ || [];
if (!faqs.length) return false;
if (document.getElementById("mc-faq-mounted")) return true;
var tabsBar = document.querySelector(".enc-tabs");
var manualPanel = document.getElementById("tab-manual");
if (!tabsBar || !manualPanel) return false;
if (!document.getElementById("mc-faq-studio-css")) {
var st = document.createElement("style");
st.id = "mc-faq-studio-css";
st.textContent = CSS;
document.head.appendChild(st);
}
var oldSampleBox = document.getElementById("manual-faq-box");
if (oldSampleBox) oldSampleBox.remove();
var marker = el("span");
marker.id = "mc-faq-mounted";
marker.style.display = "none";
document.body.appendChild(marker);
var faqTab = el("button", "enc-tab", "❓ 410 Preguntas Frecuentes");
faqTab.type = "button";
faqTab.setAttribute("data-tab", "tab-faq");
setTip(faqTab, "Abre el Estudio Interactivo con las 410 preguntas y respuestas oficiales de Master Commander organizadas en 14 secciones temáticas.");
tabsBar.appendChild(faqTab);
var panel = el("div", "enc-panel");
panel.id = "tab-faq";
manualPanel.parentElement.insertBefore(panel, manualPanel.nextSibling);
buildStudio(panel, faqs);
return true;
}
document.addEventListener("DOMContentLoaded", function () {
requestAnimationFrame(function () { requestAnimationFrame(function () { tryMount(); revealPage(); }); });
});
setTimeout(revealPage, 650);
var timer = setInterval(function () {
if (tryMount()) clearInterval(timer);
}, 120);
})();