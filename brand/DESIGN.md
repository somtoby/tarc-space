# TARC.SPACE design system (DESIGN.md)

Source of truth for the look of tarc.space and TARC.SPACE content, for any AI tool (Claude, Antigravity, AnythingLLM, others). Taken from the live site code (github.com/somtoby/tarc-space, commit 446e490, 16 Dec 2026). It documents the current look; a brand refresh is planned for around March to April 2027. Interactive version with previews: the TARC.SPACE design system artifact in Claude.

## Tokens

### Colour (light / dark)

| token | light | dark | use |
|---|---|---|---|
| `or` | #b45f06 | #b45f06 | TARC orange, the brand hue. Primary button hover fill (with white text, 4.58:1), the house icon, app wordmark accents (tarc**Keeper**, Tarc**apella**). Same in both themes. |
| `or2` | #783f04 | #783f04 | Dark orange from the brand palette. Declared on the site but not used on any page yet; keep for depth or pressed states. |
| `or3` | #cc6607 | #cc6607 | Logo orange: the orange stroke inside the TARC mark and the one accent stroke in fine-line drawings. Strokes and marks only, never text (3.84:1 on white). |
| `amb` | #f6b26b | #f6b26b | Amber: the lightest brand hue. Outer ring of the Tarcapella mark; source of acc in dark theme. |
| `ch` | #303030 | #303030 | Charcoal, the brand's black. Logo ink on light grounds; same value as ink in light theme. |
| `bg` | #ffffff | #141414 | Page ground. Pure white in light, near-black in dark. |
| `card` | #ffffff | #141414 | Card, tile and menu ground; equal to bg, so cards are set apart by a 1px line, never by shade. |
| `panel` | #f7f7f7 | #1a1a1a | Alternate section band (.alt, .band) and hover fill in menus. |
| `line` | #d9d9d9 | #3d3d3d | Every 1px hairline: header and section rules, card and tile borders, outline-button border. Decorative only: 1.41:1 on bg in light, 1.7:1 in dark, so never the only edge of a control's meaning. |
| `ink` | #303030 | #f2f2f2 | Text and primary marks. Body copy and headings on bg, card and panel (13.2:1 light, 16.5:1 dark). Primary button fill. |
| `mute` | #6b6b6b | #a3a3a3 | Secondary text: ledes, card specs, nav links at rest, captions. On bg 5.33:1 light / 7.3:1 dark; on panel 4.97:1 / 6.9:1. |
| `acc` | #b45f06 | #f6b26b | Accent text and rings: links-as-actions ('Visit … →'), prices, step numbers, placeholder pill, focus ring. On bg 4.58:1 light / 10.1:1 dark. FLAG: on panel in light it is 4.28:1, under 4.5 for small text: keep acc text off panel bands. |
| `tkd` | #303030 | #f7f3ee | App-mark ink: the tarcKeeper dot grid, Tarcapella's dark ring and the app wordmarks. |
| `app-ring` | #e3e3e3 | #6b6b6b | Tarcapella's pale grey ring (class r3). |

### Fonts

| family | stack |
|---|---|
| `disp` | 'Josefin Slab', 'Century Gothic', serif |
| `body` | 'Google Sans', 'Plus Jakarta Sans', system-ui, sans-serif |
| `app` | 'Josefin Sans', sans-serif |

Google Fonts link: `https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600&family=Josefin+Slab:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;700&display=swap`

### Type scale

| style | family | size | line height | weight | use |
|---|---|---|---|---|---|
| `h1` | disp | 52px | 1.1 | 600, tracking -0.01em | Page hero headline; fluid clamp(34px, 5.4vw, 52px) on the site. |
| `h2` | disp | 36px | 1.1 | 600, tracking -0.01em | Section title; fluid clamp(26px, 3.4vw, 36px), 12px below. |
| `h3` | disp | 19px | 1.1 | 600, tracking -0.01em | Card, tool and feature titles (18px in service lists). |
| `step-title` | disp | 19px | 1.65 | 400 | Numbered step titles; the number is in acc. |
| `eyebrow` | disp | 14px | 1.65 | 400 | The .tag eyebrow (acc, with a 28px rule before it). Kept in CSS, removed from all heroes on 16 Dec 2026. |
| `wordmark-space` | disp | 38px | 1 | 600 | Old .space text wordmark size; the header now uses the boxed SPACE lettering (see Logos). |
| `lede` | body | 18px | 1.65 | 400 | Hero paragraph in mute, max 46ch. |
| `body` | body | 16px | 1.65 | 400 | Default text in ink. |
| `small` | body | 15px | 1.65 | 400 | Card, step, service and tool descriptions in mute; nav links. |
| `button` | body | 15px | 1 | 500 | Pill buttons (14px inside listing cards). |
| `meta` | body | 14px | 1.65 | 400 | Card specs, prices, contact labels. |
| `caption` | body | 13px | 1.65 | 400 | Footer, fine print, notes, menu descriptions. |
| `label-caps` | body | 13px | 1.65 | 600, tracking 0.04em | Uppercase sub-heads inside tool cards (mute). |
| `pill` | body | 11px | 1.65 | 500 | Placeholder pill text. |
| `tab-label` | body | 12px | 1.65 | 400 | Mobile bottom tab bar labels. |
| `app-wordmark` | app | 24px | 1 | 400 | tarcKeeper / Tarcapella wordmarks; second half in weight 600 and or (17px in menus, 26px on tiles, 30px on landing pages). |

### Spacing

| token | value | use |
|---|---|---|
| `space-section` | 64px | Vertical padding of every section and hero (40px under 820px wide). |
| `space-hero-gap` | 40px | Gap between hero text and artwork. |
| `space-gutter` | 24px | Page side padding inside .w; grid gap for cards, tools and arms; tool and arm card padding. |
| `space-steps` | 28px | Gap between steps; top margin of grids under a heading. |
| `space-card` | 18px | Listing card body padding. |
| `space-tile` | 28px | Padding inside large tool tiles. |
| `space-nav` | 26px | Gap between desktop nav links. |
| `space-cta` | 12px | Gap between buttons in a button row. |

### Radius

| token | value | use |
|---|---|---|
| `radius-card` | 6px | Cards, tool cards, arm cards, banners. |
| `radius-menu` | 8px | Dropdown menu, feature boxes, tool tiles. |
| `radius-sheet` | 10px | Mobile app sheet above the tab bar. |
| `radius-pill` | 999px | Buttons and the placeholder pill. |

### Shadow

| token | value | use |
|---|---|---|
| `shadow-menu` | 0 12px 32px rgba(0, 0, 0, 0.12) | Tools dropdown menu, the only raised surface on desktop. |
| `shadow-sheet` | 0 -8px 32px rgba(0, 0, 0, 0.15) | Mobile app sheet. |

### Sizes

| token | value | use |
|---|---|---|
| `size-page` | 1200px | Max content width (.w). |
| `size-header` | 64px | Sticky header height. |
| `size-button` | 46px | Button min-height (44px inside listing cards). |
| `size-logo` | 38px | Header TARC mark height. |
| `size-tabbar` | 56px | Mobile tab min-height. |

### Strokes

| token | value | use |
|---|---|---|
| `stroke-hairline` | 1px | All borders and rules; drawing lines (.l, in ink). |
| `stroke-fine` | 0.6px | Secondary drawing lines (.f, in mute). |
| `stroke-accent` | 1.4px | The single orange accent line in a drawing (.a, in or3). |
| `stroke-focus` | 2px | Focus outline in acc, offset 3px. |

### CSS variables

The site's stylesheet uses these names as CSS custom properties (`var(--or)`, `var(--ink)` …); on the live site colours are written as `light-dark(light, dark)`. Font variables on the live site are `--disp` and `--body`.

## How to use this file

- Use the token names and values above; never invent new colours, fonts or sizes.
- For a page, reuse the site's own stylesheet in index.html of the tarc-space repo.
- Logos and icons are SVG files in `brand/logos/` and `brand/icons/` next to this file (the site itself uses the same drawings inline in index.html). Never redraw the TARC mark.

## Voice and copy

- Plain, warm and practical. Short sentences that say what happens next. Write "we" for TARC and "you" for the reader.
- Sentence case everywhere, headlines included ("House plans from Abuja, ready to build."). Headlines end with a full stop when they are a sentence.
- Never describe TARC, its services or Toby with the words "architect", "architectural" or "architecture" (ARCON rule). Use: spatial design, design consultant, lead consultant, technical plans, concept documents. Plans for planning approval are "reviewed and sealed by an ARCON-registered partner".
- Never show the registered parent company name or an RC number on the public site. The footer reads "© <year> TARC Group".
- Toby's title on the site: "Toby T. Chidolue, Design Consultant" (Spaces) or "Lead Consultant".
- Prices: "Price on request". Mark every sample with the Placeholder pill.
- Calls to action point to WhatsApp first, email second: "WhatsApp us", "Email us", "Chat on WhatsApp", "Book a conversation", "Browse plans", "See the tools".
- Ground the copy in Nigeria and Abuja: plots, climate, budgets, districts (Kuje, Jahi, Maitama, Gwarinpa, Wuye, Guzape).
- No emoji, no exclamation marks, no hype words.

Real lines from the site:

> One group for how Nigeria plans, designs and works.
> Designed for Nigerian plots, climate and budgets. Ask on WhatsApp or by email and we'll send the full plan details and price.
> Bring a finished plan, a rough sketch or just an idea. The process is the same.

## Names and structure

- Brand: **TARC.SPACE** (all caps, with the dot). Group: **TARC Group**. Arms: **TARC.SPACE** (spatial design), **TARC Consulting** (management, project coordination, AI education), **TARC Realty** (listings, lettings, management; coming soon).
- Site pages, in nav order: Home, Spaces, Consulting, Realty, Tools. A rename of Tools to "Toolkit" has been discussed and is not live.
- Apps under Tools, each with its own landing page: **tarcKeeper** (clinic and business records, tarc.space/tarckeeper) and **Tarcapella** (admin for church choirs, tarc.space/tarcapella). Write the names exactly so: lower-case "tarc" + "Keeper"; "Tarc" + "apella".

## Colour

- The ground is `bg` (white in light, near-black #141414 in dark). Cards use `card`, which equals `bg`: separate surfaces with a 1px `line` border, never with shade or shadow. `panel` is the only tinted band.
- Text: `ink` for headings and body, `mute` for ledes, specs and descriptions.
- Orange is an accent, used sparingly: `acc` for action links, prices, step numbers and the focus ring; `or` for the primary button's hover, the home icon and app wordmark accents; `or3` only as a stroke (the mark, one line in a drawing). `acc` turns amber in dark theme.
- Keep `acc` text off `panel` in light theme (4.28:1, below the 4.5:1 floor). Every other text pair meets 4.5:1 in both themes.
- `line` (1.41:1 light, 1.7:1 dark) is decoration. A control's meaning never rests on its border alone.
- No gradients, no coloured bands, no shadows except `shadow-menu` and `shadow-sheet` on floating menus.
- Both themes ship: the site follows the visitor's system setting, and the header button switches it.

## Typography

- Three families, at most (Toby's rule: max three, a fourth only for one special title face):
  - `disp`: Josefin Slab 600 for h1 to h3; 400 for step titles and the eyebrow. Fallback Century Gothic.
  - `body`: Google Sans, then Plus Jakarta Sans. Only Plus Jakarta Sans is loaded from Google Fonts, so most visitors see Plus Jakarta Sans.
  - `app`: Josefin Sans, for app wordmarks only.
- Load: `https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600&family=Josefin+Slab:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;700&display=swap`
- Headings use `h1` (fluid 34 to 52px), `h2` (26 to 36px), `h3` (19px), all line-height 1.1 and -0.01em tracking. Body is `body` (16px / 1.65). Ledes are `lede` (18px, `mute`, max 46ch).

## Lines and drawings

- The signature is fine linework: 1px rules between sections, under the header, around cards, and on top of each step.
- Illustrations are fine-line SVG drawings (axonometrics, elevations, concept sketches): main lines `stroke-hairline` in `ink`, secondary lines `stroke-fine` in `mute`, and exactly one accent line `stroke-accent` in `or3`. Labels 11px `mute`.
- Drawings are vector, never photos or raster renders, so pages stay light on older phones.
- The Jahi 1760 home artwork draws itself as you scroll; with reduced motion on it shows the finished drawing.

## Layout and spacing

- Content max width `size-page` (1200px) with `space-gutter` (24px) side padding.
- Sections: `space-section` (64px) top and bottom, a 1px `line` rule between them.
- Heroes: two columns (text, artwork), gap `space-hero-gap`; one column under 820px, artwork or arm logo first.
- Grids auto-fit: cards min 260px, arms 240px, tools 300px, steps 200px; gap `space-gutter` (24px) or `space-steps` (28px).
- Corners: `radius-card` (6px) for cards, `radius-menu` (8px) for menus and tiles, `radius-pill` for buttons.
- Under 720px the header nav becomes the bottom TabBar.

## Motion

- Short and quiet: hover colour changes 0.15s; page switch fades and rises 12px in 0.34s. Under reduced motion, no animation and no smooth scroll.
- Motion tokens: `t-fast` 0.15s (colour, fades), `t-med` 0.25s (menus, toggles), `t-slow` 0.34s (page switch, pill glide, expanding fields); `ease` cubic-bezier(.2,.8,.2,1); `ease-spring` cubic-bezier(.34,1.4,.64,1) only for the pill glide.
- CSS first. Script only where an action must finish (hold to confirm, a load, an upload). Animate `transform` and `opacity`; avoid animating layout except a field's width.
- Reduced motion turns every decorative transition off. Fills that show real time or real progress (hold to confirm, upload bar) stay but move linearly.

### Seven approved patterns (preview: `/mockups/transitions/`)

Live on tarc.space since 19 Dec 2026: toggle squash (theme button squashes on press), pill glide (orange underline in the desktop nav and orange bar on the phone tab bar slide to the current page), origin-aware menu (Tools menu and phone Tools sheet). The other four wait for the app builds.

| pattern | what it does | tarc.space | tarcKeeper | Tarcapella |
|---|---|---|---|---|
| Toggle squash | switch knob stretches while pressed, then settles | theme switch | settings | settings |
| Tap pill glide | segmented control; ink pill slides to the tapped option | none yet | List / Cards / Groups on Patients | List / Cards / Groups on Members, Songs |
| Search expand | search icon opens into a field on focus, stays open while it has text | none yet | header search | song and member search |
| Hold to confirm | press and hold 1.2s; orange fill shows time left; release cancels | none | delete a record or visit | delete a member, song or payment |
| Skeleton handoff | grey shapes hold the space, real content fades in on top, no layout jump | Spaces listings if they load data | lists while Supabase answers | lists while Sheets answer |
| Button to progress | the pressed button becomes the progress bar, then shows done | none | exam photo and form uploads | music sheet and photo uploads |
| Origin-aware menu | menu scales from the corner of the button that opened it (0.96 to 1, opacity 0 to 1) | Tools hover menu; phone Tools sheet grows up from its tab | row menus | row menus |

Skipped on purpose: magnetic buttons, velocity tilt and liquid like-hearts (heavier script, little use on phones).

## Logos and icons

- Header lockup: the TARC mark (Toby's own hand-built lettering, one L-shaped motif rotated into every letter, with an orange inner stroke) followed by SPACE in double-line capitals reversed out of an `ink` box. Use `brand/logos/tarc-space-lockup-light.svg` on light grounds and `-dark.svg` on dark. Never re-letter, stretch or recolour the mark.
- `tarc-mark-light/dark.svg`: the mark alone.
- `tarckeeper-mark.svg`, `tarcapella-mark.svg`: app marks.
- Icons: `brand/icons/`: the filled orange house (Home) and the four tab icons, 24px line icons at 1.3 to 1.8 stroke in `currentColor` on the site.

## Accessibility

- Focus: 2px `acc` outline, 3px offset, on every link and button.
- Touch targets at least 44px (buttons 46px, tabs 56px).
- Text contrast as noted under Colour.


## Components (from the live site)

- **Button**: pill, 46px tall, padding 0 22px. Primary `.btn.bo` ink fill, hover `or` with white text; secondary `.btn.bl` outline in `line`. Two at most, WhatsApp first.
- **Header**: sticky 64px, lockup left, nav Home (orange house) · Spaces · Consulting · Realty · Tools, current link underlined in `or`, theme switch. Under 720px: bottom TabBar of five tabs, current tab `or`.
- **Tools menu**: hover panel, 280px, `radius-menu`, `shadow-menu`; one row per app (mark, wordmark, one line), then All tools.
- **Arm card**: link card, 1px `line`, `radius-card`, 24px padding, 'Visit … →' in `acc`.
- **Listing card**: 4:3 thumb (hatch or fine-line sketch), name, type, description, specs, 'Price on request' in `acc`, WhatsApp + Email buttons.
- **App tile**: 48px app mark, 26px wordmark, two sentences, 'See <app> →'.
- **Steps**: 1px `ink` rule on top, numbered Josefin Slab titles, number in `acc`.
- **Service list**: hairline-separated list, no boxes.
- **Placeholder pill** and **Banner**: `acc` outline, mark every sample as Placeholder.
- **Contact**: heading, one line, WhatsApp + Email buttons, details list with a hairline.
- **Footer**: '© <year> TARC Group' and 'www.tarc.space', 13px `mute`, orange dot.

## Not covered yet

- Heroes and the Jahi 1760 scroll drawing, Tools landing-page feature grid and band, the mobile app sheet: styles are in the site's index.html but have no sample in the design system yet.
- Font files are not stored; all three faces load from Google Fonts.
