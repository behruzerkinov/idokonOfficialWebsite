---
name: iDokon
description: "Shop POS software for Uzbekistan: one sale, followed to the last so'm."
colors:
  bg: "#0e120f"
  bg-light: "#eef1ea"
  card: "#171d18"
  card-light: "#ffffff"
  raised: "#232b24"
  raised-light: "#e2e8dd"
  fg: "#eef2ea"
  fg-light: "#0e120f"
  fg-2: "#a9b3a8"
  fg-2-light: "#454f47"
  line: "rgb(238 242 234 / 0.13)"
  line-light: "rgb(14 18 15 / 0.13)"
  control: "#758076"
  control-light: "#7d877e"
  accent: "#2fbf6b"
  accent-light: "#0b7a3e"
  accent-hover: "#4bcb80"
  accent-hover-light: "#096834"
  accent-ink: "#08190f"
  accent-ink-light: "#ffffff"
  stage: "#0c2418"
  on-stage: "#eef6ee"
  on-stage-2: "#a9c4b2"
  stage-accent: "#4fd989"
  stage-accent-hover: "#6ee3a0"
  stage-ink: "#06200f"
  stage-line: "rgb(238 246 238 / 0.16)"
  screen-white: "#ffffff"
  backdrop: "rgb(12 11 10 / 0.55)"
typography:
  display: { fontFamily: "Onest", fontSize: "clamp(2.625rem, 1.1rem + 6.4vw, 6.25rem)", fontWeight: 850, lineHeight: 0.98, letterSpacing: "-0.038em" }
  headline: { fontFamily: "Onest", fontSize: "clamp(2rem, 1.2rem + 2.8vw, 3.5rem)", fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.03em" }
  title: { fontFamily: "Onest", fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)", fontWeight: 700, lineHeight: 1.2 }
  body: { fontFamily: "Onest", fontSize: "16px", fontWeight: 400, lineHeight: 1.6 }
  label: { fontFamily: "Onest", fontSize: "14px", fontWeight: 500, lineHeight: 1.5 }
  caption: { fontFamily: "Onest", fontSize: "12px", fontWeight: 400, lineHeight: 1.4 }
rounded:
  focus: "6px"
  shot: "12px"
  photo: "16px"
  card: "24px"
  pill: "999px"
spacing:
  section: "clamp(4.5rem, 9vw, 8rem)"
  container: "1200px"
  header: "60px"
---

# Design System: iDokon

Source of truth: `src/index.css`. Redesigned on 2026-12-01 from the site's meaning, replacing the CRM look of the same day.

## Concept

**Idea:** one sale, followed to the last so'm. **Anchor:** the owner's line "Savdoni aniq raqamlar bilan boshqaring" and the proverb "Hisobli do‘st ayrilmas", proven by real screens and real prices. **Signature:** scrolling plays one sale (catalogue, cart, payment) on the phone, forwards and backwards. **Motion verb:** the visitor drives it; nothing runs on its own.

## Who did what (one skill per job)

| Skill | Section or job |
|---|---|
| awwwards | concept, page order, opening screen and display type |
| awesome-design-md | token structure, borrowed from its Wise study (heavy near-black display, sage-tinted ground, large radii, pill buttons); the green and font stay iDokon's |
| hallmark | features, business types, popular plan |
| design-taste-frontend | software screens and hardware catalogue: real product images, equal edges |
| clone-site | analysis of the public idokon.uz to check facts (`docs/teardown-idokon.uz.md`) |
| react-bits | the closing line's word-by-word reveal, rebuilt in CSS |
| impeccable | records and design detector |
| jury | independent score |

## Colour

Sage-tinted ground, white cards, near-black text, one green. Contrast (light / dark): text 16.4 / 16.6, secondary text 7.0 / 8.3, text on green 5.4 / 7.6.

**The stage** (`--stage`, deep green, same in both themes) is the hero panel, the phone-app panel, the proverb tile, the popular plan, the call-centre tile, the "other systems" tile, contact and the closing: the dark beats of the page. `.stage-card` re-points the tokens, so components inside need no theme branches. The theme follows the device until the visitor uses the toggle.

## Type

Onest only, self-hosted, variable 400 to 900. The display (850) and headlines (800) carry the page; body stays 400. `font-display: optional`, except Cyrillic (`swap`, preloaded when Russian is saved).

## Shape and layout

**The page is a stack of rounded panels** (`.panels`, `.panel`, radius `--panel-r` up to 44px) on the sage ground with a small gap (`--gap`), under a floating pill navigation. Inside a panel, content sits on **tiles** (`.tile`, the ground colour one step back, radius `--tile-r`). Every panel opens with `.panel-head`: the title on the left, the lead foot-aligned on the right (stacked on phones).

Order and layout (rebuilt 2026-12-01):

1. Hero: a stage panel, centred statement, actions, three claim pills, then the till screenshot rising out of the panel's lower edge with the phone beside it.
2. Partners: a caption cell and one cell per company.
3. Features: a bento (till speed as the big tile with the till screen bleeding off its corner; setup with its verified minute count set huge; cashiers; reports; the proverb on the stage; shop formats across the foot).
4. Software: the four screens behind a vertical tab list (horizontal on phones), four points as tiles under it.
5. Phone app: a stage panel; the three real screens of one sale (catalog, cart, payment) side by side, each numbered with its caption; a swipeable row on phones. iOS and Android are both mounted in each cell, so switching is an instant cross-fade.
6. Integrations: five logo cells (logo, kind, what it does), the three terms of moving over and the "other systems" tile.
7. Plans: period tabs, Start and Standart on tiles, Premium wider and on the stage.
8. Hardware: category filters, a cell grid, and the total printed as a till receipt (picked lines, dashed rules, torn foot) in a sticky side column.
9. Start and support: the three real steps as numbered tiles, then training and the call centre (stage) side by side.
10. Course: pitch beside the course screens on a tile.
11. FAQ beside contact (contact on the stage), then the closing panel and a plain footer.

## Motion

Phones rising into their tiles (CSS view timeline, wide screens), digit roll, tab cross-fade, closing-word reveal (CSS view timeline), dialog fade, FAQ height, image fade, mobile call bar. Everything is visible and still under reduced motion. Runtime dependencies stay react and react-dom.

## Do and don't

- Do show real screens, real hardware and real prices only.
- Do keep green for actions, the headline's key phrase and status.
- Don't add a second typeface, eyebrow labels or card shadows. Keep the stage for the dark beats listed above.
- Don't scrub video with the scroll wheel or pin sections; motion rides the compositor (CSS view timelines) and never holds the page.

## Selection

One selection language: a green tint (`--sel-bg`) with a thin green ring (`--sel-ring`), used by picked devices, hardware filters and the software screen tabs; underline tabs use a green underline. Hover only lifts the surface (`--raised`); no dark borders on hover or select.
