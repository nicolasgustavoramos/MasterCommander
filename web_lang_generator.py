import glob, json, os, re, sys

ROOT = r"D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander"
LANG_DIR = os.path.join(ROOT, "languages")
os.makedirs(LANG_DIR, exist_ok=True)

EXCLUIDAS = {
    "ES","CA","EN","PT","IT","FR","ZH","HI","AR","RU",
    "NO_TRANSLATE","OMITIR","ACEPTADO","true","false","null","void","undefined",
    "Consolas","Segoe UI","Arial","Hidden","Visible","Collapsed","Auto","Bold","Normal",
    "Center","Left","Right","Top","Bottom","Stretch","Horizontal","Vertical","Hand","Arrow",
    "GET","POST","UTF-8","NTFS","FAT32","exFAT","ReFS","GPT","MBR","RAW","CPU","RAM","GPU",
    "NET","TEMP","BAT","FPS","UAC","MFT","PDF","USB","DNS","TCP","UDP","HTML","CSS","JSON",
    "XAML","WPF","WIN32","WMI","CIM","SHA256","MD5","VSS","CMD","BIOS","UEFI","TPM","SSD",
    "HDD","NVME","ECG","HUD","RTL","LTR","LIVE","OFF","ON","OK","VS","ID","URL","API","UI","UX","AI"
}

def extraer_banco_maestro():
    files = [os.path.join(ROOT, f) for f in ["index.html", "ui_builder.js", "app.js", "data_tesis_ui.js", "data_codigo_auditoria.js", "version.json"] if os.path.exists(os.path.join(ROOT, f))]
    files += glob.glob(os.path.join(ROOT, "assets", "img", "*.svg"))
    seen = {}

    def agregar(s):
        if not s:
            return
        t = re.sub(r"\s+", " ", s.replace("&gt;", ">").replace("&lt;", "<").replace("&amp;", "&").replace("&nbsp;", " ").replace("\\n", " ").replace("\\r", " ").replace("\\t", " ")).strip()
        if len(t) < 2 or len(t) > 4500:
            return
        if t in EXCLUIDAS or t.upper() in EXCLUIDAS:
            return
        if t.lower().startswith("http") or (t.startswith("#") and len(t) <= 9):
            return
        if any(t.lower().endswith(ext) for ext in (".cfg",".json",".txt",".pdf",".exe",".dll",".mp4",".mp3",".png",".jpg",".svg",".js",".css",".html",".ps1",".cs",".xaml")):
            return
        if re.match(r"^[0-9\.\,\-\+\:\/\\\%\s\(\)\[\]_\|]+$", t):
            return
        if " " not in t and re.match(r"^[a-z]+[A-Z][a-zA-Z0-9]*$", t):
            return
        if " " not in t and re.match(r"^[A-Z][a-z]+[A-Z][a-zA-Z0-9]*$", t):
            return
        if not re.search(r"[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]", t):
            return
        if re.search(r"['\"`]\s*\+|\+\s*['\"`]|=>|function\s*\(|return\s+|const\s+|let\s+|var\s+|document\.|window\.|WEB_STATE|MC_|querySelector|getElementById|addEventListener|classList|innerHTML|textContent|setAttribute|SpeechSynthesis|box\(|node\(|ln\(|arrow\(|drawCards|renderDocSection|flowchart|sequenceDiagram|Actor User", t):
            return
        if re.match(r"^([.#][a-zA-Z0-9_-]+(\s*[>,+~]\s*[.#a-zA-Z0-9_-]+)*|[a-z_-]+:[a-z0-9#(). -]+;?|[a-z0-9_-]+-[a-z0-9_-]+)$", t):
            return
        if re.search(r"[\{\};=]", t) and not re.search(r"[áéíóúÁÉÍÓÚñÑ¿¡]|Master Commander|SNK", t):
            return
        seen[t] = t
        if t.endswith(":"): seen[t[:-1].strip()] = t[:-1].strip()
        for part_sl in re.split(r"\s+/\s+|\s+—\s+", t):
            ps = part_sl.strip()
            if len(ps) >= 3 and re.search(r"[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]", ps): seen[ps] = ps

    def procesar_bloque(blk):
        if re.search(r"['\"`]\s*\+|\+\s*['\"`]", blk):
            return
        limpio = re.sub(r"<[^>]+>", " ", blk)
        agregar(limpio)
        for m in re.finditer(r">([^<>]{2,4000})<", blk):
            agregar(m.group(1))
        for linea in re.split(r"\\n|\r?\n", limpio):
            linea = linea.strip()
            agregar(linea)
            for seg in re.split(r"(?<=[.!?;:])\s+|\s+[•|—]\s+", linea):
                seg = seg.strip()
                agregar(seg)
                if len(seg) > 75:
                    for sub in re.split(r",\s+", seg):
                        agregar(sub)

    for fp in files:
        content = open(fp, "r", encoding="utf-8-sig", errors="ignore").read()
        for pat in [r">([^<>]{2,15000})<", r'(?:content|title|alt|aria-label|data-tooltip|placeholder)\s*=\s*"([^"]{2,4000})"', r'"((?:[^"\\]|\\.)*)"', r"'((?:[^'\\]|\\.)*)'", r"`((?:[^`\\]|\\.)*)`"]:
            for m in re.finditer(pat, content):
                procesar_bloque(m.group(1))

    ordered = dict(sorted(seen.items(), key=lambda kv: len(kv[0])))
    with open(os.path.join(LANG_DIR, "es.json"), "w", encoding="utf-8") as f:
        json.dump(ordered, f, ensure_ascii=False, indent=2)
    with open(os.path.join(LANG_DIR, "es.js"), "w", encoding="utf-8") as f:
        f.write("window.MC_ACTIVE_PACK = { code: 'ES', entries: " + json.dumps(ordered, ensure_ascii=False, separators=(",", ":")) + " };")
    print(f"[ES] Banco Maestro Unico extraido: {len(ordered)} cadenas limpias en languages\\es.json y languages\\es.js")

if __name__ == "__main__":
    extraer_banco_maestro()




