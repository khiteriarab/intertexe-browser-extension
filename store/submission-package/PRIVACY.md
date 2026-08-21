# Privacy disclosure — Save to INTERTEXE (Chrome)

**Last updated:** 2026-08-08

## Data we collect when you use the extension

When you choose to save a product, the extension sends to INTERTEXE (`www.intertexe.com`):

- Product page URL (canonical when available)
- Title, image URL, brand, price/currency, retailer, and other structured product hints available on the page
- Your authenticated INTERTEXE account identity (via secure session tokens)

We use this to create an Inspiration (`external_captures`), run enrichment, and compute TX Matches — the same backend as the iOS app.

## Authentication

Sign-in happens on the INTERTEXE website. The extension receives short-lived session tokens through a one-time handoff and may store access/refresh tokens locally in Chrome extension storage so you stay signed in across browser sessions. Tokens are not shown in the UI. You can sign out from the extension popup.

## What we do not do

- We do not sell your browsing history.
- We do not inject ads.
- We do not write external captures into the public product catalog.
- We do not require you to paste API keys or Supabase tokens.

## Contact

privacy@intertexe.com · https://www.intertexe.com/privacy
