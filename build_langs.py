import json, os, time
import argostranslate.translate

ROOT = r"D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander"
LANG_DIR = os.path.join(ROOT, "languages")
with open(os.path.join(LANG_DIR, "es.cache.json"), "r", encoding="utf-8-sig") as f:
    ES = json.load(f)

LANGS = {"EN": "en", "CA": "ca", "PT": "pt", "IT": "it", "FR": "fr", "ZH": "zh", "HI": "hi", "AR": "ar", "RU": "ru"}
installed_langs = {l.code: l for l in argostranslate.translate.get_installed_languages()}

def get_fast_translator(src_c, dst_c):
    s_obj = installed_langs.get(src_c)
    d_key = next((c for c in installed_langs if c == dst_c or c.startswith(dst_c + "_")), dst_c)
    d_obj = installed_langs.get(d_key)
    if not s_obj or not d_obj:
        return None
    tr = s_obj.get_translation(d_obj)
    return getattr(tr, "underlying", tr)

def load_cache(code):
    cf = os.path.join(LANG_DIR, f"{code.lower()}.cache.json")
    if os.path.exists(cf):
        with open(cf, "r", encoding="utf-8-sig") as f:
            raw = json.load(f)
            return {k: v for k, v in raw.items() if v and v.lower() != k.lower()}
    return {}

def save_cache(code, sub):
    cf = os.path.join(LANG_DIR, f"{code.lower()}.cache.json")
    with open(cf, "w", encoding="utf-8") as f:
        json.dump(sub, f, ensure_ascii=False, separators=(",", ":"))

def write_js(code, sub):
    out_dict = {k: sub.get(v, v) for k, v in ES.items()}
    js_path = os.path.join(LANG_DIR, f"{code.lower()}.js")
    with open(js_path, "w", encoding="utf-8") as f:
        f.write(f"window.MC_LANG_PAYLOAD = {{ code: '{code}', entries: " + json.dumps(out_dict, ensure_ascii=False, separators=(",", ":")) + " };")

caches = {c: load_cache(c) for c in LANGS}
all_es = list(dict.fromkeys(ES.values()))
grand_total = max(1, sum(sum(1 for v in all_es if v not in caches[c]) for c in LANGS))
done_now = 0
pkgs_done = 1
t0 = time.time()

def run_pass(items, tr_obj, sub_map, code, map_from_es=None):
    global done_now
    pos = 0
    step = 0
    while pos < len(items):
        batch = []
        chars = 0
        while pos < len(items) and len(batch) < 12 and chars + len(items[pos]) < 420:
            batch.append(items[pos])
            chars += len(items[pos]) + 2
            pos += 1
        if not batch:
            batch.append(items[pos])
            pos += 1
        try:
            joined = "\n".join(batch)
            res = tr_obj.translate(joined)
            lines = [x.strip() for x in res.splitlines()]
            if len(lines) == len(batch):
                for idx_b, (s, tr) in enumerate(zip(batch, lines)):
                    orig = map_from_es[pos - len(batch) + idx_b] if map_from_es else s
                    if tr and tr.lower() != orig.lower():
                        sub_map[orig] = tr
            else:
                for idx_b, s in enumerate(batch):
                    orig = map_from_es[pos - len(batch) + idx_b] if map_from_es else s
                    tr = tr_obj.translate(s).strip()
                    if tr and tr.lower() != orig.lower():
                        sub_map[orig] = tr
        except Exception:
            pass
        done_now += len(batch)
        step += 1
        if step % 8 == 0:
            save_cache(code, sub_map)
        pct = min(100.0, (done_now / grand_total) * 100.0)
        el = max(0.1, time.time() - t0)
        rate = done_now / el
        rem = int((grand_total - done_now) / max(0.5, rate))
        print(f"\r[ARGOS FAST] {pct:5.1f}% ({done_now}/{grand_total}) | Paquetes: {pkgs_done}/10 ({code}) | {rate:5.1f} ent/s | ETA: {rem//60:02d}:{rem%60:02d}   ", end="", flush=True)

tr_es_en = get_fast_translator("es", "en")
en_sub = caches["EN"]
missing_en = [v for v in all_es if v not in en_sub]
run_pass(missing_en, tr_es_en, en_sub, "EN")
save_cache("EN", en_sub)
write_js("EN", en_sub)
pkgs_done += 1
print(f"\n[EN] COMPLETADO -> languages\\en.js ({len(en_sub)}/{len(all_es)})")

for code, tl in LANGS.items():
    if code == "EN":
        continue
    sub = caches[code]
    missing_es = [v for v in all_es if v not in sub]
    tr_direct = get_fast_translator("es", tl)
    if tr_direct:
        run_pass(missing_es, tr_direct, sub, code)
    else:
        tr_en_tl = get_fast_translator("en", tl)
        if tr_en_tl:
            en_inputs = [en_sub.get(v, v) for v in missing_es]
            run_pass(en_inputs, tr_en_tl, sub, code, map_from_es=missing_es)
    save_cache(code, sub)
    write_js(code, sub)
    pkgs_done += 1
    print(f"\n[{code}] COMPLETADO -> languages\\{code.lower()}.js ({len(sub)}/{len(all_es)})")

print(f"\nTODOS LOS 10 PAQUETES (ES..RU) COMPILADOS EN {time.time()-t0:.1f}s!")
