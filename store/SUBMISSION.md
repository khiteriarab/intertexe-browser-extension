# Chrome Web Store — submission package

**Status:** Stage 1 audit complete (2026-08-18) — **conditional go**. See `LAUNCH_AUDIT.md` and `CHROME_WEB_STORE.md`.

**Do not change** Capture / TX Match architecture while submitting this pack. The extension uses the same Capture API, `external_captures`, enrichment, Inspirations, and TX Match engine as iOS.

The Aug 10 `submission-package/*.zip` files are **stale**. They do not include popup TX Match preview or save read-back. Zip `browser-extension/` so `manifest.json` is at the archive root, then upload that new flat ZIP.

## Upload

| Item | Path |
| --- | --- |
| **Store ZIP (use this)** | `store/save-to-intertexe-1.0.0-store.zip` |
| SHA-256 | `0682dd89efbec3a7f3323590e61d1a25d919a54b68ef92ce9f6cfc0c8f1bfe08` |
| Privacy | `PRIVACY.md` and live `https://www.intertexe.com/privacy` |
| Listing copy | `CHROME_WEB_STORE.md` |
| Audit | `LAUNCH_AUDIT.md` |

Developer Dashboard → **Upload new package** → `save-to-intertexe-1.0.0-store.zip` (`manifest.json` at archive root). Includes TX Match popup preview. Do **not** upload `submission-package/*.zip`.
## Listing fields (paste)

- **Name:** Save to INTERTEXE  
- **Version:** 1.0.0  
- **Short description:** See a clothing product’s material composition and natural-fiber alternatives. Retailer links open only when you click.  
- **Category:** Shopping  
- **Language:** English  
- **Support URL:** https://www.intertexe.com/contact  
- **Privacy URL:** https://www.intertexe.com/privacy  

Full description + permission justifications: `CHROME_WEB_STORE.md`.

## Single purpose

Read clothing product composition on the active tab and, after an explicit user action, surface INTERTEXE natural-fiber alternatives. Not a website launcher.

## Evidence snapshot

- App: `https://www.intertexe.com`
- Finished: `2026-08-10T13:53:00.005Z`
- Summary: `passed: 49, failed: 0`
- `chrome_store_ready: true`
- Retailers: Madewell, Pucci, Uniqlo, Everlane, Patagonia (12 TX Matches each in this run)

## Still needed before publish (human)

1. Real Chrome screenshots (1280×800 or 640×400) of the running popup — draft art in `listing-assets/` is layout-only  
2. Promotional tile 440×280 is ready: `listing-assets/chrome-store-promo-440x280.png`  
3. Confirm privacy URL `https://www.intertexe.com/privacy` is live **after** the Chrome extension section is deployed  
4. Fill Stellar Communications LLC street address and phone in Google’s trader form  
5. Collections iPhone sign-off is a separate gate and is not required for this Chrome upload
