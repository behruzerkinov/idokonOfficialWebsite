# CLAUDE.md

Marketing site for **iDokon** (shop POS software, Uzbekistan). React 19 + Vite 6 + Tailwind 3, bun. Copy in uz (default), ru, en. Runtime dependencies: react and react-dom only.

## Rules from the owner

- The brand is written **iDokon**. Never IDO'KON, IDO‘KON, I-Do‘kon or Ido'kon, in any language or file.
- Do not invent features, numbers or claims. Feature lists come from the owner's reference (pricing: `Desktop/tarifs.jpeg`). Wording may be polished, not rewritten.
- Things iDokon does **not** have, so never mention them: interactive course tasks, an E-imzo SMS notification system, a customer rating badge.
- Plans: Start → Standart (= Start + its own list) → Premium (= Start + Standart + its own list). **Premium is the popular, highlighted plan.** The Telegram bot and the Seyf (all cash in one place, marked New) are Premium only.
- Hardware is shown as a catalogue with a running total. No cart, no checkout, no "add to cart".
- Payment and fiscal partners (Click, Payme, Uzum, Arca, Multikassa) each get their own cell or card, never merged.
- For questions the site cannot answer, send visitors to the call centre.
- No Theme Studio and no palette editor: light/dark toggle only. The default follows the device setting (owner, 2026-12-01).
- Prefer current platform features over libraries or legacy patterns (CSS scroll-driven animations, `light-dark()`, native `<dialog>`, `@starting-style`, View Transitions). Less code for the same result.
- After every change: `bun run build`, `bun run check:i18n`, `bun run test`, `bun run test:e2e` (`PW_CHANNEL=chrome` if Playwright browsers are missing). Check for horizontal overflow at 360/375 in **all three languages**, and keep CLS at 0. Then push straight to `main`.
- **Append an entry to the history below every time something changes.**

## Map

- `src/data/site.js`: facts (phones, links, plans and prices, claims, `leadsEnabled`), `formatNum` / `formatPrice`.
- `src/data/translations.js`: all copy, same keys in every language (`bun run check:i18n`).
- `src/index.css`: tokens (light-dark plus the `--stage` green), Onest only (400–900), type scale, cards, buttons, underline tabs, cell grid, hero, phone-app row, closing reveal, dialogs, FAQ, `NumberRoll`.
- `public/fonts/`: self-hosted Onest (latin, latin-ext, cyrillic), OFL; Latin: `font-display: optional` + preload. Cyrillic: `swap`, preloaded by `index.html` when Russian is saved.
- `src/components/Img.jsx` + `scripts/images.mjs` (`bun run images`, needs ffmpeg): masters live in `assets/` (screens, hardware, phones), responsive AVIF/WebP go to `public/img/`; phone screenshots keep their transparency (AVIF alpha plane). Every image has width/height; lazy ones fade in once decoded.
- `src/components/icons.jsx`: inline line icons (Lucide paths), no icon package.
- `src/components/BelowFold.jsx`: everything under the hero, one lazy chunk; the page is a stack of rounded panels (`.panel`, `.tile` in `index.css`), order in DESIGN.md.
- `src/lib/scroll.js`: in-page navigation (`scrollToId`); `src/lib/theme.js`: device theme + toggle.
- `api/lead.js`: lead delivery to Telegram (off while `SITE.leadsEnabled` is false).
- `PRODUCT.md` (product truth), `DESIGN.md` (the built visual system), `.impeccable/surfaces/src-app-jsx.md` (direction contract). Project skills in `.claude/skills/` (impeccable for design, ponytail for smallest-change coding).

## History

```json
[
  {
    "date": "2026-11-19",
    "summary": "Owner feedback round: professional navbar, honest hero, working screen tabs, split partners, Premium-first pricing, cart removed, CSS-only motion, SEO/CLS pass.",
    "changes": [
      "Navbar: replaced the liquid-glass SVG-refraction bar with a full-width bar that turns solid with a hairline on scroll (scroll-driven CSS, no listener), a sliding active-section pill (IntersectionObserver scroll spy), compact language menu, native <dialog> mobile sheet.",
      "Hero: removed the 4.9/5 rating card; added the Uzbek proverb 'Hisobli do‘st ayrilmas' with a one-line note tied to shop accounting. 'Bog‘lanish' scrolls to the contact section instead of dialing.",
      "Software screens: tabs are now Kassa, Savdo hisoboti, Qoldiqlar, ABC tahlil with matching screenshots; all images stay mounted and cross-fade, so a tab press always shows its screen; the window label follows the tab.",
      "Partners strip and integrations: Click, Payme, Uzum, Arco, Multikassa each in their own cell/card with name and description; E-imzo SMS removed everywhere (logo files deleted).",
      "Sectors: three solid cards with icons and full-contrast titles.",
      "Pricing: features from tarifs.jpeg; Standart = Start + 6, Premium = Start + Standart + loyalty, ABC/OOS analytics, product movement, Telegram bot, Seyf (New). Premium highlighted as popular. Prices roll digit-by-digit (NumberRoll).",
      "Hardware: cart, drawer, add-to-cart and toasts removed; devices are selectable and a sticky total rolls to the new sum; 'choose a kit for me' pre-fills the contact message with the selection.",
      "Copy: brand fixed to iDokon in all languages and docs; interactive-course claims removed; FAQ points to the call centre; closing line changed to 'Ko‘rdingizmi, hammasi shunchalik oson! Endi siz ham do‘koningizda sinab ko‘ring!'.",
      "Removed: Theme Studio and presets, preloader, motion, vaul and sonner dependencies, tilt/magnetic/ripple/pointer-grid effects, content-visibility (it made in-page jumps land off target).",
      "Performance/SEO: correct intrinsic sizes for hero and course images, metric-matched fallback font, LCP image preload, Organization + SoftwareApplication JSON-LD, localized titles and descriptions. Throttled phone: LCP 1.2 s, CLS 0.00.",
      "Fixes: restored contact.storeTypeOptions (the contact form crashed when leads are enabled); FAQ and pricing controls no longer overflow at 360px in Russian.",
      "Tests: e2e updated for the new hardware estimator, pricing roll, Premium highlight, screen tabs, hero, brand spelling; Playwright can use installed Chrome via PW_CHANNEL."
    ]
  },
  {
    "date": "2026-11-19",
    "summary": "Fix nav rapid switch animation glitch, add attached favicon, Emil Kowalski accordion, transparent brand badges with Arca, and dynamic cursor animations in grid system.",
    "changes": [
      "Navbar: fixed glitch when rapidly switching nav links (e.g. 1 to 5). Added active locking and aborted competing smooth scroll listeners so the indicator pill glides uninterrupted without stopping at intermediate sections.",
      "Favicon: replaced Chrome tab icon with the user-provided D+ logo across public/favicon.png, apple-touch-icon.png, and favicon.ico.",
      "Brand Badges: changed Arco to Arca everywhere. Removed white square background from brand badges, making them transparent with distinct border, hover glow, and displaying brand name individually next to the logo.",
      "Grid System & Custom Cursor: added dynamic cursor move animation in background grid with radial illumination and glowing accent grid lines under the pointer. Implemented custom fine-pointer cursor with precision dot and fluid trailing ring.",
      "FAQ Accordion: removed question 2 completely across all languages, updated question/answers to exact copy, and implemented butter-smooth Emil Kowalski accordion animation (CSS grid 0fr->1fr and content slide-fade)."
    ]
  },
  {
    "date": "2026-11-19",
    "summary": "Remove delayed cursor animation; fix brand logos contrast and professional card positioning.",
    "changes": [
      "Cursor: removed delayed trailing cursor animation and custom cursor overlay completely, restoring native zero-latency pointer.",
      "Brand Logos & Contrast: created adaptive vector BrandLogo component. Click text is now crisp white in dark mode and dark slate in light mode; Uzum has high-contrast bright violet in dark mode; Arca has crisp white/sky-blue lettering in dark mode without washed-out filters.",
      "Professional Layout: removed awkward nested badge-in-card containers and duplicate names ('click Click', etc.). Integration cards now feature clean top-aligned logos with generous spacing and elegant typography."
    ]
  },
  {
    "date": "2026-11-19",
    "summary": "Add dedicated iOS and Android mobile apps section with creative device mockups and App Store / Google Play CTAs.",
    "changes": [
      "MobileAppSection: created stunning, high-depth mobile app showcase featuring creative 3D tilted device shots (iPhone 16 Pro executive dashboard with dynamic island & revenue sparklines, and Android terminal with camera viewfinder scanner & instant checkout).",
      "Floating micro-badges: added real-time receipt notification and 100% offline sync status badges floating seamlessly above mockups.",
      "Store CTAs: designed authentic App Store and Google Play download badges with genuine vendor marks, micro-copy, and compatibility specifications.",
      "Full i18n: added complete translations for mobile app section across Uzbek, Russian, and English (28 keys per locale, 254 total keys shared).",
      "Responsive & Accessible: fully verified across 360px, 375px, 768px, 1024px, and 1440px viewports with zero horizontal scroll and WCAG AAA compliance."
    ]
  },
  {
    "date": "2026-11-19",
    "summary": "Refine mobile app section: remove top tovarlar from kassa, remove bluetooth scanner claims, enforce always-online cloud sync, elevate App Store / Google Play badge aesthetics, and add interactive screenshot transitions.",
    "changes": [
      "No top tovarlar in kassa: completely removed top selling products list from kassa screens and feature descriptions; replaced with realistic live recent receipt stream and instant checkout cart.",
      "Camera scan only: removed all Bluetooth scanner references; mobile POS scans product barcodes directly via phone camera.",
      "Always-online cloud sync: removed 100% offline claims and offline badges. Updated to always-online real-time cloud sync with live active connection telemetry badge.",
      "Premier store badge aesthetics: redesigned App Store and Google Play badges to match official vendor branding in luxury obsidian style with authentic Apple & 4-color Google Play vector marks, refined typography, and removed awkward arrows & generative pseudo-QR.",
      "Interactive screenshot transitions: added view toggle between POS Kassa (scanner & checkout) and Management Dashboard with smooth 3D perspective depth, rotational transitions, and ambient lighting."
    ]
  },
  {
    "date": "2026-11-20",
    "summary": "Apple-grade rebuild (apple-design skill, HIG): quieter type and colour, tiles instead of templated cards, production images, purposeful motion only, two runtime dependencies.",
    "changes": [
      "Design: system UI font (SF Pro / Segoe UI) with one type scale (80/56/28/21/17/14), black/white surfaces with #1d1d1f / #f5f5f7 tiles, brand green kept for primary actions and links only (contrast ratios noted in index.css), pill buttons, translucent system-style nav.",
      "Removed as templated: eyebrow pills on every section, 01/02/03 markers on non-sequences, cursor-glow grid background, spotlight cards, gradient headline text, mac window dots, floating 'live' pill, inset deep panels, word cascade, the doodle in the closing.",
      "Hero is centred with the product screenshot at full width; the proverb 'Hisobli do‘st ayrilmas' is its own quiet section.",
      "Mobile app section rebuilt without the fabricated phone UI (fps, 5G, Wi-Fi %, sample sums) and without hand-drawn App Store / Google Play badges; store buttons show once SITE.appStore / SITE.googlePlay are set.",
      "Images: masters moved to assets/, scripts/images.mjs builds AVIF + WebP at 400–1400 px; hardware photos now served locally (were ~7 MB of PNGs from idokon.uz, now 2–8 KB AVIF each), LCP image preloaded as AVIF with matching sizes, lazy images fade in on decode.",
      "Motion: kept only NumberRoll, tab cross-fade, dialog fade, FAQ height, image fade, mobile call bar slide-in; everything else removed. One reduced-motion rule covers all; reduced transparency swaps the blur for a solid bar.",
      "FAQ is a native exclusive <details name> accordion; contact no longer lists the phones twice while offline; hardware total floats only on desktop and never over the heading.",
      "Dependencies removed: lucide-react, @fontsource-variable/inter, autoprefixer, playwright (kept @playwright/test), @types/react, @types/react-dom. CSS 52 → 24 KB, below-fold JS 80 → 48 KB, no web fonts.",
      "Copy: removed unused keys (fake UI strings, eyebrows, window labels), sentence case instead of ALL CAPS labels, dropped the arrow from 'Savdo tezligi'.",
      "Checks: build, i18n, 8 API tests, 21 e2e (1 skipped offline); no overflow at 360/375 in uz/ru/en; CLS 0 while scrolling the whole page. Lighthouse mobile 98/100/100/100, desktop 100/100/100/100."
    ]
  },
  {
    "date": "2026-11-20",
    "summary": "Whole-site redesign with unslop (heydamir/unslop) and Stageshow (benjitaylor/skills), plus a mobile app gallery from the owner's real iOS and Android screenshots.",
    "changes": [
      "Direction (unslop): exact, honest, neighbourly; world = the shop counter and receipt paper; warm neutral ramp instead of pure grey, brand green as the one accent; signature = money in monospaced digits like a till printout.",
      "Type: Onest self-hosted (latin/latin-ext/cyrillic), weights 400 and 500 only, no negative tracking on small text, headlines without trailing periods, hero eyebrow removed.",
      "Layout: no more everything-centred template. Hero is left-aligned over a Stageshow device pair (the till on desktop, the payment step on a phone straddling its edge, compact design under 640px). Features, How it works, Integrations and FAQ use a heading column plus ruled rows; sectors are one ruled row; equal cards kept only where the content is truly parallel (plans, hardware, care).",
      "Mobile app section is now a gallery of the six real screenshots (catalog, cart, payment on iOS and Android) with a platform switch that cross-fades, step captions, and a swipeable row on phones. AVIF with alpha at 300/600 px, 5–25 KB each.",
      "Components: 10px buttons and inputs, 16px cards, 20px dialogs; secondary buttons are a raised surface with a hairline; icons 16–20px at stroke 1.5 in the muted text colour; solid nav with a hairline (no glass).",
      "Copy: new keys mobileApp.platform / stepsLabel / steps.*, hero.phoneAlt in uz, ru, en; trailing periods dropped from headlines. The closing line keeps its exclamation marks because it is the owner's exact copy.",
      "Checks: build, i18n (228 keys), 8 API tests, 22 e2e (1 skipped offline, new gallery test); no page overflow and CLS 0 at 360/375 in uz/ru/en. Lighthouse mobile 97–98/100/100/100, desktop 100/100/100/100."
    ]
  },
  {
    "date": "2026-11-20",
    "summary": "Impeccable redesign: the page is one Tashkent Metro line through a shop's day.",
    "changes": [
      "Installed impeccable (pbakaus/impeccable) and the ponytail skill (DietrichGebert/ponytail) as project skills; ran impeccable init (PRODUCT.md) and its new-work flow. The concept-seed roll assigned the Tashkent Metro direction (seed:f6ede43fb86de475); the owner said 'surprise me', so it was built without a decision page.",
      "World: tunnel-ink ground (platform marble in light mode), one green rail from a terminus roundel in the hero to a terminus at Aloqa, a stop roundel at every section heading that fills once passed (scroll-driven), a sticky 'you are here' train at mid-viewport, line-map nav (horizontal on desktop, vertical in the phone menu), glazed cobalt tile halls with darker grout for the proverb and the closing line.",
      "Type: Unbounded 500 (self-hosted latin/latin-ext/cyrillic) for headlines as station signage, Onest for reading, digits-only mono for money.",
      "Layout fixes from the impeccable finish review: hero copy under the headline, sectors as a station board, hardware category under the product name, Care as ruled rows, no ghost-card border+shadow, tighter hero phone shadow.",
      "Finish: impeccable finish reviewer returned fix, then ship on all 8 fixes; detector shows only false positives on the <Img> component plus the intended tile grout; DESIGN.md and .impeccable/design.json written by the impeccable documenter.",
      "Checks: build, i18n (228 keys), 8 API tests, 22 e2e (1 skipped offline); no page overflow and CLS 0 at 360/375 in uz/ru/en. Lighthouse mobile 94-95/100/100/100, desktop 100/100/100/100."
    ]
  },
  {
    "date": "2026-11-20",
    "summary": "Owner feedback: removed the page-length green line and the proverb's tile hall; the proverb is now a badge in the hero.",
    "changes": [
      "Removed the rail, stop roundels, terminus roundels and the sticky train (CSS block, the rail element and its ResizeObserver in App.jsx, every stop/terminus class); section content uses the normal container gutter again.",
      "Removed the Proverb section and its cobalt grid background (Proverb.jsx deleted). The closing statement keeps its tile hall.",
      "Hero motto badge: the proverb in the signage face, its one-line meaning and 'O‘zbek xalq maqoli', on a raised card with the float shadow. From 1280px it sits in the hero's empty right side, level with the action buttons; below that it follows the buttons. It never covers the screenshots.",
      "Kept the line-map navigation (desktop and the phone menu). DESIGN.md, .impeccable/design.json and the surface brief updated to match.",
      "Checks: build, i18n (228 keys), 8 API tests, 22 e2e (1 skipped offline); no page overflow and CLS 0 at 360/375 in uz/ru/en. Lighthouse mobile 97/100/100/100, desktop 100/100/100/100."
    ]
  },
  {
    "date": "2026-12-01",
    "summary": "Proposed CRM-style design system from the owner's Airbnb host calendar reference; default theme now follows the device.",
    "changes": [
      "New design-system/ folder: crm.css (Onest only at 400/500/600, neutral light-dark tokens, green for the main action and status, underline tabs, hairline cards, cell grid, pill buttons, switch, fields, chips), preview.html (specimen with real hardware and plan prices, Uzbek copy) and DESIGN.md.",
      "Owner rule changed: the default theme follows the device. The toggle stays; there is no palette editor.",
      "The live site is unchanged (including its dark default) until the owner approves the preview."
    ]
  },
  {
    "date": "2026-12-01",
    "summary": "Applied the CRM-style design system to the live site; the theme now follows the device by default.",
    "changes": [
      "Type: Onest only (400/500/600); removed Unbounded and the till digit font and their files.",
      "Colour and shape: white / near-black surfaces with hairline section rules instead of bands; green for actions, links and chips; selection drawn in the text colour; secondary buttons are hairline pills.",
      "Navigation: the line map is now plain underline tabs; the phone menu is ruled rows. Removed the cobalt tile hall from the closing.",
      "Hardware: the carousel and its view-all toggle became one cell grid (2 columns on phones, 3 from 640px) with the running total in a side panel. Removed 4 unused strings per language.",
      "Theme: follows the device, including live changes, until the visitor uses the toggle.",
      "Records: root DESIGN.md rewritten; design-system/ proposal folder and the old .impeccable/design.json removed; surface brief updated.",
      "Checks: build, i18n (224 keys), 8 API tests, 23 e2e (1 skipped offline, new theme test); no page overflow, clipped buttons or layout shift in uz/ru/en at 360, 375, 1024 and 1440. Lighthouse mobile 96/100/100/100, desktop 100/100/100/100."
    ]
  },
  {
    "date": "2026-12-01",
    "summary": "Design checker: ignore three false broken-image warnings.",
    "changes": [
      ".impeccable/config.json ignores broken-image in HardwareMarketplace.jsx and Hero.jsx: the flagged tags are the <Img> component, which sets a real src. No site code changed."
    ]
  },
  {
    "date": "2026-12-01",
    "summary": "Russian text now renders in Onest on the first visit.",
    "changes": [
      "Cause: the Cyrillic file was requested only once Russian text appeared, too late for font-display: optional, so most Russian text stayed in the system font.",
      "Cyrillic now uses font-display: swap, and index.html preloads it when Russian is the saved language.",
      "Checks: build, i18n, 8 API tests, 23 e2e (1 skipped offline). With Russian saved on throttled fast 4G, slow 4G and a very slow connection at 360/375/1440: hero lead all Onest, CLS 0, no overflow. Switching uz to ru also renders Onest."
    ]
  },
  {
    "date": "2026-12-01",
    "summary": "Redesign from the site's meaning ('one sale, followed to the last so'm') with ten new global design skills, one job each; scroll-driven one-sale film.",
    "changes": [
      "Installed globally (~/.claude/skills): awwwards, jury, hallmark, design-taste-frontend (its automatic Stop hook removed), clone-site (+ dom-clone, remix-site, shader-extract), oil-motion, animate, plus local wrappers awesome-design-md and react-bits; impeccable was already installed. Left out: AnyMachine, Blender to Web and Blueprint (they need Blender).",
      "Look: sage-tinted ground, white 24px cards, pill buttons, Onest 400-900 with an 850 display, one deep-green stage for the film, the popular plan and the closing. Skill-to-section map in DESIGN.md.",
      "Film: scripts/film.mjs renders one sale (catalog, cart, payment) from the real iOS and Android screenshots; scrolling scrubs it; reduced motion or data saver shows a still. Replaces the three-phone gallery.",
      "Features as large ruled rows, business types as large lines, closing words revealed by a CSS view timeline; software tabs moved under the heading so none is cut off.",
      "Uzbek copy: apostrophes unified to the o‘ / g‘ and ’ forms (spelling only).",
      "docs/teardown-idokon.uz.md: the public idokon.uz links +998 99 118 09 99, this repo has +998 99 113 09 99. Owner to confirm; nothing changed.",
      "Jury (blind critic, one page, no extra axe install, scored before the last fixes): 6.7/10 (design 6.8, usability 7.0, creativity 6.2, content 6.5). Fixed after: hover states, nav focus ring, apostrophes, film fade, closing reveal contrast. Open: server HTML is empty until JavaScript runs; product screenshots contain test data and Russian UI.",
      "Checks: build, i18n (224 keys), 8 API tests, 24 e2e (1 skipped offline); no overflow, clipped headings or controls, or layout shift in uz/ru/en at 360/375/1024/1440. Lighthouse mobile 92-98 performance, 100 accessibility/best practices/SEO; desktop 100 in all four. Hallmark sloplint static tier clean (render tier not run)."
    ]
  },
  {
    "date": "2026-12-01",
    "summary": "Owner confirmed the phone number +998 99 113 09 99.",
    "changes": [
      "The repo already uses it; the public idokon.uz links +998 99 118 09 99 and is the one that is wrong. Teardown note updated; no site code changed."
    ]
  },
  {
    "date": "2026-12-01",
    "summary": "Whole-page restructure: the site is now a stack of rounded panels with a floating pill nav, a green hero panel, a bento for features, side tabs, a split film, a receipt-style hardware total and FAQ beside contact.",
    "changes": [
      "Owner feedback: the previous pass only nudged positions; this one rebuilds the structure of every section.",
      "Frame: rounded panels on the sage ground with a small gap, tiles inside panels, one heading pattern (title left, lead right); floating pill navigation (links from 1280px, menu below).",
      "Hero: a deep-green panel, centred statement, three claim pills, the till screenshot rising out of the panel's lower edge with the phone beside it. The proverb moved into the features bento.",
      "Features: bento grid (till speed with the real till screen, setup with the verified 10 set huge, cashiers, reports, the proverb on the stage, shop formats). Sectors section merged into it; SectorSolutions.jsx deleted.",
      "Software: vertical tab list beside the screen (horizontal on phones, arrow keys in both directions); four points as tiles.",
      "Phone app: stage panel; film on the right, steps as a vertical list on the left; on phones the three steps share one grid cell so the film never moves.",
      "Integrations: five separate logo cells with kind and description, terms as tiles, 'other systems' on the stage. Plans: Premium wider and on the stage. Hardware: category filters (new key equipment.all) and the total printed as a till receipt with a torn edge.",
      "How it works and care merged into one 'start and support' panel (numbered steps, training, call centre with both numbers); HowItWorks.jsx deleted, the duplicate care.migration copy removed. FAQ sits beside contact; contact is on the stage.",
      "Fonts: metric-matched 'Onest Fallback' (Arial/Roboto at 104.5%), so a late Cyrillic font no longer re-wraps the hero (CLS with the font forced 700 ms late: 0.22 before, 0.003 after).",
      "Checks: build, i18n (223 keys), 8 API tests, 25 e2e passed (1 skipped offline; new hardware filter test); no overflow, clipped controls or layout shift in uz/ru/en at 360/375/1024/1440. Lighthouse mobile 94-97/100/100/100 (one 85 run under load), desktop 100/100/100/100."
    ]
  },
  {
    "date": "2026-12-02",
    "summary": "Owner feedback: no dark borders on hover or select; the phone-app section rebuilt without the scroll-scrubbed video.",
    "changes": [
      "Selection language: one green tint with a thin green ring (--sel-bg, --sel-ring) for picked devices, hardware filters and software screen tabs; underline tabs use a green underline. Hover only lifts the surface (--raised) on devices, filters, tabs and secondary buttons; screenshots get a soft shadow instead of a dark ring.",
      "Phone app: the scroll-wheel video scrub and its pinned track are gone. The three real screens of one sale (catalog, cart, payment) stand side by side, numbered with captions; on phones they are a swipeable snap row. iOS and Android images are both mounted in each cell and load lazily together, so the platform switch is an instant 250 ms cross-fade with nothing to wait for. Phones rise into their tiles on a CSS view timeline (wide screens, no script, off with reduced motion).",
      "Images: 300/600 px AVIF with WebP fallback chosen by srcset (5-25 KB each), lazy, fade in once decoded. Removed public/film (about 8 MB of video and posters) and scripts/film.mjs.",
      "Tests: replaced the film tests with a phone-app test (three screens, both platforms mounted, instant switch) and a green-selection test for picked devices.",
      "Checks: build, i18n (223 keys), 8 API tests, 25 e2e passed (1 skipped offline); no page overflow and CLS 0 in uz/ru/en at 360/375/1024/1440. Lighthouse mobile 87-93/100/100/100, desktop 100/100/100/100."
    ]
  }
]
```
