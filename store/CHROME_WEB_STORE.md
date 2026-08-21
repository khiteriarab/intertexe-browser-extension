# Chrome Web Store listing — paste pack

**Store ZIP:** `store/save-to-intertexe-1.0.0-store.zip`  
**SHA-256:** `0682dd89efbec3a7f3323590e61d1a25d919a54b68ef92ce9f6cfc0c8f1bfe08`  
**Version:** `1.0.0`  
**Category:** Shopping  
**Language:** English

Do **not** upload `submission-package/*.zip`. Those are stale.

---

## Name (≤45 characters)

Save to INTERTEXE

The Chrome Web Store name must match `manifest.json`. Do not list this as “INTERTEXE Fiber Check” unless you also change the manifest name and rebuild the ZIP.

## One-sentence purpose / short description (≤132 characters)

See a clothing product's material composition and natural-fiber alternatives. Retailer links open only when you click.

## Detailed description

Save to INTERTEXE reads the product page you are already viewing and shows the material composition — without copying and pasting a care label.

When the composition is available on the page, the extension displays it immediately and interprets it in plain language (natural fiber, blend, or mostly synthetic). Tap TX MATCH to save the piece to your INTERTEXE Inspirations and see appropriate natural-fiber alternatives.

How it works
1. Open a clothing product page at a retailer.
2. Click the INTERTEXE extension.
3. Read the composition and INTERTEXE’s interpretation.
4. Sign in with your INTERTEXE account (secure website login — never paste tokens).
5. Tap TX MATCH to see alternatives.
6. Click an INTERTEXE alternative only if you want to visit that retailer.

What this extension does not do
- It does not rewrite the retailer page you are browsing.
- It does not silently replace another creator’s affiliate link because you visited a page.
- It does not collect your unrelated browsing history. It reads the active tab only when you open the extension.
- It is not a shortcut whose only job is to open intertexe.com.

If INTERTEXE cannot identify a clothing product on the page, the extension says so instead of guessing.

INTERTEXE may earn a commission when you deliberately click through an INTERTEXE retailer or alternative link. That does not change the price you pay.

Support: https://www.intertexe.com/contact  
Privacy: https://www.intertexe.com/privacy

## Single purpose (reviewer note)

Read clothing product composition on the active tab and, after an explicit user action, surface INTERTEXE natural-fiber alternatives. Not a website launcher.

## Permission justifications

- **activeTab / scripting:** Read title, image, price, brand, and composition from the product page only after the user opens the extension. No all-URLs content script.
- **storage:** Keep the signed-in INTERTEXE session and any pending save.
- **tabs:** Open the INTERTEXE sign-in tab and return to the product. Also used to open an alternative after the user clicks it.
- **Host permission (https://www.intertexe.com/*):** Call INTERTEXE Capture, auth, and alternative APIs. Page contents are not sent to other third parties.

## Privacy policy URL

https://www.intertexe.com/privacy

Also see `PRIVACY.md` in this folder (extension-specific disclosure).

## Support URL

https://www.intertexe.com/contact

Homepage: https://www.intertexe.com

## Trader information

| Field | Value |
| --- | --- |
| Legal entity | Stellar Communications LLC |
| Product | INTERTEXE |
| Email | info@intertexe.com |
| Privacy | privacy@intertexe.com |
| Country | United States |
| Locality | New York, NY |
| Street address | **fill before submit** |
| Phone | **fill before submit** |

Google’s trader / DSA fields must be the LLC that operates INTERTEXE, not a personal Gmail.

## Icons

Use `../icons/icon16.png`, `icon48.png`, `icon128.png` (white serif TX on black).

## Screenshots (Google requires real UI)

Store requires 1280×800 or 640×400, at least one.

Draft art is in `listing-assets/` for layout reference. **Before submit, capture these from Chrome with the unpacked extension loaded:**

1. Signed-out: composition visible on a clothing PDP (Madewell or INTERTEXE product page).
2. Signed-in: TX MATCH alternatives in the popup.
3. Unidentified page (optional): chrome://extensions or a homepage, showing the “could not identify” copy.

Do not submit screenshots that only show intertexe.com with no extension UI.

## Promotional image

Small tile 440×280: `listing-assets/chrome-store-promo-440x280.png`  
Optional marquee 1400×560: not generated; skip unless you have a campaign still.

## Affiliate safeguard (do not weaken)

INTERTEXE must never cookie-stuff or rewrite a live retailer URL just because the shopper opened a page. Affiliate wrapping happens only on INTERTEXE alternative / Shop Now links the user clicks.
