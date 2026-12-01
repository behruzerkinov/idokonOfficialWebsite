# iDokon CRM design system (proposal)

Status: waiting for the owner's approval. The live site still follows the root `DESIGN.md`; when this is applied, this file replaces it.

Reference: the owner's screenshot of the Airbnb host calendar. We take its structure and restraint, not its brand, colour or font.

Source of truth: `crm.css` (tokens and components). Specimen: `preview.html`.

## Direction

A calm, data-first work tool. White (or near-black) surfaces, strong text, thin lines, large clear figures. The interface stays quiet so that names and money are what you read.

## Theme

- Follows the device by default (`color-scheme: light dark` + `light-dark()`).
- One toggle. A visitor's own choice sets `data-theme` on `<html>`. No palette editor.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#ffffff` | `#121212` | page |
| `--surface` | `#ffffff` | `#1a1a1a` | cards, fields |
| `--muted` | `#f2f2f2` | `#242424` | hover, neutral chip |
| `--fg` | `#222222` | `#f2f2f2` | text, selection outline, active tab |
| `--fg-2` | `#636363` | `#ababab` | secondary text |
| `--line` | `#dddddd` | `#333333` | decorative hairlines |
| `--control` | `#8a8a8a` | `#767676` | field borders, switch off |
| `--accent` | `#0b7a3e` | `#2fbf6b` | main action, status |

Contrast (light / dark): text 15.9 / 16.7; secondary text 6.0 / 8.2 (on muted 5.4 / 6.8); text on green 5.4 / 7.6; control border 3.5 / 3.8.

Selection is drawn in `--fg`, not green: a 2px dark outline, as in the reference.

## Type

Onest only, self-hosted (latin, latin-ext, cyrillic). Weights 400, 500, 600.

| Role | Size | Weight |
|---|---|---|
| Title | 26–32px | 600 |
| Heading | 22px | 600 |
| Subheading | 18px | 600 |
| Body | 16px | 400 |
| Label | 14px | 400 or 500 |
| Caption | 12px | 400 |
| Figure (key price) | 28–36px | 600 |

Money uses the same family. Totals that change in place use tabular digits; standalone prices stay proportional. No second typeface.

## Space and shape

4px base: 4, 8, 12, 16, 24, 32, 48, 64. Radius: 8px buttons and fields, 12px selected cell, 16px cards, full pill for secondary buttons and chips. No shadows on cards.

## Components

Top bar with underline tabs · green primary button · pill secondary button · underlined text button · card (selected = 2px `--fg` outline) · cell grid with shared hairlines (name on top, price at the foot) · underline tabs for periods · native checkbox switch · fields with visible error text · status chip.

## On the marketing site

- The work-tool layout (main grid plus settings panel) fits hardware and pricing. The hero keeps real product screenshots.
- Replaced: Unbounded, the till digit font, the line-map navigation and the cobalt tile hall.
- Unchanged: copy, features, prices and every rule in `CLAUDE.md`.
