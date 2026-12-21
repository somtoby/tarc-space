"""SEO check for a static site (TARC SEO kit, generic).
Reads sitemap.xml, finds each page's file, and fails if a page is missing
a title, description, canonical, share image, icon or valid structured data."""
import json, os, re, sys
from urllib.parse import urlparse
root = sys.argv[1] if len(sys.argv) > 1 else "."
sm = open(os.path.join(root, "sitemap.xml")).read()
urls = re.findall(r"<loc>(.*?)</loc>", sm)
host = urlparse(urls[0]).netloc
errors = []
def local(url):
    p = urlparse(url).path
    p = p + "index.html" if p.endswith("/") else p
    return os.path.join(root, p.lstrip("/"))
for u in urls:
    f = local(u)
    if not os.path.exists(f):
        errors.append(f"{u}: no file {f}"); continue
    h = open(f, encoding="utf-8").read()
    head = h.split("</head>")[0]
    def need(cond, msg):
        if not cond: errors.append(f"{u}: {msg}")
    t = re.search(r"<title>(.*?)</title>", head, re.S)
    need(t and 10 <= len(t.group(1)) <= 70, "title missing or not 10-70 characters")
    d = re.search(r'<meta name="description" content="([^"]*)"', head)
    need(d and 50 <= len(d.group(1)) <= 200, "description missing or not 50-200 characters")
    c = re.search(r'<link rel="canonical" href="([^"]*)"', head)
    need(c and c.group(1) == u, "canonical missing or not equal to the sitemap URL")
    need('rel="icon"' in head or os.path.exists(os.path.join(root, "favicon.ico")), "no icon")
    need('name="robots" content="noindex' not in head, "page in sitemap is marked noindex")
    og = re.search(r'<meta property="og:image" content="([^"]*)"', head)
    if og and urlparse(og.group(1)).netloc == host:
        need(os.path.exists(local(og.group(1))), f"share image file missing: {og.group(1)}")
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', head, re.S):
        try: json.loads(block)
        except Exception as e: errors.append(f"{u}: structured data is not valid JSON ({e})")
print(f"Checked {len(urls)} pages on {host}")
for e in errors: print("FAIL", e)
sys.exit(1 if errors else 0)
