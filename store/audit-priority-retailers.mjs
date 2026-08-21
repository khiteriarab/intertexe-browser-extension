#!/usr/bin/env node
/**
 * Stage 1 release audit — fetch live PDPs and apply the same extraction
 * rules as src/content.js (JSON-LD Product, Open Graph, composition regex).
 * Not an architecture rewrite. Writes store/artifacts/priority-retailer-audit.json
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(ROOT, "artifacts");

const RETAILERS = [
  {
    id: "mytheresa",
    name: "Mytheresa",
    url: "https://www.mytheresa.com/us/en/women/toteme-signature-cotton-shirt-white-p00894126",
  },
  {
    id: "netaporter",
    name: "Net-a-Porter",
    url: "https://www.net-a-porter.com/en-us/shop/product/toteme/clothing/shirts/signature-cotton-poplin-shirt/1647597342670814",
  },
  {
    id: "revolve",
    name: "Revolve",
    url: "https://www.revolve.com/staud/br/d1ca9c/?d=Womens",
  },
  {
    id: "ssense",
    name: "SSENSE",
    url: "https://www.ssense.com/en-us/women/product/toteme/white-signature-shirt/16308421",
  },
  {
    id: "shopbop",
    name: "Shopbop",
    url: "https://www.shopbop.com/signature-shirt-toteme/vp/v=1/1534456773.htm",
  },
  {
    id: "farfetch",
    name: "Farfetch",
    url: "https://www.farfetch.com/shopping/women/toteme-signature-cotton-shirt-item-23784759.aspx",
  },
  {
    id: "nordstrom",
    name: "Nordstrom",
    url: "https://www.nordstrom.com/s/toteme-signature-cotton-poplin-shirt/7462186",
  },
  {
    id: "saks",
    name: "Saks",
    url: "https://www.saksfifthavenue.com/product/toteme-signature-cotton-shirt-0400022261553.html",
  },
  {
    id: "bloomingdales",
    name: "Bloomingdale's",
    url: "https://www.bloomingdales.com/shop/product/toteme-signature-cotton-shirt?ID=4798772",
  },
  {
    id: "matches",
    name: "Matches / NAP group",
    url: "https://www.net-a-porter.com/en-us/shop/product/khaite/clothing/knitwear/the-scarlett-cashmere-sweater/1647597345462214",
  },
  {
    id: "madewell",
    name: "Madewell",
    url: "https://www.madewell.com/the-perfect-vintage-jean-in-cali-blue-wash-NJ794.html",
  },
  {
    id: "reformation",
    name: "Reformation",
    url: "https://www.thereformation.com/products/olina-silk-pants",
  },
  {
    id: "staud",
    name: "Staud",
    url: "https://www.staud.clothing/products/greta-dress",
  },
  {
    id: "everlane",
    name: "Everlane",
    url: "https://www.everlane.com/products/womens-the-way-high-jean-medium-indigo",
  },
  {
    id: "uniqlo",
    name: "Uniqlo",
    url: "https://www.uniqlo.com/us/en/products/E455910-000/00",
  },
  {
    id: "patagonia",
    name: "Patagonia",
    url: "https://www.patagonia.com/product/womens-organic-cotton-quilt-snap-pullover/26280.html",
  },
  {
    id: "zimmermann",
    name: "Zimmermann",
    url: "https://www.zimmermann.com/us/the-lovestruck-mini-dress",
  },
  {
    id: "isabel-marant",
    name: "Isabel Marant",
    url: "https://www.isabelmarant.com/us/en/isabel-marant/clothing/dresses",
  },
  {
    id: "gucci-mytheresa",
    name: "Mytheresa (Gucci footwear)",
    url: "https://www.mytheresa.com/us/en/women/gucci-horsebit-suede-mules-green-p01170520",
  },
  {
    id: "lagence",
    name: "L'Agence",
    url: "https://www.lagence.com/products/silk-slip-dress",
  },
];

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";

function firstJsonLdProduct(html) {
  const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const s of scripts) {
    try {
      const raw = JSON.parse(s[1]);
      const nodes = Array.isArray(raw) ? raw : raw?.["@graph"] ? raw["@graph"] : [raw];
      for (const n of nodes) {
        const type = n?.["@type"];
        const types = Array.isArray(type) ? type : [type];
        if (types.some((t) => String(t).toLowerCase() === "product")) return n;
      }
    } catch {
      /* ignore */
    }
  }
  return null;
}

function meta(html, property) {
  const re = new RegExp(
    `<meta[^>]+(?:property|name)=["']${property}["'][^>]+content=["']([^"']+)["']`,
    "i"
  );
  const re2 = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${property}["']`,
    "i"
  );
  return html.match(re)?.[1] || html.match(re2)?.[1] || null;
}

function h1(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (!m) return null;
  return m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() || null;
}

function compositionFrom(text) {
  const m = String(text || "").match(
    /(\d{1,3}\s*%\s*[A-Za-z][A-Za-z\s/-]{2,40}(?:,\s*\d{1,3}\s*%\s*[A-Za-z][A-Za-z\s/-]{2,40}){0,6})/
  );
  return m ? m[1].trim() : null;
}

function interpret(composition) {
  const natural = ["silk", "linen", "cashmere", "cotton", "wool", "merino", "alpaca", "leather", "mohair", "angora"];
  const matches = [...String(composition || "").matchAll(/(\d+(?:\.\d+)?)\s*%\s*([a-zA-Z][a-zA-Z\s/-]*)/g)];
  let naturalPercent = 0;
  for (const m of matches) {
    const name = m[2].toLowerCase();
    if (natural.some((f) => name.includes(f))) naturalPercent += parseFloat(m[1]);
  }
  naturalPercent = Math.min(Math.round(naturalPercent), 100);
  const verdict =
    naturalPercent >= 80 ? "natural" : naturalPercent >= 50 ? "blend" : matches.length ? "synthetic" : "unknown";
  return { naturalPercent, verdict };
}

function extract(html, url) {
  const ld = firstJsonLdProduct(html);
  const title =
    ld?.name ||
    meta(html, "og:title") ||
    h1(html) ||
    html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() ||
    null;
  const image =
    (Array.isArray(ld?.image) ? ld.image[0] : ld?.image)?.url ||
    (Array.isArray(ld?.image) ? ld.image[0] : ld?.image) ||
    meta(html, "og:image") ||
    null;
  const brand =
    (typeof ld?.brand === "string" ? ld.brand : ld?.brand?.name) ||
    meta(html, "product:brand") ||
    null;
  const offers = Array.isArray(ld?.offers) ? ld.offers[0] : ld?.offers;
  const price = offers?.price ?? offers?.lowPrice ?? meta(html, "product:price:amount");
  const composition = compositionFrom(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " "));
  const ogType = meta(html, "og:type");
  const pageDetected = Boolean(ld || ogType === "product" || price != null);
  const interp = interpret(composition);
  return {
    title: title ? String(title).slice(0, 140) : null,
    brand,
    image: image ? String(image).slice(0, 180) : null,
    price: price != null ? String(price) : null,
    composition,
    ...interp,
    hasJsonLd: Boolean(ld),
    ogType,
    pageDetected,
    url,
  };
}

async function fetchPage(url) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 18000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "user-agent": UA,
        accept: "text/html,application/xhtml+xml",
        "accept-language": "en-US,en;q=0.9",
      },
    });
    const html = await res.text();
    return { status: res.status, finalUrl: res.url, html, blocked: /captcha|access denied|pardon our interruption|bot detected/i.test(html) && html.length < 8000 };
  } catch (e) {
    return { status: 0, error: String(e?.message || e), html: "", blocked: true };
  } finally {
    clearTimeout(t);
  }
}

function grade(row) {
  if (row.fetchError || row.httpStatus === 0) return "FAIL";
  if (row.blocked || (row.httpStatus && row.httpStatus >= 400)) return "BLOCKED";
  if (row.pageDetected && (row.composition || row.title)) return "PASS";
  if (row.title || row.hasJsonLd) return "PARTIAL";
  return "FAIL";
}

const rows = [];
for (const retailer of RETAILERS) {
  const fetched = await fetchPage(retailer.url);
  if (fetched.error || !fetched.html) {
    rows.push({
      id: retailer.id,
      name: retailer.name,
      url: retailer.url,
      httpStatus: fetched.status,
      fetchError: fetched.error || "empty",
      blocked: true,
      result: "FAIL",
    });
    continue;
  }
  const product = extract(fetched.html, fetched.finalUrl || retailer.url);
  const result = grade({ ...product, httpStatus: fetched.status, blocked: fetched.blocked, fetchError: null });
  rows.push({
    id: retailer.id,
    name: retailer.name,
    url: retailer.url,
    httpStatus: fetched.status,
    htmlBytes: fetched.html.length,
    blocked: Boolean(fetched.blocked),
    ...product,
    result,
  });
  console.log(`${result.padEnd(8)} ${retailer.name.padEnd(22)} ld=${product.hasJsonLd} comp=${product.composition ? "Y" : "n"} title=${product.title ? "Y" : "n"}`);
}

const summary = {
  startedAt: new Date().toISOString(),
  total: rows.length,
  pass: rows.filter((r) => r.result === "PASS").length,
  partial: rows.filter((r) => r.result === "PARTIAL").length,
  blocked: rows.filter((r) => r.result === "BLOCKED").length,
  fail: rows.filter((r) => r.result === "FAIL").length,
};

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "priority-retailer-audit.json");
writeFileSync(outPath, JSON.stringify({ summary, rows }, null, 2));
console.log("\n", JSON.stringify(summary, null, 2));
console.log("wrote", outPath);
