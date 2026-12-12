# DP Construction Design — Mobile Apps & Games

Static product website for DAI PHONG CONSTRUCTION DESIGN COMPANY LIMITED.

- Website: https://dpconstructiondesign.click/
- Privacy Policy: https://sites.google.com/view/dp-construction-ltd
- Support: dpconstructiondesign.co.ltd@gmail.com

## Structure

- `index.html`: product collection, company introduction, support and privacy links.
- `public/styles.css`: responsive styles, keyboard focus and reduced-motion support.
- `public/assets/`: local product artwork and icons from the corresponding official Google Play listings.
- `app-ads.txt`: advertising authorization records; keep its existing URL and contents when changing the site.
- `robots.txt` and `sitemap.xml`: crawler discovery.

No build step, runtime packages, client scripts, analytics or third-party fonts are required. Serve this directory with a static web server, for example `python -m http.server 8000`.

## Verification

Run `node scripts/verify-site.mjs` with Node.js 22+ and Chrome installed. The check launches an isolated headless browser and verifies reflow at 320, 375, 720, 768 and 1440px, image loading, anchor navigation, FAQ behavior, store/privacy/email destinations, keyboard focus and network errors. It saves screenshots and a JSON report under `outputs/website-review-2026-12-12/`.

Set `CHROME_PATH` if Chrome is installed outside the default Windows location. To check a deployment instead, run `node scripts/verify-site.mjs https://dpconstructiondesign.click/`.

The 720px check covers the available CSS width of a 1440px desktop at 200% zoom; it does not replace testing with physical devices or assistive technologies.

## Artwork sources

The two showcased products and their artwork were verified against these official listings:

- [Fidget Trade: Dumpling Fun](https://play.google.com/store/apps/details?id=com.fidgettrade.dumplingfun)
- [Game Emulator - Classic Play](https://play.google.com/store/apps/details?id=com.retro.gba.emulator.classic.gamuclassic.gbalite)

`scripts/fetch-store-assets.py` records the exact public artwork URLs and can refresh the local WebP files; this optional maintenance script requires Python and Pillow. Review refreshed artwork before committing it. Artwork is presented as store promotional material, not as independently verified gameplay captures.

## Deployment

Pushing `main` runs the existing GitHub Pages deployment workflow. Verify the homepage, assets, store/privacy links and unchanged `/app-ads.txt` after a release.
