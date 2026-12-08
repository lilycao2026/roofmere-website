# Website analytics (Business Operations Sprint 01, M04)

Free tools only. Nothing here identifies a visitor.

## What is counted, and where to see it
| Question | Where | How |
| --- | --- | --- |
| Visits, pages, traffic sources (referrer), country, device, browser, page speed (Core Web Vitals) | Cloudflare dashboard → Analytics & Logs → **Web Analytics** → roofmere.com | Cloudflare Web Analytics beacon on **every** page (token `08fdf033…`). No cookies. |
| Search queries, impressions, clicks from Google / Bing | Google Search Console, Bing Webmaster Tools | Already verified (`googlee08d…html`, `BingSiteAuth.xml`). |
| **Launch App clicks**, by page and button | In the app's own counts (roofmere-template, M05), grouped by `from=` | Every link to the app carries `from=<page>-<kind>[-n]`. A click is counted only when the app actually opens. |
| Campaigns | Same, grouped by `utm_*` | `assets/app-links.js` keeps `utm_source/medium/campaign/content/term` from the landing URL (this tab only) and adds them to app links. Values must match `[A-Za-z0-9._-]{1,60}`. |

**Until M05 is deployed, the app records nothing**, so Launch App clicks cannot be read yet.

Cloudflare Web Analytics cannot count clicks on its own; that needs paid Zaraz or Workers. It drops query strings, so the `utm_*` tags on the website itself are not visible there.

## Link labels (`from=`)
`home-sample`, `home-free`, `product-sample-1…5`, `product-free-1…2`, `product-export`, `get-started-sample`, `get-started-free`, `ai-export-sample`. A new app link must get its own `from=` label (`<page>-sample` / `-free`; number them if a page has several) and keep `beta=website` on sample links (AGENTS.md).

## Campaign links to use
`https://roofmere.com/?utm_source=reddit&utm_medium=social&utm_campaign=beta-dec` (lowercase, no spaces).

## Leaving out the owner and bots
- **Bots:** Cloudflare Web Analytics already leaves out most automated traffic, because it counts only browsers that run the script.
- **Owner:** nothing on the site can tell the owner apart from anyone else without tracking. Two ways to keep your own visits out:
  - browse roofmere.com with an ad blocker that blocks `static.cloudflareinsights.com`;
  - use a separate browser profile for checking the site, and filter out your own country/device combination in the Web Analytics dashboard.

## Optional, free, in the Cloudflare account (owner action, not code)
The DNS records are **DNS-only** (proxy off), so Cloudflare's own traffic analytics (requests, bots, threats) sees nothing. Turning the proxy on for `roofmere.com` would add those counts and free bot filtering, but it changes how the site is served (GitHub Pages behind Cloudflare: set SSL to *Full*). Do it only as a separate, checked change.
