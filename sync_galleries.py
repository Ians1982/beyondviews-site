#!/usr/bin/env python3
import datetime, hashlib, hmac, json, re, subprocess, tempfile
from pathlib import Path
from urllib.parse import quote
import requests

REPO = Path("/volume1/git/beyondviews-site")
ENV_FILE = REPO / ".r2.env"
GALLERIES_JS = REPO / "galleries.js"
CACHE_FILE = REPO / ".r2_uploaded_cache.json"
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}

GALLERY_SOURCES = [
    {
        "id": "mauritius-2026",
        "nas_dir": "/volume1/photo/website/PHOTO ARCHIVE/2026/11 - Mauritus",
        "drive_folder_url": "https://drive.google.com/drive/folders/1ZixfpHLkTBvLOxR4MZOkTh3bgI12aUh-",
        "max_photos": 24,
    },
]

def load_env(path: Path) -> dict:
    env = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    return env

def sign(key: bytes, msg: str) -> bytes:
    return hmac.new(key, msg.encode("utf-8"), hashlib.sha256).digest()

def get_sig_key(secret: str, date_stamp: str, region: str, service: str) -> bytes:
    return sign(sign(sign(sign(("AWS4" + secret).encode("utf-8"), date_stamp), region), service), "aws4_request")

def r2_put_file(env: dict, key: str, local_path: Path, ct: str = "image/jpeg"):
    acct, bkt = env["R2_ACCOUNT_ID"], env["R2_BUCKET_NAME"]
    ak, sk = env["R2_ACCESS_KEY_ID"], env["R2_SECRET_ACCESS_KEY"]
    host = f"{acct}.r2.cloudflarestorage.com"
    uri = f"/{bkt}/" + "/".join(quote(p, safe="") for p in key.split("/"))
    payload = local_path.read_bytes()
    phash = hashlib.sha256(payload).hexdigest()
    now = datetime.datetime.utcnow()
    amz_dt, dt_st = now.strftime("%Y%m%dT%H%M%SZ"), now.strftime("%Y%m%d")
    ch = f"content-type:{ct}\nhost:{host}\nx-amz-content-sha256:{phash}\nx-amz-date:{amz_dt}\n"
    sh = "content-type;host;x-amz-content-sha256;x-amz-date"
    creq = "\n".join(["PUT", uri, "", ch, sh, phash])
    scope = f"{dt_st}/auto/s3/aws4_request"
    sts = "\n".join(["AWS4-HMAC-SHA256", amz_dt, scope, hashlib.sha256(creq.encode()).hexdigest()])
    sig = hmac.new(get_sig_key(sk, dt_st, "auto", "s3"), sts.encode(), hashlib.sha256).hexdigest()
    r = requests.put(f"https://{host}{uri}", data=payload, headers={
        "Content-Type": ct, "Cache-Control": "public, max-age=31536000, immutable",
        "x-amz-content-sha256": phash, "x-amz-date": amz_dt,
        "Authorization": f"AWS4-HMAC-SHA256 Credential={ak}/{scope}, SignedHeaders={sh}, Signature={sig}",
    }, timeout=60)
    if r.status_code not in (200, 201):
        raise RuntimeError(f"R2 failed ({r.status_code}) {key}: {r.text[:250]}")

def collect_imgs(nas_dir: Path, max_photos: int):
    if not nas_dir.exists():
        print(f"WARN: Missing {nas_dir}")
        return []
    hl = nas_dir / "Highlights"
    if hl.is_dir():
        return sorted(p for p in hl.iterdir() if p.is_file() and "@eaDir" not in str(p) and p.suffix.lower() in IMAGE_EXTS)
    files = sorted(p for p in nas_dir.rglob("*") if p.is_file() and "@eaDir" not in str(p) and p.suffix.lower() in IMAGE_EXTS)
    if max_photos and len(files) > max_photos:
        step = len(files) / float(max_photos)
        return [files[int(i * step)] for i in range(max_photos)]
    return files

def resize_img(src: Path, dst: Path, w: int, q: int):
    subprocess.run(["/bin/convert", str(src), "-auto-orient", "-strip", "-resize", f"{w}x>", "-quality", str(q), str(dst)], check=True)

def get_r2_folder(js_txt: str, gal_id: str) -> str:
    pos = js_txt.find(f'id: "{gal_id}"')
    end = js_txt.find("  },", pos)
    m = re.search(r'folder:\s*"([^"]+)"', js_txt[pos:end])
    return m.group(1)

def main():
    env = load_env(ENV_FILE)
    cache = json.loads(CACHE_FILE.read_text(encoding="utf-8")) if CACHE_FILE.exists() else {}
    js_txt = GALLERIES_JS.read_text(encoding="utf-8")
    for cfg in GALLERY_SOURCES:
        gid, ndir = cfg["id"], Path(cfg["nas_dir"])
        durl, rfolder = cfg.get("drive_folder_url", "").strip(), get_r2_folder(js_txt, gid)
        imgs = collect_imgs(ndir, cfg.get("max_photos", 24))
        entries = []
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            for i, ip in enumerate(imgs, 1):
                oname = f"{i:03d}_{ip.stem}.jpg"
                sig = f"{ip}:{ip.stat().st_mtime_ns}:{ip.stat().st_size}"
                ckey = f"{rfolder}/{oname}"
                if cache.get(ckey) != sig:
                    t_loc, f_loc = tmp / f"t_{oname}", tmp / f"f_{oname}"
                    resize_img(ip, t_loc, 400, 82)
                    resize_img(ip, f_loc, 1024, 86)
                    r2_put_file(env, f"{rfolder}/thumb/{oname}", t_loc)
                    r2_put_file(env, f"{rfolder}/full/{oname}", f_loc)
                    cache[ckey] = sig
                    print(f"UPLOADED {rfolder}/thumb+full/{oname}")
                ent = {"file": oname}
                if durl:
                    ent["driveUrl"] = durl
                entries.append(ent)
        pos = js_txt.find(f'id: "{gid}"')
        end = js_txt.find("  },", pos)
        blk = js_txt[pos:end]
        if durl:
            blk = re.sub(r'fullAlbumUrl:\s*"[^"]*"', f'fullAlbumUrl: "{durl}"', blk, count=1)
        p_str = "photos: [\n" + ",\n".join("      " + json.dumps(x, ensure_ascii=False) for x in entries) + "\n    ]"
        blk = re.sub(r'photos:\s*\[[\s\S]*?\]', p_str, blk, count=1)
        js_txt = js_txt[:pos] + blk + js_txt[end:]
        print(f"SYNCED {gid}: {len(entries)} photos")
    GALLERIES_JS.write_text(js_txt, encoding="utf-8")
    CACHE_FILE.write_text(json.dumps(cache, indent=2), encoding="utf-8")

if __name__ == "__main__":
    main()
