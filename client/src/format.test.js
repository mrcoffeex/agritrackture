import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FLOW,
  listingGuide,
  listingPriceError,
  locLine,
  peso,
  priceTag,
  priceWithinGuide,
  userById,
} from "./format.js";

const guides = [
  { name: "NSIC Rc 222 (Tubigan 18)", category: "Modern inbred", unit: "kg", averagePrice: 50, minPrice: 45, maxPrice: 58 },
  { name: "Dinorado", category: "Traditional", unit: "kg", averagePrice: 70, minPrice: 55, maxPrice: 90 },
];

test("format: peso uses Philippine currency", () => {
  assert.match(peso(1300), /₱/);
  assert.match(peso(1300), /1,300/);
  assert.equal(peso(null), "₱0");
});

test("format: order flow is queued through completed", () => {
  assert.deepEqual(FLOW, ["queued", "confirmed", "preparing", "ready", "completed"]);
});

test("listings: exact and fuzzy guide matching", () => {
  assert.equal(listingGuide("NSIC Rc 222 (Tubigan 18)", guides).averagePrice, 50);
  assert.equal(listingGuide("tubigan 18", guides).name, "NSIC Rc 222 (Tubigan 18)");
  assert.equal(listingGuide("xyz", guides), null);
  assert.equal(listingGuide("ab", guides), null);
});

test("listings: farmers cannot price outside the guide range", () => {
  const guide = guides[0];
  assert.equal(priceWithinGuide(50, guide), true);
  assert.equal(priceWithinGuide(45, guide), true);
  assert.equal(priceWithinGuide(58, guide), true);
  assert.equal(priceWithinGuide(44, guide), false);
  assert.equal(priceWithinGuide(59, guide), false);
  assert.match(listingPriceError("Unknown Crop", 10, guides), /pricing guide/);
  assert.match(listingPriceError("NSIC Rc 222 (Tubigan 18)", 20, guides), /between/);
  assert.equal(listingPriceError("NSIC Rc 222 (Tubigan 18)", 50, guides), "");
});

test("listings: priceTag compares a listing to the market average", () => {
  const below = priceTag({ name: "NSIC Rc 222 (Tubigan 18)", price: 47, category: "Modern inbred" }, guides);
  const above = priceTag({ name: "NSIC Rc 222 (Tubigan 18)", price: 55, category: "Modern inbred" }, guides);
  const at = priceTag({ name: "NSIC Rc 222 (Tubigan 18)", price: 50, category: "Modern inbred" }, guides);
  assert.match(below.label, /below guide/);
  assert.ok(below.delta < 0);
  assert.match(above.label, /above guide/);
  assert.equal(at.label, "At market guide");
});

test("users: locLine and userById", () => {
  assert.equal(locLine(null), "Location not set");
  assert.equal(locLine({ address: "8 Harvest", city: "Cabanatuan", province: "Nueva Ecija" }), "8 Harvest, Cabanatuan, Nueva Ecija");
  const users = [{ id: "usr_1", name: "Rosa" }];
  assert.equal(userById(users, "usr_1").name, "Rosa");
  assert.equal(userById(users, "missing"), undefined);
});
