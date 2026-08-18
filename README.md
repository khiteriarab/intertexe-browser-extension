# INTERTEXE: Fabric Scanner

Chrome extension source for the first Chrome Web Store listing.

**Do not publish yet.** Create a **New item** in the Chrome Web Store dashboard (there are no existing items). Do not use “Upload new package.”

## Upload file

Attach `save-to-intertexe-1.0.1.zip`. `manifest.json` is at the zip root. Do not zip the zip.

## Listing copy (also in `manifest.json`)

- **Name:** INTERTEXE: Fabric Scanner
- **Short description:** Scan fabric composition as you shop, understand the material mix, find natural-fiber alternatives, and save pieces to INTERTEXE.
- **Version:** 1.0.1
- **Privacy policy URL (after the website PR is live):** https://www.intertexe.com/privacy

There is no Chrome public key. That is correct for a new item. Google will assign the official extension ID. After it exists, test sign-in and every URL this extension opens from the installed store item. This package does not use `chrome.identity`, so there is no OAuth redirect URI to register yet.

## Load unpacked (local test)

`chrome://extensions` → Developer mode → Load unpacked → this repository root (the folder that contains `manifest.json`).

## What it reads

It does not scrape on page load. It reads the active tab when you click **Save this page**. Details: `PERMISSIONS-AND-DATA.txt`.
