# Chen-En Fan — Personal Portfolio

Bilingual static portfolio for 范振恩 / Chen-En Fan. Built with semantic HTML, CSS and a small progressive-enhancement script. No framework, tracking, or API keys required.

## Edit and build

- `content.mjs`: project descriptions, awards, credentials and experience.
- `documents.mjs` maps the original team documents and their titles to the relevant competitions.
- `wordcloud.mjs`: editable bilingual word cloud built with SVG typography, based on Fan's portfolio and experience.
- `docs/` contains ten original team proposals, decks and reports, the two-page BUILDMODE certificate PDF, and separate creative and implementation track certificates for Team TapAble. The NICE, Hotai and LINE certificates use the original JPEGs in `assets/`.
- `build.mjs`: bilingual page templates. Run `node build.mjs` from this folder after editing content.
- `style.css`: responsive layout and print styles.
- `app.js`: mobile navigation, project/award filters and résumé printing.
- `assets/`: selected portraits, event photos and prototype screenshots from the supplied portfolio.

The homepage and About page use five original studio photographs exported at 1920 × 2880 or 2880 × 1920 (JPEG quality 94). The About page also shows the Logitech and student association photos.

Each competition with a verified photo or certificate has its own bilingual `competition-*.html` pages. Only the individual competition pages embed competition photos or certificates. These pages and their files are publicly accessible by URL. Map the exact event title to its files in `awardPhotos` or `awardCertificates`, use the same competition slug for both and rebuild with `node build.mjs`.

Serve this folder with any local static server, for example `python -m http.server 4173`, and open `http://localhost:4173/`.

## GitHub Pages

Publish the `main` branch from the repository root. `.nojekyll` keeps the static files unchanged. The expected site address is `https://bear0824.github.io/hi-im-chenen/`.

## Content notes

- National Chung Cheng University is clearly listed as planned study beginning August 2027, not current enrollment.
- Project prototypes and proposals are distinguished from deployed products, certifications and validated outcomes.
- The source application PDF, transcript, student identifiers, telephone number and Instagram handle are not included.
- External demos belong to their respective project teams and may change over time.
- Shared team proposals are linked from their matching competitions. The original files retain all contributor names.
- Chinese competition titles follow the supplied résumé; English titles are descriptive translations.
- Source documents give conflicting years for the fintech micro-program presentation. This item is not added to the dated awards list pending clarification.

© 2026 Chen-En Fan. Personal photographs and project materials are not licensed for reuse.
