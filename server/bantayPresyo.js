import * as db from "./db.js";
import { PALAY_VARIETIES, shouldDropGuideName } from "./crops.js";

export const BANTAY_URL = "http://www.bantaypresyo.da.gov.ph";
export const DEFAULT_REGION = "130000000";
const SYNC_MS = 6 * 60 * 60 * 1000;

export const REGIONS = [
  { code: "130000000", label: "NCR (National Capital Region)" },
  { code: "030000000", label: "Region III (Central Luzon)" },
  { code: "040000000", label: "Region IV-A (CALABARZON)" },
  { code: "140000000", label: "CAR (Cordillera)" },
  { code: "010000000", label: "Region I (Ilocos)" },
  { code: "070000000", label: "Region VII (Central Visayas)" },
  { code: "110000000", label: "Region XI (Davao)" },
];

const FEEDS = [
  { commodity: "1", category: "Modern inbred", pricePath: "/tbl_price_get_comm_price_rice.php", datePath: "/tbl_rice.php" },
  { commodity: "2", category: "Modern inbred", pricePath: "/tbl_price_get_comm_price_rice.php", datePath: "/tbl_rice.php" },
];

export const ALIASES = [
  { test: /commercial.*premium|premium.*yellow tagged/i, name: "NSIC Rc 222 (Tubigan 18)", category: "Modern inbred" },
  { test: /well milled|regular milled/i, name: "NSIC Rc 160 (Tubigan 14)", category: "Modern inbred" },
  { test: /^nfa\b/i, name: "NSIC Rc 216 (Tubigan 17)", category: "Modern inbred" },
];

let syncing = false;
let timer = null;

export function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function parseNumber(value) {
  const n = Number(String(value || "").replace(/,/g, "").trim());
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function parseRows(html) {
  const rows = [];
  const trs = String(html || "").match(/<tr[\s\S]*?<\/tr>/gi) || [];
  for (const tr of trs) {
    const cells = [...tr.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim()
    );
    if (cells.length < 3) continue;
    const name = cells[0];
    const spec = cells[1];
    const prices = cells.slice(2).map(parseNumber).filter((n) => n != null);
    if (!name || !prices.length) continue;
    rows.push({ name, spec, prices });
  }
  return rows;
}

export function summarize(prices) {
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const average = Math.round(prices.reduce((s, n) => s + n, 0) / prices.length);
  if (min === max) {
    const pad = Math.max(2, Math.round(average * 0.08));
    return { averagePrice: average, minPrice: Math.max(1, average - pad), maxPrice: average + pad };
  }
  return { averagePrice: average, minPrice: Math.round(min), maxPrice: Math.round(max) };
}

export function mergeRows(rows) {
  const prices = rows.flatMap((r) => r.prices);
  const spec = rows.map((r) => r.spec).filter(Boolean).slice(0, 2).join("; ");
  return { ...summarize(prices), spec, sampleCount: prices.length };
}

export function categoryFor(name, fallback = "Modern inbred") {
  if (/dinorado|milagrosa|tinawon|unoy/i.test(name)) return "Traditional";
  if (/pirurutong|ominio/i.test(name)) return "Specialty";
  return fallback || "Modern inbred";
}

export function isRiceCommodity(name) {
  const n = String(name || "");
  if (/\b(onion|tomato|cabbage|banana|mango|eggplant|corn|potato|carrot|garlic|lettuce)\b/i.test(n) && !/rice|palay/i.test(n)) {
    return false;
  }
  return /rice|palay|milled|nfa|premium|well milled|regular milled|special|sinandomeng|jasmine|commercial|imported|local|yellow tagged/i.test(n);
}

export function riceMarketStats(items) {
  const rows = (items || []).filter((row) => isRiceCommodity(row.name));
  if (!rows.length) return null;
  return mergeRows(rows);
}

async function postForm(path, fields) {
  const body = new URLSearchParams(fields);
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(`${BANTAY_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "PalayUP/1.0 (guide-price sync; +http://www.bantaypresyo.da.gov.ph/)",
      },
      body,
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`Bantay Presyo returned ${res.status} for ${path}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

export async function fetchBantayPrices(region = DEFAULT_REGION) {
  let asOf = "";
  const items = [];
  for (const feed of FEEDS) {
    if (!asOf) {
      const dateHtml = await postForm(feed.datePath, {
        action: "get_latest_date",
        region,
        commodity: feed.commodity,
      });
      asOf = String(dateHtml || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    }
    const html = await postForm(feed.pricePath, { commodity: feed.commodity, region });
    for (const row of parseRows(html)) {
      items.push({
        ...row,
        category: categoryFor(row.name, feed.category),
      });
    }
  }
  return { asOf: asOf || "latest available", items };
}

export function findExisting(guides, name) {
  const n = normalize(name);
  return guides.find((g) => normalize(g.name) === n);
}

export async function syncGuidePrices({ region = DEFAULT_REGION, reason = "manual" } = {}) {
  if (syncing) return { ok: false, busy: true, error: "A sync is already running." };
  syncing = true;
  const started = new Date().toISOString();
  try {
    const { asOf, items } = await fetchBantayPrices(region);
    const stats = riceMarketStats(items);
    if (!stats) throw new Error("Bantay Presyo returned no priced rice commodities.");

    const guides = await db.listGuidePrices();
    let updated = 0;
    let created = 0;
    const touched = new Set();
    const regionLabel = REGIONS.find((r) => r.code === region)?.label || region;
    const now = new Date().toISOString();

    const write = async (variety, marketStats) => {
      const notes = `Bantay Presyo ${regionLabel} · as of ${asOf}${marketStats.spec ? ` · ${marketStats.spec}` : ""} · ${variety.notes}`;
      const payload = {
        name: variety.name,
        category: variety.category,
        unit: "kg",
        averagePrice: marketStats.averagePrice,
        minPrice: marketStats.minPrice,
        maxPrice: marketStats.maxPrice,
        notes,
      };
      const existing = findExisting(guides, variety.name) || guides.find((g) => g.id === variety.id);
      if (existing && !touched.has(existing.id)) {
        await db.updateGuide(existing.id, payload);
        existing.name = variety.name;
        touched.add(existing.id);
        updated += 1;
      } else if (!existing) {
        const item = await db.createGuide({
          id: variety.id && !guides.some((g) => g.id === variety.id) ? variety.id : await db.nextId("gp"),
          ...payload,
          updatedAt: now,
        });
        guides.push(item);
        touched.add(item.id);
        created += 1;
      }
    };

    for (const variety of PALAY_VARIETIES) {
      if (variety.category === "Modern inbred") {
        await write(variety, stats);
      } else {
        const existing = findExisting(guides, variety.name) || guides.find((g) => g.id === variety.id);
        if (!existing) {
          const item = await db.createGuide({
            id: variety.id && !guides.some((g) => g.id === variety.id) ? variety.id : await db.nextId("gp"),
            ...variety,
            updatedAt: now,
          });
          guides.push(item);
          created += 1;
        }
      }
    }

    for (const guide of [...guides]) {
      if (!shouldDropGuideName(guide.name)) continue;
      await db.deleteGuide(guide.id);
    }

    const result = {
      ok: true,
      reason,
      region,
      regionLabel,
      asOf,
      fetched: items.length,
      updated,
      created,
      lastSyncAt: started,
      source: BANTAY_URL,
      error: "",
    };
    await db.updateSettings({ bantayPresyo: result });
    await db.notify(
      "usr_admin",
      "Bantay Presyo sync",
      `${updated} updated, ${created} added · ${asOf} · ${regionLabel}.`,
      "pricing"
    );
    return result;
  } catch (err) {
    const fail = {
      ok: false,
      reason,
      region,
      lastSyncAt: started,
      source: BANTAY_URL,
      error: err.message || "Bantay Presyo sync failed.",
    };
    const current = await db.getSettings();
    await db.updateSettings({ bantayPresyo: { ...(current.bantayPresyo || {}), ...fail } });
    throw err;
  } finally {
    syncing = false;
  }
}

export function startBantayScheduler() {
  if (timer) return;
  const run = (reason) =>
    syncGuidePrices({ reason }).then(
      (r) => console.log(`Bantay Presyo ${reason}: ${r.updated} updated, ${r.created} added (${r.asOf})`),
      (err) => console.error(`Bantay Presyo ${reason} failed:`, err.message)
    );
  setTimeout(() => run("startup"), 5000);
  timer = setInterval(() => run("schedule"), SYNC_MS);
}
