import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ALIASES,
  BANTAY_URL,
  DEFAULT_REGION,
  categoryFor,
  findExisting,
  isRiceCommodity,
  mergeRows,
  normalize,
  parseNumber,
  parseRows,
  riceMarketStats,
  summarize,
} from "../bantayPresyo.js";

const sampleHtml = `
<tr><td class="text-wrap">COMMERCIAL (IMPORTED) Premium (Yellow tagged)</td><td>KG</td>
<td>50.00</td><td>N/A</td><td>56.00</td><td>0</td></tr>
<tr><td>NFA</td><td>KG</td><td>N/A</td><td>N/A</td></tr>
<tr><td>Well Milled Rice</td><td>KG</td><td>48.00</td><td>54.00</td></tr>
<tr><td>Red Onion</td><td>13-15 PCS/KG</td><td>80.00</td><td>90.00</td></tr>
`;

test("bantay: official source is DA Bantay Presyo", () => {
  assert.equal(BANTAY_URL, "http://www.bantaypresyo.da.gov.ph");
  assert.equal(DEFAULT_REGION, "130000000");
});

test("bantay: parseRows skips N/A-only commodities and reads market prices", () => {
  const rows = parseRows(sampleHtml);
  assert.equal(rows.length, 3);
  assert.equal(rows[0].name, "COMMERCIAL (IMPORTED) Premium (Yellow tagged)");
  assert.deepEqual(rows[0].prices, [50, 56]);
  assert.equal(rows[1].name, "Well Milled Rice");
});

test("bantay: parseNumber rejects N/A and zero", () => {
  assert.equal(parseNumber("50.00"), 50);
  assert.equal(parseNumber("1,200"), 1200);
  assert.equal(parseNumber("N/A"), null);
  assert.equal(parseNumber("0"), null);
});

test("bantay: summarize uses min, max, and rounded mean", () => {
  const stats = summarize([50, 56, 50]);
  assert.equal(stats.minPrice, 50);
  assert.equal(stats.maxPrice, 56);
  assert.equal(stats.averagePrice, 52);
});

test("bantay: single-price rows still get a listing range", () => {
  const stats = summarize([60, 60]);
  assert.equal(stats.averagePrice, 60);
  assert.ok(stats.minPrice < 60);
  assert.ok(stats.maxPrice > 60);
});

test("bantay: aliases map DA rice grades onto PalayUP varieties", () => {
  const names = [
    "COMMERCIAL (IMPORTED) Premium (Yellow tagged)",
    "Well Milled Rice",
    "NFA Rice",
    "Red Onion",
  ];
  const mapped = names.map((name) => ALIASES.find((a) => a.test.test(name))?.name);
  assert.deepEqual(mapped, [
    "NSIC Rc 222 (Tubigan 18)",
    "NSIC Rc 160 (Tubigan 14)",
    "NSIC Rc 216 (Tubigan 17)",
    undefined,
  ]);
});

test("bantay: vegetables are not rice commodities", () => {
  assert.equal(isRiceCommodity("Red Onion"), false);
  assert.equal(isRiceCommodity("Well Milled Rice"), true);
  assert.equal(isRiceCommodity("COMMERCIAL (IMPORTED) Premium (Yellow tagged)"), true);
});

test("bantay: rice market stats ignore vegetables", () => {
  const stats = riceMarketStats(parseRows(sampleHtml));
  assert.ok(stats);
  assert.equal(stats.minPrice, 48);
  assert.equal(stats.maxPrice, 56);
});

test("bantay: palay variety names keep rice categories", () => {
  assert.equal(categoryFor("Tinawon"), "Traditional");
  assert.equal(categoryFor("Pirurutong"), "Specialty");
  assert.equal(categoryFor("Well Milled Rice", "Modern inbred"), "Modern inbred");
});

test("bantay: findExisting matches normalized names only", () => {
  const guides = [{ id: "gp_1", name: "NSIC Rc 222 (Tubigan 18)" }];
  assert.equal(findExisting(guides, "nsic  rc  222  tubigan 18")?.id, "gp_1");
  assert.equal(findExisting(guides, "Red Onion"), undefined);
});

test("bantay: mergeRows combines rice grades", () => {
  const merged = mergeRows(parseRows(sampleHtml).filter((r) => isRiceCommodity(r.name)));
  assert.ok(merged.sampleCount >= 2);
  assert.ok(merged.minPrice <= merged.averagePrice);
  assert.ok(merged.averagePrice <= merged.maxPrice);
});

test("bantay: normalize strips punctuation", () => {
  assert.equal(normalize("NSIC Rc 222 (Tubigan 18)"), "nsic rc 222 tubigan 18");
});
