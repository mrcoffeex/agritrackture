import { test } from "node:test";
import assert from "node:assert/strict";
import {
  PALAY_CATEGORIES,
  PALAY_VARIETIES,
  fallbackPalayVariety,
  isPalayVariety,
  nonPalayError,
  palayCategory,
  remapLegacyCropName,
} from "../crops.js";
import { createSeed } from "../seed.js";

test("crops: catalogue is unique Philippine rice varieties", () => {
  const names = PALAY_VARIETIES.map((v) => v.name);
  assert.equal(new Set(names).size, names.length);
  assert.equal(names.filter((n) => /nsic rc 160/i.test(n)).length, 1);
  assert.ok(names.includes("NSIC Rc 222 (Tubigan 18)"));
  assert.ok(names.includes("NSIC Rc 238 (Tubigan 21)"));
  assert.ok(names.includes("Dinorado"));
  assert.ok(names.includes("Milagrosa"));
  assert.ok(names.includes("Tinawon"));
  assert.ok(names.includes("Unoy (Kalinga)"));
  assert.ok(names.includes("Pirurutong"));
  assert.ok(names.includes("Ominio"));
  assert.ok(!names.some((n) => /^black rice$/i.test(n)));
  assert.ok(!names.some((n) => /^red rice$/i.test(n)));
  for (const variety of PALAY_VARIETIES) {
    assert.ok(PALAY_CATEGORIES.includes(variety.category), variety.name);
  }
});

test("crops: legacy vegetables remap onto palay varieties", () => {
  assert.equal(remapLegacyCropName("Red Onion"), "NSIC Rc 160 (Tubigan 14)");
  assert.equal(remapLegacyCropName("Premium White Rice"), "NSIC Rc 222 (Tubigan 18)");
  assert.equal(isPalayVariety("Highland Tomato"), false);
  assert.equal(isPalayVariety("Tinawon"), true);
  assert.match(nonPalayError("Red Onion"), /palay \(rice\) varieties/);
  assert.equal(nonPalayError("NSIC Rc 480"), "");
  assert.equal(palayCategory("Vegetables", "Dinorado"), "Traditional");
  assert.equal(fallbackPalayVariety({ name: "Long Eggplant", category: "Vegetables" }).name, "Pirurutong");
  assert.match(nonPalayError("Black Rice"), /named rice variety/);
});

test("seed: products and guide prices are palay-only", () => {
  const { products, guidePrices, orders } = createSeed();
  assert.ok(guidePrices.length >= 14);
  for (const guide of guidePrices) {
    assert.ok(isPalayVariety(guide.name), guide.name);
    assert.ok(PALAY_CATEGORIES.includes(guide.category), guide.category);
  }
  for (const product of products) {
    assert.ok(isPalayVariety(product.name), product.name);
    assert.ok(PALAY_CATEGORIES.includes(product.category), product.category);
    const guide = guidePrices.find((g) => g.name === product.name);
    assert.ok(guide);
    assert.ok(product.price >= guide.minPrice);
    assert.ok(product.price <= guide.maxPrice);
  }
  for (const order of orders) {
    for (const item of order.items) {
      assert.ok(isPalayVariety(item.name), item.name);
    }
  }
});
