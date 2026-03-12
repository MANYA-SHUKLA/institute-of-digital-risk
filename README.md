# Institute of Digital Risk (IDR) — Brand & Homepage

Deliverables for the IDR brand and single-page website.

## 1. Logo

- **`assets/logo-icon-only.svg`** — Icon-only variant (cube mark). Use for favicon and mobile header.
- **`assets/logo-full.svg`** — Icon + “Institute of Digital Risk” wordmark.

Design rationale: see **`LOGO-DESIGN-NOTE.md`**.

To get PNGs: open the SVGs in a browser or design tool and export at 2× (e.g. 128×128 for favicon, 400px width for full logo).

## 2. Homepage

- **`index.html`** — Semantic HTML5, all required sections.
- **`styles.css`** — Responsive layout (Flexbox/Grid), sticky nav, hover states, no frameworks.
- **`script.js`** — Smooth scroll, mobile menu toggle, form placeholder handling.

### Run locally

Open `index.html` in a browser, or use a local server:

```bash
cd institute-of-digital-risk
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

### Sections

1. **Hero** — Headline, subheading, “Explore Programs” and “Hire Talent” CTAs.
2. **About IDR** — Industry-led institute, academic partnership, real-world focus.
3. **Our Model** — Train → Hire → Innovate → Deploy pipeline + three pillars (Academy, Innovation & Incubation, Advisory).
4. **Who We Serve** — Students, early-career professionals, practitioners in FS and critical infrastructure.
5. **Contact** — Name, email, message form + placeholder email link.

### Tech

- Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`).
- Responsive: breakpoints for mobile (icon-only logo, hamburger menu) and desktop.
- Sticky navigation with smooth scrolling to sections.
- Google Font: Outfit. Colours: orange `#E85D04`, black `#1a1a1a`, white.
- Accessible contrast and focus styles; basic hover states on buttons and nav links.

By - MANYA SHUKLA 2026