# ScaleCraft website

Bilingual site for ScaleCraft: custom software, AI automation and marketing.
Italian is the main language (`/`), English is at `/en/`.

## Edit

| To change | Edit | Then run |
|---|---|---|
| Home page text, links, email, phone | `src/content.mjs` | `node build.mjs` |
| System pages (`/sistemi/...`, `/en/systems/...`) | `src/systems.mjs` | `node build.mjs` |
| Page structure | `src/template.mjs` | `node build.mjs` |
| Styles, small interactions | `assets/site.css`, `assets/site.js` | nothing |
| The 3D logo scenes | `src/stage.js` | `npm install`, then `npm run stage` |

`index.html` and `en/index.html` are generated. Do not edit them by hand.

## Preview

The 3D scenes need a web server (opening the file directly shows the version without 3D):

    npx serve .

## Deploy

Vercel publishes the `main` branch automatically. The built files are committed, so run `node build.mjs` before pushing.
Live at `https://scalecraft-website-sepia.vercel.app`. When `scalecraftagency.com` points here, change `SITE` in `src/content.mjs` and rebuild.

## Booking

Every button goes to `https://cal.com/scale-craft/15min`.
In Cal.com, set Event > Advanced > Redirect on booking to `https://scalecraft-website-sepia.vercel.app/thank-you.html` (Italian and English on one page).

## Notes

- With reduced motion, no WebGL2 or no JavaScript, the scenes become normal sections and all text stays visible.
- The Inter font is self-hosted. The site sets no cookies and loads nothing from other domains.
- Product screens in `assets/img` are the systems' own screens, in English, with sample data.
