# Chen-En Fan — Personal Portfolio

Bilingual static portfolio for 范振恩 / Chen-En Fan. Built with semantic HTML, CSS and a small progressive-enhancement script. No framework, tracking, or API keys required.

## Edit and build

- `content.mjs`: project descriptions, awards, credentials and experience.
- `documents.mjs`: verified competition-to-document mapping, original titles and source credits.
- `wordcloud.mjs`: editable bilingual word cloud built with SVG typography, based on Fan's portfolio and experience.
- `docs/` contains eight original team PDFs matched to six competitions and the two-page BUILDMODE certificate PDF.
- `build.mjs`: bilingual page templates. Run `node build.mjs` from this folder after editing content.
- `style.css`: responsive layout and print styles.
- `app.js`: mobile navigation, project/award filters and résumé printing.
- `assets/`: selected portraits, event photos and prototype screenshots from the supplied portfolio.

The homepage and About page use five original studio photographs exported at 1920 × 2880 or 2880 × 1920 (JPEG quality 94). The About page also shows the Logitech and student association photos.

Each competition with a verified photo has its own bilingual `competition-*.html` pages. The competition index and project pages link to these pages. Only the individual competition pages embed event photos or the award certificate. All of these pages and files remain publicly accessible by URL. To add a new event photo, give it a stable `competition` slug in `eventPhotos` and map the exact event name in `awardPhotos`. Rebuild both languages with `node build.mjs`.

Serve this folder with any local static server, for example `python -m http.server 4173`, and open `http://localhost:4173/`.

## GitHub Pages

Publish the `main` branch from the repository root. `.nojekyll` keeps the static files unchanged. The expected site address is `https://bear0824.github.io/hi-im-chenen/`.

## Content notes

- National Chung Cheng University is clearly listed as planned study beginning August 2027, not current enrollment.
- Project prototypes and proposals are distinguished from deployed products, certifications and validated outcomes.
- The source application PDF, transcript, student identifiers, telephone number and Instagram handle are not included.
- External demos belong to their respective project teams and may change over time.
- Shared team proposals were copied from Lulu’s public portfolio at the owner’s request, after checking project identity against the owner’s portfolio, named team members and local project records. Document links appear only under the matching competition; deck, outline and report labels retain their distinct meanings.
- Chinese competition titles follow the supplied résumé; English titles are descriptive translations.
- Source documents give conflicting years for the fintech micro-program presentation. This item is not added to the dated awards list pending clarification.

© 2026 Chen-En Fan. Personal photographs and project materials are not licensed for reuse.
