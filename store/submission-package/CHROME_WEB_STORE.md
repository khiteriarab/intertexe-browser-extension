# Chrome Web Store submission pack

Status: **store-ready for packaging** — production TX Match / Capture path verified.

Production E2E matrix: **49/49 PASS**, `chrome_store_ready=true`  
Evidence: `submission-package/evidence/chrome-extension-e2e-matrix.json`  
Upload ZIP: `submission-package/save-to-intertexe-1.0.0.zip`

See `SUBMISSION.md` for the upload checklist.

## Listing

**Name:** Save to INTERTEXE

**Short description (≤132 chars):**  
Save any product page to INTERTEXE Inspirations and discover TX Matches — more like this, made for you.

**Detailed description:**

Save products you find while browsing to INTERTEXE.

When you see a piece you love, open Save to INTERTEXE. We’ll show a quick preview, then TX MATCH finds alternatives more like this, made for you — using the same Capture and TX Match engine as the INTERTEXE iPhone app.

How it works
1. Sign in once with your INTERTEXE account (secure website login — never paste tokens).
2. On a product page, open the extension.
3. Tap TX MATCH to save to your Inspirations.
4. Open the same Inspiration later on iPhone or the web.

INTERTEXE does not replace retailer pages. We save a personal Inspiration and match against INTERTEXE’s catalog.

## Privacy

See `PRIVACY.md` in this folder.

## Permission justifications

- **activeTab / scripting:** Extract title, image, price, and brand hints from the active product page only when you open the extension. Server-side enrichment remains authoritative.
- **storage:** Keep your signed-in session and any pending save across browser restarts.
- **tabs:** Open the INTERTEXE sign-in page and deep-link “Open in INTERTEXE”.
- **Host permission (www.intertexe.com):** Call INTERTEXE Capture and auth APIs. We do not send page contents to third parties other than INTERTEXE infrastructure required to save and enrich your Inspiration.

## Assets

- Icons: `../icons/icon16.png`, `icon48.png`, `icon128.png`
- Screenshots: capture from real product pages (signed-out CTA, product preview, saved confirmation)
- Package: `submission-package/save-to-intertexe-1.0.0.zip`

## Version

`manifest.json` version `1.0.0` (bump only when shipping a store build).
