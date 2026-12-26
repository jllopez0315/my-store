# Elite Research Science (eliteresearchscience.com)

Jose Lopez's documentation site for Elite Research Labs. Plain HTML, CSS and JavaScript. No frameworks, no build step.

## Pages
- index.html (home), lab-reports.html (lab report lookup), reading-lab-reports.html (how to read a COA), research-use-only.html, about.html
- site.js: shared header, footer and SITE settings (store link, contact email, showShopLink)
- styles.css: colors and fonts matching eliteresearchlabss.com (navy, blue #1f7aff, Marcellus and Jost)

## Lab report lookup
lab-reports.html loads settings.js and data.js straight from https://eliteresearchlabss.com and lists its COAS. Reports added to the store appear here automatically. Nothing to edit here when a report is added.

## Rules (non-negotiable)
- No pages about individual compounds: no descriptions of what a compound does, no mechanisms, no benefits.
- No dosing, amounts, schedules, cycles, reconstitution, injection, handling, or usage content of any kind. No calculators.
- Keep the research-use-only footer on every page.
- Keep noindex and robots.txt as they are unless Jose says otherwise.
- Same writing style as the store: short plain sentences, no emojis, no hype, no exclamation points, no em dashes, say "we".

## Publishing
Folder science/ in the jllopez0315/my-store repo, its own Cloudflare Pages project (root directory science) watching main, custom domain eliteresearchscience.com. Never publish without Jose saying "publish".
