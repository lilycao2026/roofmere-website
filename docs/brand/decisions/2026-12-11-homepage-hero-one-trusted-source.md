# Homepage hero: "Your entire financial picture. One trusted source."

Date: 2026-12-11 (America/Los_Angeles)
Owner: product owner
Status: Approved exact wording — the owner supplied the copy and scope below in chat on 2026-12-11. Not deployed; publishing (merge to `main`) waits for the owner's review of the desktop and phone previews.

## Why

- Traffic data (Cloudflare Web Analytics, 2026-11-12 to 2026-12-11) shows almost every visitor sees only the homepage and leaves.
- The owner's positioning: Roofmere is the household's single source of financial truth. It reduces the mental load of finding and re-organizing finances, and lets the user give AI reusable, user-controlled context. No bank connection and privacy are competitive advantages that support this, not the positioning itself. Net worth tracking and export are features, not the whole positioning.
- Rejected alternatives (Claude proposals, 2026-12-11): "Track your household net worth — without linking your bank" (makes a supporting advantage the headline); "Organize once…" (weak differentiation); "Your household's single source of financial truth" (accurate but abstract); "Enter it once. Export it anytime." (wrongly suggests data never needs updating, and narrows the value to input/export); "Stop re-organizing your finances…" (no long-term value).

## Exact copy

| Element | Old | New |
| --- | --- | --- |
| Headline | Your household finances, all in one clear view. | Your entire financial picture. One trusted source. |
| Subheadline (desktop description; phone intro above the sample card) | Start with a screenshot, a supported file, or a few manual entries. … (shown twice on phones) | Organize your household finances in one place, reduce the mental load, and give AI the context it needs to help you make informed decisions. (shown once on each device) |
| Privacy line | Your financial data stays on your device or in your own cloud, not on our servers. | No bank connections required. Your data stays under your control. |
| Primary button | Explore sample data → | Start Free (opens Local Free, as "Open Local Free →" does; tracked as `from=home-hero-free`) |
| Second button | See How It Works | Explore Sample Data → (unchanged link, `from=home-sample`) |
| Text link | — | See How It Works (unchanged link) |
| Eyebrow, slogan, phone line "Life changes. Know where you stand.", sample notes | — | unchanged |

## Layout (no new components)

- Desktop: copy on the left, the existing sample "Household Overview" card on the right.
- Phone: existing card kept; the duplicate sentence removed.
- Technical sections "Where your data lives" and "Your data. Your infrastructure." moved below the FAQ. Privacy and data-ownership statements stay in "Private by design". The setup note now says the storage guidance is "below".
- Brand colours and the rest of the site unchanged. Sharing metadata (decision 2026-10-29) unchanged.

## Affected files

`index.html`, `docs/brand/brand-governance.md` (current approved reference).
