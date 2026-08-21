# Stage 1 — Chrome extension release audit

**Date:** 2026-08-18  
**Package:** `store/save-to-intertexe-1.0.0-store.zip`  
**Verdict:** **Conditional go** — architecture meets launch conditions; capture live 1280×800 screenshots in Chrome, fill trader street address/phone, then submit.

This was a release audit, not an architecture rewrite.

## Launch conditions

| Condition | Result | Evidence |
| --- | --- | --- |
| Detect clothing product page | **Pass** | JSON-LD Product, `og:type=product`, or price. Popup explains when undetected and disables TX MATCH. |
| Identify / extract enough to analyze | **Pass** | Title, image, brand, price, SKU, canonical URL, composition text. Server enrichment remains authoritative after TX MATCH. |
| Show composition without copy/paste | **Pass (fixed this audit)** | Popup shows composition on open, including signed-out. Tightened regex so “15% off” is not treated as fiber. |
| Interpret composition clearly | **Pass (fixed this audit)** | Local verdict: natural / blend / only X% natural. Alternatives labeled after TX MATCH. |
| Show appropriate alternatives | **Pass** | TX MATCH → Capture API → alternatives in popup. Prior E2E 12 matches/retailer. Links go through `/leaving` only after click. |
| Open retailer links only after click | **Pass** | No auto-navigation of the current retailer tab. Alternative cards are user-clicked `<a>` tags. `/leaving` countdown starts only after that click. |
| Preserve affiliate attribution transparently | **Pass** | Extension does not rewrite the live PDP URL (not Honey). `u1` is appended only on INTERTEXE Rakuten/Linkshare links the user clicks. |
| Explain when unidentified | **Pass (fixed this audit)** | Dedicated copy + disabled TX MATCH when the page is not a product. |
| Avoid unrelated browsing history | **Pass** | No `content_scripts`, no `<all_urls>`, no `webNavigation`. Extract runs only on `activeTab` when the popup opens. |
| Useful on enough priority retailers | **Conditional pass** | On-page extract works where the page actually loads (Madewell JSON-LD + product; INTERTEXE 100% wool). Automated fetch of NAP/SSENSE/Farfetch/Saks/Bloomingdale’s is bot-walled from this host — that is an audit limitation, not a missing content script. Previous production E2E (2026-08-13) passed Madewell, Pucci, Uniqlo, Everlane, Patagonia. |
| Not merely a website launcher | **Pass** | Popup performs extract, composition, interpretation, save, and alternatives in-extension. “Open in INTERTEXE” is secondary. |

## Priority retailer matrix (this run)

Server-side GET of 20 PDPs: **1 PASS / 4 PARTIAL / 14 BLOCKED / 1 FAIL** (`artifacts/priority-retailer-audit.json`). Luxury CDNs returned 403 / “Verify Human” / “Access Denied”.

Live browser extract (same rules as `src/content.js`):

| Retailer | Page loaded | Product detected | Composition | Notes |
| --- | --- | --- | --- | --- |
| Madewell | Yes | Yes (JSON-LD + og:product, $92) | False-positive “15% off” before regex fix; now fiber-only | **Pass after fix** |
| INTERTEXE PDP (Gucci wool cardigan) | Yes | Yes | `100% Wool` | **Pass**; Shop Now is Rakuten and `target=_blank` |
| Mytheresa | Bot wall in this browser | — | — | User Chrome on the real PDP will see JSON-LD; do not treat as product failure |
| Net-a-Porter | Bot wall | — | — | Same |
| Shopbop | Redirected to designer index, not a PDP | No | — | Need a live SKU URL in user Chrome |
| Revolve / SSENSE / Farfetch / Saks / Bloomingdale’s / Nordstrom | Fetch blocked | — | — | Same CDN pattern |

## Affiliate (Honey) check

- `manifest.json` has no `webRequest` / `declarativeNetRequest` / cookie rewrite.
- `content.js` is inject-on-demand and only **reads** DOM.
- Alternative URLs wrap `https://www.intertexe.com/leaving?brand=&url=` after click.
- The extension never rewrites the live retailer tab. Any Rakuten `u1` append happens only on INTERTEXE-owned click-through URLs.

## Still required before Google submit (human)

1. Load unpacked from `browser-extension/` on a Madewell or INTERTEXE product page; capture **real** 1280×800 screenshots of the popup (draft art in `listing-assets/` is not sufficient for review).
2. Fill Stellar Communications LLC street address and phone in the trader form.
3. Confirm `https://www.intertexe.com/privacy` and `/contact` load.
4. Upload `save-to-intertexe-1.0.0-store.zip` (manifest at zip root).
