---
name: iDokon
description: Shop POS software for Uzbekistan, presented in a calm, data-first CRM register.
colors:
  bg: "#121212"
  bg-light: "#ffffff"
  surface: "#1a1a1a"
  surface-light: "#ffffff"
  muted: "#242424"
  muted-light: "#f2f2f2"
  fg: "#f2f2f2"
  fg-light: "#222222"
  fg-2: "#ababab"
  fg-2-light: "#636363"
  line: "#333333"
  line-light: "#dddddd"
  control: "#767676"
  control-light: "#8a8a8a"
  accent: "#2fbf6b"
  accent-light: "#0b7a3e"
  accent-hover: "#4bcb80"
  accent-hover-light: "#096834"
  accent-ink: "#08190f"
  accent-ink-light: "#ffffff"
  screen-white: "#ffffff"
  backdrop: "rgb(12 11 10 / 0.55)"
typography:
  display: { fontFamily: "Onest", fontSize: "clamp(2.125rem, 1.35rem + 3.3vw, 3.5rem)", fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.03em" }
  headline: { fontFamily: "Onest", fontSize: "clamp(1.625rem, 1.25rem + 1.5vw, 2.25rem)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em" }
  title: { fontFamily: "Onest", fontSize: "clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem)", fontWeight: 600, lineHeight: 1.3 }
  menu: { fontFamily: "Onest", fontSize: "18px", fontWeight: 500 }
  body: { fontFamily: "Onest", fontSize: "16px", fontWeight: 400, lineHeight: 1.6 }
  list: { fontFamily: "Onest", fontSize: "15px", fontWeight: 400, lineHeight: 1.5 }
  label: { fontFamily: "Onest", fontSize: "14px", fontWeight: 500, lineHeight: 1.5 }
  caption: { fontFamily: "Onest", fontSize: "12px", fontWeight: 400, lineHeight: 1.4 }
rounded:
  focus: "6px"
  sm: "8px"
  md: "12px"
  card: "16px"
  pill: "999px"
spacing:
  section: "clamp(4rem, 8vw, 6.5rem)"
  container: "1200px"
  header: "60px"
---

# Design System: iDokon

Reference: the owner's screenshot of the Airbnb host calendar (2026-12-01). We take its structure and restraint, not its brand, colour or font. Source of truth: `src/index.css`.

## Direction

A calm, data-first work tool. White (or near-black) surfaces, strong text, thin lines, large clear figures. The interface stays quiet so that names and money are what you read. It replaced the Tashkent Metro design (line-map navigation, Unbounded, till digits, cobalt tile hall).

## Theme

- Follows the device by default, including live changes. The one toggle stores the visitor's own choice (`idokon_theme`).
- `index.html` sets the `dark` class before paint; colours are declared once with `light-dark()`. No palette editor.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#ffffff` | `#121212` | page |
| `--card` | `#ffffff` | `#1a1a1a` | cards, fields |
| `--raised` | `#f2f2f2` | `#242424` | hover |
| `--fg` | `#222222` | `#f2f2f2` | text, selection outline, active tab, focus ring |
| `--fg-2` | `#636363` | `#ababab` | secondary text |
| `--line` | `#dddddd` | `#333333` | hairlines |
| `--control` | `#8a8a8a` | `#767676` | field borders |
| `--accent` | `#0b7a3e` | `#2fbf6b` | main action, chips, links |

Contrast (light / dark): text 15.9 / 16.7; secondary text 6.0 / 8.2; text on green 5.4 / 7.6; field border 3.5 / 3.8.

Selection (highlighted plan, picked device, active tab) is drawn in `--fg`, not green. White (`--screen-white`) sits only behind product screenshots and hardware photos.

## Type

Onest only, self-hosted (latin, latin-ext, cyrillic). `font-display: optional`, except Cyrillic: `swap`, preloaded when Russian is saved. Weights 400, 500, 600. No second typeface. Rolling totals and prices use tabular digits.

## Space and shape

4px base. Radius: 8px buttons and fields, 12px screenshots and the picked cell, 16px cards and dialogs, full pill for secondary buttons and chips. Sections are separated by a hairline, not by background bands. No shadows on page content; only menus, dialogs and phone images float.

## Components

- **Top bar:** 60px, plain links, the current section underlined 2px in `--fg`. The phone menu is ruled rows.
- **Buttons:** primary is green with 8px corners, secondary is a hairline pill; 44px tall (36px small).
- **Underline tabs** (`.segmented` / `.seg`): billing periods, software screens, phone platform.
- **Cell grid** (`.cells` / `.cell`): the hardware catalogue, 2 columns on phones and 3 from 640px, shared hairlines; a picked cell gets a 2px `--fg` outline.
- **Side panel:** the running hardware total, sticky beside the grid from 1024px, below it on phones.
- **Cards:** hairline, 16px. The popular plan has a 2px `--fg` outline and a green chip.
- **Fields:** 48px, `--control` border, 2px `--fg` on focus.
- **Motion:** unchanged: number roll, tab cross-fade, dialog fade, FAQ height, image fade, mobile call bar. Reduced motion collapses all of it.

## Do and don't

- Do keep green for actions, links and status chips.
- Do draw selection in `--fg`.
- Don't add a second typeface or weights above 600.
- Don't add eyebrow labels above headings, coloured section bands or card shadows.
