"""Tell Bing, Yandex, Seznam and Naver (IndexNow) which pages changed (TARC SEO kit, generic).
Usage: indexnow.py <site root> <changed file> ...   Google does not use IndexNow: use Search Console."""
import json, os, re, sys, urllib.request
root, changed = sys.argv[1], sys.argv[2:]
host = open(os.path.join(root, "CNAME")).read().strip()
key = next(f[:-4] for f in os.listdir(root) if re.fullmatch(r"[0-9a-f]{32}\.txt", f))
urls = set()
for f in changed:
    if f.endswith(".html"):
        p = "/" + (f[:-10] if f.endswith("index.html") else f)
        urls.add(f"https://{host}{p}")
    elif f in ("sitemap.xml", "robots.txt", "llms.txt"):
        urls.add(f"https://{host}/")
if not urls:
    print("No page changed; nothing to send."); sys.exit(0)
body = json.dumps({"host": host, "key": key, "keyLocation": f"https://{host}/{key}.txt", "urlList": sorted(urls)}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
with urllib.request.urlopen(req, timeout=30) as r:
    print(r.status, "sent:", *sorted(urls))
