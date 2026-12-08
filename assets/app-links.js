/* Roofmere — campaign tags on links to the app (Business Operations Sprint 01, M04).
 * Each link to https://roofmere.netlify.app already says which page and button it is (from=…).
 * If the visitor arrived with campaign tags (utm_source, utm_medium, utm_campaign, utm_content,
 * utm_term), they are kept for this tab only (sessionStorage) and added to every app link, so the
 * app can tell which campaign led to a visit. Nothing else: no cookie, no identifier, no request.
 */
(() => {
  "use strict";
  const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const OK = /^[A-Za-z0-9._-]{1,60}$/;
  const STORE = "roofmere-campaign";
  let tags = {};
  try { tags = JSON.parse(sessionStorage.getItem(STORE) || "{}") || {}; } catch (_) { tags = {}; }
  const here = new URLSearchParams(location.search);
  const arrived = {};
  for (const k of KEYS) { const v = here.get(k); if (v && OK.test(v)) arrived[k] = v; }
  if (Object.keys(arrived).length) { tags = arrived; try { sessionStorage.setItem(STORE, JSON.stringify(tags)); } catch (_) {} }
  const keep = Object.entries(tags).filter(([k, v]) => KEYS.includes(k) && typeof v === "string" && OK.test(v));
  if (!keep.length) return;
  for (const a of document.querySelectorAll('a[href^="https://roofmere.netlify.app/"]')) {
    const url = new URL(a.href);
    if (url.pathname !== "/") continue; // only links that open the app, not its privacy page
    for (const [k, v] of keep) if (!url.searchParams.has(k)) url.searchParams.set(k, v);
    // URLSearchParams writes "?sample=&beta=…"; keep the app's bare "?sample" form.
    a.href = url.toString().replace(/([?&])sample=(&|$)/, "$1sample$2");
  }
})();
