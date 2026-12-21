# Search setup (TARC SEO kit)

How tarc.space gets found on Google, Bing and AI answers. Written as a reusable kit: **[generic]** parts work for any TARC site or app page; **[tarc.space]** parts are specific to this site.

## In every page head [generic]
- `<title>` with the exact brand spelling first (e.g. "tarcKeeper — ..."), 10–70 characters.
- `<meta name="description">`, 50–200 characters, a plain sentence that says what it is, who makes it and where.
- `<link rel="canonical">` equal to the page's address in `sitemap.xml`.
- Icons: `favicon.ico` (16/32/48) and `favicon.svg` at the site root, a 192px PNG, and a 180px `apple-touch-icon.png` on a solid background. Google shows one favicon per host name, taken from the home page, so sub pages of tarc.space all show the TARC mark in Google results.
- Share card: Open Graph tags plus a 1200×630 `og-image.png` (WhatsApp, LinkedIn, X, Slack previews).
- Structured data (JSON-LD): `Organization` with a 512px square logo and `WebSite` (sets the site name Google shows) on the home page; a `SoftwareApplication` and `WebPage` for each app page. Never add made-up ratings or reviews.

## Site files [generic]
- `robots.txt`: allow everything public, point to the sitemap.
- `sitemap.xml`: every public page. Add new pages here.
- `llms.txt`: a short plain-text summary that AI tools can quote, with the brand spelled out.
- `<32 hex>.txt`: the IndexNow key (public by design).

## Automation [generic]
`.github/workflows/seo.yml` runs on every push to `main`:
1. `seo_check.py` fails the run if a sitemap page lacks a title, description, canonical, icon, share image or valid structured data.
2. After a two-minute wait for GitHub Pages, `indexnow.py` tells Bing (which also feeds ChatGPT and Copilot search), Yandex, Seznam and Naver which pages changed. Google doesn't use IndexNow: it reads the sitemap through Search Console.
3. Lighthouse scores the live pages for SEO, accessibility and speed (report saved as a run artifact).

## Apps behind a sign-in [generic]
The sign-in page of an app (e.g. somtoby.github.io/tarckeeper) is marked `noindex`, so search results point to the product page instead of a login box.

## One-time steps for the owner [generic]
- Google Search Console: add the site, verify, submit `https://<site>/sitemap.xml`.
- Bing Webmaster Tools: import the site from Search Console.

## [tarc.space] specifics
- Organization: TARC Group (also TARC.SPACE), Abuja. Apps: tarcKeeper (`/tarckeeper/`), Tarcapella (`/tarcapella/`).
- Icon and share images are built from `brand/logos/` and the approved tarcKeeper T3 icon.
