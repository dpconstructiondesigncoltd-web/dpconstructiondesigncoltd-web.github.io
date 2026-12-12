# DP Construction Design — Landing Page

Design studio style landing page for DAI PHONG CONSTRUCTION DESIGN COMPANY LIMITED, using editorial typography, a cobalt accent and a short design philosophy section. No individual apps or store links are shown.

- Website: https://dpconstructiondesign.click/
- Privacy Policy: https://sites.google.com/view/dp-construction-ltd
- Support: dpconstructiondesign.co.ltd@gmail.com

## Structure

- `index.html`: company introduction, design philosophy, contact and privacy links.
- `public/styles.css`: responsive styles, keyboard focus and reduced-motion support.
- `public/assets/favicon.svg`: DP lettermark favicon.
- `app-ads.txt`: advertising authorization records; keep its existing URL and contents when changing the site.
- `robots.txt` and `sitemap.xml`: crawler discovery.

No build step, runtime packages, client scripts, analytics or third-party fonts are required. Serve this directory with a static web server, for example `python -m http.server 8000`.

## Verification

Run `node scripts/verify-site.mjs` with Node.js 22+ and Chrome installed. The check launches an isolated headless browser and verifies reflow at 320, 375, 720, 768 and 1440px, absence of product information/artwork/store links, privacy/email destinations, skip navigation, keyboard focus and network errors. It saves screenshots and a JSON report under `outputs/website-review-2026-12-12/`.

Set `CHROME_PATH` if Chrome is installed outside the default Windows location. To check a deployment instead, run `node scripts/verify-site.mjs https://dpconstructiondesign.click/`.

The 720px check covers the available CSS width of a 1440px desktop at 200% zoom; it does not replace testing with physical devices or assistive technologies.

## Deployment

Pushing `main` runs the existing GitHub Pages deployment workflow. Verify the homepage, contact/privacy links and unchanged `/app-ads.txt` after a release.
