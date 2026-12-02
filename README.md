# Diana Harnyk – website

Personal website of Diana Harnyk, job-search consultant in Czechia.

**Live:** https://kyryv.github.io/opora-careers/

A static site with nine pages in Czech, English and Ukrainian, built for phone, tablet and desktop. It has no dependencies, cookies or trackers, and the font is self-hosted.

## Edit the text

Each language has its own file in `src/content/`: [`cs.mjs`](src/content/cs.mjs), [`en.mjs`](src/content/en.mjs) and [`uk.mjs`](src/content/uk.mjs). English is the master text. Contact details, page addresses and client reviews are shared and live in [`site.mjs`](src/content/site.mjs).

The three files must have the same fields. If you change one, change all three; the build stops and names the field if they do not match.

Fields marked `TODO` are still missing. While a field is empty, the site leaves that part out; fill it in and the section appears.

| Missing content | Field |
| --- | --- |
| Client reviews (with each client's consent) | `reviews` in `site.mjs` |
| Short background on the home page | `home.aboutBackground` |
| My story | `about.story` |
| Approval process in step 4 | `whatIDo.steps[3].give` |
| When you pay | `pricing.whenYouPay` |
| Registration, terms of service, consumer dispute body | `legal.rows` |
| Cookies and analytics, your rights | `privacy.rows` |

## Run it locally

Needs Node.js 20 or newer.

```sh
npm start
```

Then open http://localhost:4173.

## Publish

Every push to `main` builds the site and publishes it to GitHub Pages.

To use another address, change `site.url` in `src/content/site.mjs` and set the custom domain in the repository's Pages settings.

## Files

- `src/content/` – all text, one file per language
- `src/assets/` – styles, script, images, fonts
- `build.mjs` – page templates; writes `dist/`
- `serve.mjs` – local preview server

Montserrat is licensed under the [SIL Open Font License](src/assets/fonts/OFL.txt).
