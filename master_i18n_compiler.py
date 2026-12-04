import glob, json, os, subprocess, sys, time
import argostranslate.package, argostranslate.translate, ctranslate2, sentencepiece as spm

ROOT = r"D:\0000 SNK Projects\Mantenimiento General\WMC\Web_MasterCommander"
LANG_DIR = os.path.join(ROOT, "languages")
ES = json.load(open(os.path.join(LANG_DIR, "es.cache.json"), "r", encoding="utf-8-sig"))
LANGS = {"EN": "en", "PT": "pt", "IT": "it", "FR": "fr", "ZH": "zh", "HI": "hi", "AR": "ar", "RU": "ru", "CA": "ca"}
THREADS = max(2, os.cpu_count() or 4)
all_es = list(dict.fromkeys(ES.values()))

def run_worker(code):
    tl = LANGS[code]
    ready_pkgs = {}
    for lang_obj in argostranslate.translate.get_installed_languages():
        for tr_obj in lang_obj.translations_from:
            base_tr = getattr(tr_obj, "underlying", tr_obj)
            pkg = getattr(base_tr, "pkg", None)
            if pkg:
                ready_pkgs[(pkg.from_code, pkg.to_code)] = pkg

    def build_engine(src_c, dst_c):
        pair = next((k for k in ready_pkgs if k[0] == src_c and (k[1] == dst_c or k[1].startswith(dst_c + "_"))), None)
        if not pair:
            return None
        pkg = ready_pkgs[pair]
        p_dir = str(pkg.package_path)
        ct = ctranslate2.Translator(os.path.join(p_dir, "model"), device="cpu", intra_threads=THREADS)
        if hasattr(pkg, "tokenizer") and pkg.tokenizer:
            return ("tok", ct, pkg.tokenizer)
        sp_files = glob.glob(os.path.join(p_dir, "*.model"))
        if sp_files:
            return ("sp", ct, spm.SentencePieceProcessor(model_file=sp_files[0]))
        return None

    def translate_chunk(texts, eng):
        if not texts or not eng:
            return texts
        kind, model, tok = eng
        if kind == "tok":
            toks = [tok.encode(t).split() if isinstance(tok.encode(t), str) else list(tok.encode(t)) for t in texts]
            res = model.translate_batch(toks, beam_size=1, max_decoding_length=512)
            return [tok.decode(r.hypotheses[0]).replace("@@ ", "").replace("@@", "").strip() if r.hypotheses else t for t, r in zip(texts, res)]
        toks = [tok.encode(t, out_type=str) for t in texts]
        res = model.translate_batch(toks, beam_size=1, max_decoding_length=512)
        return [tok.decode(r.hypotheses[0]).strip() if r.hypotheses else t for t, r in zip(texts, res)]

    sub = {}
    en_sub = {}
    en_cf = os.path.join(LANG_DIR, "en.cache.json")
    if code != "EN" and os.path.exists(en_cf):
        en_sub = json.load(open(en_cf, "r", encoding="utf-8-sig"))

    eng_dir = build_engine("es", tl)
    eng_en = None if eng_dir else build_engine("en", tl)
    t_w = time.time()
    for i in range(0, len(all_es), 128):
        chunk_es = all_es[i:i+128]
        if eng_dir:
            trs = translate_chunk(chunk_es, eng_dir)
        elif eng_en:
            trs = translate_chunk([en_sub.get(v, v) for v in chunk_es], eng_en)
        else:
            trs = chunk_es
        for s, tr in zip(chunk_es, trs):
            if tr and tr.lower() != s.lower():
                sub[s] = tr
        done_i = min(len(all_es), i + len(chunk_es))
        pct = (done_i / len(all_es)) * 100.0
        rate = done_i / max(0.1, time.time() - t_w)
        print(f"\r   [{code}] {pct:5.1f}% ({done_i}/{len(all_es)}) | {rate:5.1f} ent/s   ", end="", flush=True)

    cf = os.path.join(LANG_DIR, f"{code.lower()}.cache.json")
    json.dump(sub, open(cf, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    open(os.path.join(LANG_DIR, f"{code.lower()}.js"), "w", encoding="utf-8").write(f"window.MC_LANG_PAYLOAD = {{ code: '{code}', entries: " + json.dumps({k: sub.get(v, v) for k, v in ES.items()}, ensure_ascii=False, separators=(",", ":")) + " };")
    print(f"\n[{code}] COMPLETADO DESDE CERO -> languages\\{code.lower()}.js ({len(sub)}/{len(all_es)} traducidas)")

if len(sys.argv) == 3 and sys.argv[1] == "--worker":
    run_worker(sys.argv[2])
    sys.exit(0)

# Limpiar todos los paquetes excepto ES
for c in LANGS:
    for ext in (".cache.json", ".js"):
        p = os.path.join(LANG_DIR, f"{c.lower()}{ext}")
        if os.path.exists(p):
            os.remove(p)
print(f"[LIMPIEZA] Conservado ES ({len(ES)} entradas). Reconstruyendo los 9 idiomas desde cero...")

t0 = time.time()
for idx, code in enumerate(["EN", "PT", "IT", "FR", "ZH", "HI", "AR", "RU", "CA"], start=2):
    print(f"\n>>> Paquete {idx}/10 ({code}) desde cero...")
    rc = subprocess.run([sys.executable, __file__, "--worker", code]).returncode
    if rc != 0:
        print(f"[AVISO] {code} fallo con codigo {rc}; reinstalando modelo neuronal y reintentando...")
        tl = LANGS[code]
        argostranslate.package.update_package_index()
        pkg = next((p for p in argostranslate.package.get_available_packages() if p.from_code == "en" and (p.to_code == tl or p.to_code.startswith(tl + "_"))), None)
        if pkg:
            argostranslate.package.install_from_path(pkg.download())
            subprocess.run([sys.executable, __file__, "--worker", code])

print(f"\nTODOS LOS 10 PAQUETES (ES..CA) COMPILADOS DESDE CERO EN {time.time()-t0:.1f}s!")
