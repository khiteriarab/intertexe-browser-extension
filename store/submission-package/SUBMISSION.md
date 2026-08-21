# Chrome Web Store — submission package

**Status:** packaging complete · `chrome_store_ready=true` (production E2E 49/49)

**Do not change** Capture / TX Match architecture while submitting this pack.

## Upload

| Item | Path |
| --- | --- |
| **Store ZIP (use this)** | `submission-package/save-to-intertexe-1.0.0-flat.zip` |
| SHA-256 | `7f3f5c16a5d96983b603915d5af8c6345ed9be05d43752376181b8d4a08eb9e9` |
| Nested ZIP (optional) | `submission-package/save-to-intertexe-1.0.0.zip` |
| Unpacked (verify) | `submission-package/save-to-intertexe-1.0.0/` |
| E2E evidence | `submission-package/evidence/chrome-extension-e2e-matrix.json` |
| Privacy | `PRIVACY.md` |
| Listing copy | `CHROME_WEB_STORE.md` |

Developer Dashboard → **Upload new package** → `save-to-intertexe-1.0.0-flat.zip` (`manifest.json` at archive root). Icons regenerated from the INTERTEXE app icon for store quality; Capture/TX Match code unchanged.
## Listing fields (paste)

- **Name:** Save to INTERTEXE  
- **Version:** 1.0.0  
- **Short description:** Save any product page to INTERTEXE Inspirations and discover TX Matches — more like this, made for you.  
- **Category:** Shopping (or Productivity)  
- **Language:** English  

Full description + permission justifications: `CHROME_WEB_STORE.md`.

## Single purpose

Save retailer product pages to the user’s INTERTEXE Inspirations and surface TX Matches via the same Capture API as the iOS app.

## Evidence snapshot

- App: `https://www.intertexe.com`
- Finished: `2026-08-10T13:53:00.005Z`
- Summary: `passed: 49, failed: 0`
- `chrome_store_ready: true`
- Retailers: Madewell, Pucci, Uniqlo, Everlane, Patagonia (12 TX Matches each in this run)

## Still needed before publish (human)

1. Store screenshots (1280×800 or 640×400): signed-out CTA, product preview, saved / TX Match confirmation  
2. Optional promotional tile 440×280  
3. Confirm privacy URL `https://www.intertexe.com/privacy` is live  
4. Collections iPhone sign-off (separate gate): `COLLECTIONS_IPHONE_SIGNOFF.md`
