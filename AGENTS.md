# Roofmere website — contributor instructions

## Brand and positioning are locked
Before changing any website page, read [docs/brand/brand-governance.md](docs/brand/brand-governance.md).

Do not change approved slogan, tagline, page hero titles/subtitles, product positioning, target audience, core promises, edition positioning, or other approved strategic language unless the product owner has explicitly approved the exact change **and** a dated decision record has been added under `docs/brand/decisions/`.

Requests for video, UI, layout, CSS, SEO, accessibility, or ordinary content improvements do not authorize brand changes. Preserve existing approved copy verbatim. If the approved baseline is uncertain, ask before changing it. Check diffs before committing.

Supporting explanatory copy, layout, and video presentation can be improved within those constraints. Do not introduce unsupported product claims.

Do not trigger Netlify deployment or modify production databases as part of website-only work.

## Temporary: beta-recruitment links (owner decision, 2026-12-02)
During the beta-tester recruitment, every link from this website to the app's sample family carries `&beta=website`, e.g. `https://roofmere.netlify.app/?sample&beta=website`. With it the app's Home shows **Become a beta tester** and the three-question application, which reaches the owner's inbox tagged `[Website beta]`. Without it, visitors from the homepage cannot apply.

- Applies to every AI contributor (ChatGPT/Codex, Claude) and every page.
- Do not remove or change `beta=website`, and do not add a sample link without it.
- Keep this until the owner announces in Git (an Issue or PR) that recruitment has ended. Then one PR restores plain `?sample` links and deletes this section.
- Links to Local Free (`https://roofmere.netlify.app/` without `?sample`) stay unchanged, so people who already use Local Free can still send ordinary feedback.
