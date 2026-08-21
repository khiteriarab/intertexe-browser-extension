/**
 * Extract structured product metadata from the current page.
 * Prefers JSON-LD Product, then Open Graph / meta tags.
 * Browser extraction is optional context — server enrichment is authoritative.
 */
(function () {
  if (globalThis.__INTERTEXE_EXTRACT__) return;
  globalThis.__INTERTEXE_EXTRACT__ = true;

  function absUrl(u) {
    try {
      return u ? new URL(u, location.href).toString() : null;
    } catch {
      return null;
    }
  }

  function meta(sel) {
    const el = document.querySelector(sel);
    return el?.getAttribute("content")?.trim() || null;
  }

  function firstJsonLdProduct() {
    const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
    for (const s of scripts) {
      try {
        const raw = JSON.parse(s.textContent || "null");
        const nodes = Array.isArray(raw) ? raw : raw?.["@graph"] ? raw["@graph"] : [raw];
        for (const n of nodes) {
          const type = n?.["@type"];
          const types = Array.isArray(type) ? type : [type];
          if (types.some((t) => String(t).toLowerCase() === "product")) return n;
        }
      } catch {
        /* ignore malformed JSON-LD */
      }
    }
    return null;
  }

  function brandFrom(node) {
    if (!node) return null;
    if (typeof node === "string") return node;
    return node.name || null;
  }

  function priceFrom(offers) {
    if (!offers) return null;
    const o = Array.isArray(offers) ? offers[0] : offers;
    const p = o?.price ?? o?.lowPrice;
    const n = typeof p === "number" ? p : parseFloat(String(p || "").replace(/[^0-9.]/g, ""));
    return Number.isFinite(n) ? n : null;
  }

  function extract() {
    const ld = firstJsonLdProduct();
    const title =
      ld?.name ||
      meta('meta[property="og:title"]') ||
      document.querySelector("h1")?.textContent?.trim() ||
      document.title ||
      null;
    const image =
      absUrl(
        (Array.isArray(ld?.image) ? ld.image[0] : ld?.image)?.url ||
          (Array.isArray(ld?.image) ? ld.image[0] : ld?.image) ||
          meta('meta[property="og:image"]')
      ) || null;
    const description =
      ld?.description ||
      meta('meta[property="og:description"]') ||
      meta('meta[name="description"]');
    const brand =
      brandFrom(ld?.brand) ||
      meta('meta[property="product:brand"]') ||
      meta('meta[name="twitter:data1"]');
    const price =
      priceFrom(ld?.offers) ||
      (() => {
        const raw = meta('meta[property="product:price:amount"]');
        const n = raw ? parseFloat(raw) : NaN;
        return Number.isFinite(n) ? n : null;
      })();
    const currency =
      (Array.isArray(ld?.offers) ? ld.offers[0] : ld?.offers)?.priceCurrency ||
      meta('meta[property="product:price:currency"]') ||
      "USD";
    const sku = ld?.sku || ld?.mpn || null;
    const retailer =
      meta('meta[property="og:site_name"]') || location.hostname.replace(/^www\./, "");

    const bodyText = (document.body?.innerText || "").slice(0, 20000);
    const compositionMatch = bodyText.match(
      /(\d{1,3}\s*%\s*(?:organic\s+|pure\s+)?(?:silk|linen|cashmere|cotton|wool|merino|alpaca|leather|suede|mohair|angora|nylon|polyamide|polyester|elastane|spandex|viscose|rayon|lyocell|tencel|modal|acrylic|cupro|hemp|cashmere|elastomultiester)[a-z\s/-]*(?:,\s*\d{1,3}\s*%\s*[A-Za-z][A-Za-z\s/-]{2,40}){0,6})/i
    );
    const color = meta('meta[property="product:color"]') || ld?.color || null;

    let canonicalUrl = location.href;
    try {
      const link = document.querySelector('link[rel="canonical"]')?.getAttribute("href");
      if (link) canonicalUrl = new URL(link, location.href).toString();
    } catch {
      /* keep location */
    }

    return {
      originalUrl: canonicalUrl || location.href,
      pageUrl: location.href,
      title,
      imageUrl: image,
      description,
      brandName: brand,
      retailer,
      price,
      currency,
      sku,
      compositionText: compositionMatch ? compositionMatch[1].trim().split("\n")[0].trim() : null,
      color,
      pageDetected: Boolean(ld || meta('meta[property="og:type"]') === "product" || price != null),
      structuredData: ld
        ? {
            "@type": ld["@type"],
            sku: ld.sku || null,
            mpn: ld.mpn || null,
            gtin: ld.gtin || ld.gtin13 || ld.gtin12 || null,
          }
        : null,
    };
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg?.type === "EXTRACT_PRODUCT") {
      try {
        sendResponse({ ok: true, product: extract() });
      } catch (e) {
        sendResponse({ ok: false, error: String(e?.message || e) });
      }
      return true;
    }
  });
})();
