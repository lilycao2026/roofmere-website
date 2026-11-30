# Bing Webmaster Tools and IndexNow — implementation plan

Status: **Proposal**. Nothing here is implemented or authorized until the owner approves each step marked *Owner*.
Date: 2026-11-30 (America/Los_Angeles). Follows PR #47 (structured data and `llms.txt`).

## Why
- **Confirmed (owner, Google Search Console):** the homepage and `product.html` are indexed by Google and were crawled successfully on 2026-11-28.
- **Confirmed (review of PR #47, 2026-11-30):** roofmere.com has no access barrier. DNS points to GitHub Pages. Redirects from `http://` and `www.` are a single 301. robots.txt allows every crawler. 13 crawler user-agents (OAI-SearchBot, ChatGPT-User, GPTBot, Googlebot, Bingbot, ClaudeBot, PerplexityBot and others) got 200 on `/`, `/product.html`, `/robots.txt` and `/sitemap.xml`.
- **Confirmed:** the site has no Bing Webmaster Tools verification (no `BingSiteAuth.xml`, no `msvalidate.01` meta tag) and no IndexNow key file.
- **Confirmed limitation:** GitHub Pages provides no access logs, so we cannot see whether Bingbot, OAI-SearchBot or ChatGPT-User ever requested a page. Bing Webmaster Tools crawl reports are the only first-party crawl evidence we can get for Bing.
- **Hypothesis:** ChatGPT search and Microsoft Copilot rely partly on Bing's index, so a page that Bing has not indexed is hard for them to discover or cite. This has not been verified for roofmere.com.

## Steps

| # | Step | Who | How |
| --- | --- | --- | --- |
| 1 | Sign in to Bing Webmaster Tools and add `https://roofmere.com/` | **Owner** (Microsoft account) | Choose "Import from Google Search Console". This verifies the site and imports the sitemap with no file or DNS change. |
| 1a | *Only if import is not used:* verify ownership | **Owner** picks the method; Claude can add the file | Either commit the `BingSiteAuth.xml` file Bing provides (website PR, no copy change), add an `msvalidate.01` meta tag, or add a DNS CNAME at Cloudflare (**Owner**, registrar login). |
| 2 | Submit `https://roofmere.com/sitemap.xml` | **Owner** (in Bing Webmaster Tools) | Skip if step 1 imported it. |
| 3 | Request indexing of `/` and `/product.html` with URL Inspection, then URL Submission | **Owner** | Manual, within Bing's daily quota. |
| 4 | Create an IndexNow key | Claude | A random 32-character hex string. It is public by design (it is published at the key URL), so it is not a secret and does not need a GitHub secret. |
| 5 | Publish the key file `https://roofmere.com/<key>.txt` | Claude (website PR) → **Owner** merges | Contains only the key. Add `<key>.txt` to `NOT_PAGES` handling if the sitemap check ever scans `.txt` files (today it scans only `.html`). |
| 6 | GitHub Actions workflow `indexnow.yml` | Claude writes it → **Owner** approves the PR | See "Automation" below. It sends data to an external service, so it needs the owner's explicit approval before merge. |
| 7 | One-time IndexNow submission of all 12 sitemap URLs | Workflow (`workflow_dispatch`) after **Owner** approval | First run, after the key file is live. |
| 8 | (Optional) Bing Webmaster URL Submission API | **Owner** creates the API key in Bing Webmaster Tools and saves it as the repository secret `BING_WEBMASTER_API_KEY` | Only if IndexNow proves insufficient. That key *is* a secret and must never be committed. |

## Automation (GitHub Actions)
Can be automated:
- On push to `main` that changes `**.html`, `sitemap.xml` or `llms.txt`: map the changed files to their canonical URLs (same rule as `scripts/check_sitemap.py`: `index.html` → its directory).
- Wait until GitHub Pages serves the new version (poll each URL until its content matches the commit, with a time limit), then POST once to `https://api.indexnow.org/indexnow` with JSON `{host: "roofmere.com", key, keyLocation: "https://roofmere.com/<key>.txt", urlList}`.
- Treat HTTP 200 or 202 as success. Fail the job on 400, 403 (key not found or not matching), 422 (URLs not on the host) or 429, and print the response. Never retry in a loop.
- Add a weekly scheduled check (alongside `sitemap-health.yml`) that the key file returns 200 with the exact key.
- Only public canonical URLs from the sitemap are ever submitted, never app, licensing, payment or preview URLs.

Cannot be automated (needs the owner's account or approval):
- The Microsoft account sign-in, adding and verifying the site, and sitemap submission in Bing Webmaster Tools (steps 1–3).
- Any DNS change at Cloudflare.
- Creating the optional Bing API key and saving it as a repository secret (step 8).
- Merging the key-file and workflow PRs, because merging to `main` publishes to production on GitHub Pages.

IndexNow is shared with Bing, Yandex, Seznam, Naver and Yep. Google does not use IndexNow; Google Search Console remains the channel for Google.

## Independent verification — when discoverability counts as resolved
Do not mark this resolved until all of these have been observed by a person or a check outside this repository, with the date recorded here:
1. Bing Webmaster Tools URL Inspection shows `/` and `/product.html` as indexed, and its crawl report shows successful Bingbot fetches.
2. A `site:roofmere.com` search on bing.com returns the homepage and the Product page.
3. ChatGPT, with search on, opens `https://roofmere.com/product.html` when given the URL and summarizes its content correctly.
4. A ChatGPT search for "Roofmere household financial organizer" (no URL given) cites roofmere.com.
5. Optional: Microsoft Copilot and Perplexity give the same result as 3–4.

Results 3–5 depend on third-party systems with their own caches and schedules. A miss there after 1–2 pass is a hypothesis to investigate, not proof of a site problem.

## Not in scope
No change to approved marketing copy, product UI, payment, licensing, authentication or private data access. No Netlify project or deploy is involved: the website is on GitHub Pages.
