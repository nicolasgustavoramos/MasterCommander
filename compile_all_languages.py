import glob, json, os, time
import argostranslate.translate, ctranslate2, sentencepiece as spm

ROOT = r"D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander"
LANG_DIR = os.path.join(ROOT, "languages")
ES = json.load(open(os.path.join(LANG_DIR, "es.cache.json"), "r", encoding="utf-8-sig"))
LANGS = {"EN": "en", "CA": "ca", "PT": "pt", "IT": "it", "FR": "fr", "ZH": "zh", "HI": "hi", "AR": "ar", "RU": "ru"}
THREADS = max(2, os.cpu_count() or 4)
installed = {l.code: l for l in argostranslate.translate.get_installed_languages()}

def build_fast_engine(src_c, dst_c):
    s_obj = installed.get(src_c)
    d_key = next((c for c in installed if c == dst_c or c.startswith(dst_c + "_")), dst_c)
    d_obj = installed.get(d_key)
    if not s_obj or not d_obj:
        return None
    tr = s_obj.get_translation(d_obj)
    tr = getattr(tr, "underlying", tr)
    pkg = getattr(tr, "pkg", None)
    if not pkg:
        return None
    model_dir = os.path.join(str(pkg.package_path), "model")
    ct = ctranslate2.Translator(model_dir, device="cpu", intra_threads=THREADS)
    if hasattr(pkg, "tokenizer") and pkg.tokenizer:
        return ("tok", ct, pkg.tokenizer)
    sp_files = glob.glob(os.path.join(str(pkg.package_path), "*.model"))
    if sp_files:
        sp = spm.SentencePieceProcessor(model_file=sp_files[0])
        return ("sp", ct, sp)
    return None

def run_batch(texts, eng):
    if not texts or not eng:
        return texts
    kind, model, tok = eng
    if kind == "tok":
        toks = [tok.encode(t).split() if isinstance(tok.encode(t), str) else list(tok.encode(t)) for t in texts]
        res = model.translate_batch(toks, beam_size=1, max_decoding_length=512)
        return [tok.decode(r.hypotheses[0]).strip() if r.hypotheses else t for t, r in zip(texts, res)]
    toks = [tok.encode(t, out_type=str) for t in texts]
    res = model.translate_batch(toks, beam_size=1, max_decoding_length=512)
    return [tok.decode(r.hypotheses[0]).strip() if r.hypotheses else t for t, r in zip(texts, res)]

all_es = list(dict.fromkeys(ES.values()))
caches = {}
for c in LANGS:
    cf = os.path.join(LANG_DIR, f"{c.lower()}.cache.json")
    sub = {}
    if os.path.exists(cf):
        raw_c = json.load(open(cf, "r", encoding="utf-8-sig"))
        sub = {k: v for k, v in raw_c.items() if v and v.lower() != k.lower()}
    caches[c] = sub

total_steps = max(1, sum(sum(1 for v in all_es if v not in caches[c]) for c in LANGS))
done_steps = 0
t0 = time.time()

def show_prog(pkg_num, code):
    pct = min(100.0, (done_steps / total_steps) * 100.0)
    el = max(0.1, time.time() - t0)
    rate = done_steps / el
    rem = int((total_steps - done_steps) / max(1.0, rate))
    print(f"\r[CT2 PURO {THREADS}x] {pct:5.1f}% ({done_steps}/{total_steps}) | Paquetes: {pkg_num}/10 ({code}) | {rate:6.1f} ent/s | ETA: {rem//60:02d}:{rem%60:02d}   ", end="", flush=True)

en_sub = caches["EN"]
miss_en = [v for v in all_es if v not in en_sub]
if miss_en:
    eng_es_en = build_fast_engine("es", "en")
    for i in range(0, len(miss_en), 256):
        chunk = miss_en[i:i+256]
        for s, tr in zip(chunk, run_batch(chunk, eng_es_en)):
            if tr and tr.lower() != s.lower():
                en_sub[s] = tr
        done_steps += len(chunk)
        show_prog(1, "EN")
    json.dump(en_sub, open(os.path.join(LANG_DIR, "en.cache.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    open(os.path.join(LANG_DIR, "en.js"), "w", encoding="utf-8").write("window.MC_LANG_PAYLOAD = { code: 'EN', entries: " + json.dumps({k: en_sub.get(v, v) for k, v in ES.items()}, ensure_ascii=False, separators=(",", ":")) + " };")
print(f"[EN] Paquete 2/10 verificado -> languages\\en.js ({len(en_sub)}/{len(all_es)})")

pkg_idx = 3
for code, tl in LANGS.items():
    if code == "EN":
        continue
    sub = caches[code]
    miss = [v for v in all_es if v not in sub]
    eng_dir = build_fast_engine("es", tl)
    eng_en = None if eng_dir else build_fast_engine("en", tl)
    for i in range(0, len(miss), 256):
        chunk_es = miss[i:i+256]
        if eng_dir:
            trs = run_batch(chunk_es, eng_dir)
        elif eng_en:
            trs = run_batch([en_sub.get(v, v) for v in chunk_es], eng_en)
        else:
            trs = chunk_es
        for s, tr in zip(chunk_es, trs):
            if tr and tr.lower() != s.lower():
                sub[s] = tr
        done_steps += len(chunk_es)
        show_prog(pkg_idx, code)
    json.dump(sub, open(os.path.join(LANG_DIR, f"{code.lower()}.cache.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    open(os.path.join(LANG_DIR, f"{code.lower()}.js"), "w", encoding="utf-8").write(f"window.MC_LANG_PAYLOAD = {{ code: '{code}', entries: " + json.dumps({k: sub.get(v, v) for k, v in ES.items()}, ensure_ascii=False, separators=(",", ":")) + " };")
    print(f"\n[{code}] Paquete {pkg_idx}/10 listo -> languages\\{code.lower()}.js ({len(sub)}/{len(all_es)})")
    pkg_idx += 1

print(f"\n10 PAQUETES NEURONALES COMPLETOS EN {time.time()-t0:.1f}s!")
