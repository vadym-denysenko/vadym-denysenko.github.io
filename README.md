# vadym-denysenko.github.io

Personal website built as a static, Apple-inspired bento-grid site (vanilla HTML, CSS, and JavaScript) hosted on GitHub Pages.

## Structure

- `index.html`: Main bento-grid showcase, Resume Timeline modal, and Google Analytics (`G-VB4SS1134K`).
- `contact.html`: Minimal standalone contact form (Formspree) with a `← Back` link and theme toggle.
- `style.css`: Design tokens, Light/Dark gray-scale theme variables, 4 column bento grid, modal styles, and responsive breakpoints.
- `script.js`: Light/Dark theme persistence (`localStorage` + `prefers-color-scheme` default on load) and Resume Timeline modal controls (`×`, backdrop click, `Escape`).
- `images/`: Profile photo, UW `W` logo (`uw-w.png`), and web-optimized travel JPEGs (`images/travel/`).
- `Vadym_Denysenko_Resume.pdf`: Target file for the **Download Resume** button inside the timeline modal (drop latest PDF in repo root).

## Features & Responsive Behavior

- **Desktop (`> 920px`)**: 4-column asymmetric bento grid (`grid-auto-rows: 212px`) with `2×1` cards (Experience, Full Stack, Maui Sunset), `1×2` portrait photo cards (Maui Hike, Prague), and `1×1` action/info tiles (Bio, LinkedIn, Resume & Timeline, Get in Touch, UW, Outside Work).
- **Tablet (`<= 920px`) & Mobile (`<= 560px`)**: Collapses to 2 columns on tablet and 1 column on phones. Uses CSS `order` inside `@media (max-width: 920px)` so **all professional cards appear first** (Bio → Experience → Resume & Timeline → Full Stack → University of Washington → Connect on LinkedIn → Get in Touch), followed by **personal & travel** (Outside Work → Haleakalā, Maui → Maui Sunset → Prague).
- **Light & Dark Mode**: Apple-style Sun/Moon segmented toggle (`[data-theme="dark"]` uses elevated dark grays `#1c1c1e` / `#2c2c2e` / `#3a3a3c` rather than pure black). Defaults to the device's `prefers-color-scheme` on initial load until manually toggled.
- **Photo Framing**: `.photo-sunset img` uses `object-position: center 22%` + slight counter-clockwise rotation to level the horizon while keeping both sunset sky and sea turtles visible; `.photo-prague img` uses `object-position: center 72%` to center the subject.

## Local Development

```bash
python3 -m http.server 8000
```

> **Note for edits:** `index.html` and `contact.html` use cache-busting query strings (`style.css?v=...`, `script.js?v=...`). Bump the version parameter when making CSS/JS changes.
