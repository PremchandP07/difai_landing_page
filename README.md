# DifAi — Legal Tech Landing Page

Landing page for **DifAi** (*A product by Sirah Digitals*), practice management built for Indian advocates in a pure matte black (`#0A0A0A`) high-contrast monochrome aesthetic.

## Highlights

- **Architectural Court Blueprint & Balanced Scales**: Full-width SVG blueprint background with classical pediment gap framing the Sirah Arrow emblem and subtle cursor-responsive balance beam.
- **Official DifAi Identity**: Geometric shield monogram featuring a negative-space **D** and **8-point star**, paired with `A PRODUCT BY SIRAH DIGITALS`.
- **Active Legal Drafting Workflow**: Interactive hero matter deck featuring:
  - Criminal Bail Application (`Sec 438 CrPC` / `BNSS §482`) — *State vs. Ramesh Kumar*
  - Civil Writ Petition (`Article 226`) — *K. Srinivasan vs. State of Tamil Nadu*
  - Notice of Motion (`Interim Relief`) — *M/S Sterling Infra vs. Union of India*
- **Interactive Drafting Studio (`#drafting`)**: Indian-format pleading preview with CrPC + BNSS statute toggle, inline clause insertion, copy-to-clipboard, and print-ready PDF stylesheet.
- **Cases & Cause List (`#cases`)**: Searchable, forum-filterable docket table with live brief inspector.
- **The Chamber (`#chamber`)**: Bento overview of roles & redline review, morning board alerts, GST-ready fee ledger (`SAC 9982`), and encrypted vault architecture.
- **Pricing (`#pricing`) & FAQ (`#faq`)**: Monthly/annual billing toggle starting at **₹699/month + GST**, smooth accordion FAQ, and accessible modals for *Sign in*, *Get Started*, and *Book Live Demo*.

## Tech Stack

Zero-build static site — works directly by opening `index.html` or deploying on GitHub Pages, Vercel, or Netlify:

- `index.html` — Semantic HTML5 structure and SVG architectural assets
- `style.css` — Self-contained monochrome design system, responsive layout, and print stylesheet
- `app.js` — Interactive drafting studio, case ledger filtering, billing toggle, FAQ accordion, and modals

## Local Preview

Open `index.html` in any modern browser, or serve locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
