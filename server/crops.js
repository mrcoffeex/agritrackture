/** Palay-only crop catalogue. Every selectable crop is a Philippine rice variety. */

export const PALAY_CATEGORIES = ["Modern inbred", "Traditional", "Specialty"];

export const PALAY_VARIETIES = [
  {
    id: "gp_1",
    name: "NSIC Rc 222 (Tubigan 18)",
    category: "Modern inbred",
    unit: "kg",
    averagePrice: 50,
    minPrice: 45,
    maxPrice: 58,
    notes: "Irrigated lowland inbred (PhilRice/NSIC). Widely grown in Central Luzon.",
  },
  {
    id: "gp_2",
    name: "NSIC Rc 160 (Tubigan 14)",
    category: "Modern inbred",
    unit: "kg",
    averagePrice: 52,
    minPrice: 46,
    maxPrice: 82,
    notes: "Irrigated lowland inbred. High-yielding Tubigan series release.",
  },
  {
    id: "gp_3",
    name: "NSIC Rc 216 (Tubigan 17)",
    category: "Modern inbred",
    unit: "kg",
    averagePrice: 51,
    minPrice: 45,
    maxPrice: 78,
    notes: "Irrigated lowland inbred with stable milling recovery.",
  },
  {
    id: "gp_4",
    name: "NSIC Rc 226 (Tubigan 19)",
    category: "Modern inbred",
    unit: "kg",
    averagePrice: 50,
    minPrice: 36,
    maxPrice: 62,
    notes: "Irrigated lowland inbred in the Tubigan series.",
  },
  {
    id: "gp_5",
    name: "NSIC Rc 238 (Tubigan 21)",
    category: "Modern inbred",
    unit: "kg",
    averagePrice: 53,
    minPrice: 46,
    maxPrice: 72,
    notes: "Irrigated lowland inbred. Listed by NSIC as Tubigan 21.",
  },
  {
    id: "gp_6",
    name: "NSIC Rc 300 (Tubigan 24)",
    category: "Modern inbred",
    unit: "kg",
    averagePrice: 22,
    minPrice: 18,
    maxPrice: 28,
    notes: "Palay (unmilled) farmgate range for this irrigated inbred.",
  },
  {
    id: "gp_7",
    name: "NSIC Rc 402 (Tubigan 33)",
    category: "Modern inbred",
    unit: "kg",
    averagePrice: 54,
    minPrice: 48,
    maxPrice: 64,
    notes: "Modern NSIC irrigated inbred for palay inventory.",
  },
  {
    id: "gp_8",
    name: "NSIC Rc 480",
    category: "Modern inbred",
    unit: "kg",
    averagePrice: 55,
    minPrice: 48,
    maxPrice: 68,
    notes: "NSIC-registered irrigated lowland inbred.",
  },
  {
    id: "gp_9",
    name: "Dinorado",
    category: "Traditional",
    unit: "kg",
    averagePrice: 70,
    minPrice: 55,
    maxPrice: 90,
    notes: "Traditional aromatic variety associated with Mindoro and southern Luzon.",
  },
  {
    id: "gp_10",
    name: "Milagrosa",
    category: "Traditional",
    unit: "kg",
    averagePrice: 120,
    minPrice: 90,
    maxPrice: 160,
    notes: "Traditional aromatic specialty rice, not an NSIC Rc number.",
  },
  {
    id: "gp_11",
    name: "Tinawon",
    category: "Traditional",
    unit: "kg",
    averagePrice: 75,
    minPrice: 60,
    maxPrice: 95,
    notes: "Ifugao heirloom palay grown on rice terraces. Traditional, not NSIC-registered.",
  },
  {
    id: "gp_12",
    name: "Unoy (Kalinga)",
    category: "Traditional",
    unit: "kg",
    averagePrice: 72,
    minPrice: 58,
    maxPrice: 92,
    notes: "Kalinga heirloom palay. Traditional Cordillera variety.",
  },
  {
    id: "gp_13",
    name: "Pirurutong",
    category: "Specialty",
    unit: "kg",
    averagePrice: 85,
    minPrice: 40,
    maxPrice: 120,
    notes: "Traditional glutinous black rice (heirloom). Not a generic “black rice” NSIC entry.",
  },
  {
    id: "gp_14",
    name: "Ominio",
    category: "Specialty",
    unit: "kg",
    averagePrice: 80,
    minPrice: 55,
    maxPrice: 110,
    notes: "Cordillera red heirloom palay. Named variety, not a generic “red rice” class.",
  },
];

export const PALAY_NAMES = PALAY_VARIETIES.map((v) => v.name);

export const PALAY_IMAGES = {
  grain: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80",
  paddy: "https://images.unsplash.com/photo-1500382017462-627f4f541b47?auto=format&fit=crop&w=1200&q=80",
  terrace: "https://images.unsplash.com/photo-1536302912546-fd2028ee96b0?auto=format&fit=crop&w=1200&q=80",
};

export const PALAY_SEED_PRODUCTS = [
  {
    id: "prd_1",
    farmerId: "usr_farmer_1",
    name: "NSIC Rc 222 (Tubigan 18)",
    price: 52,
    stock: 480,
    organic: false,
    harvestDate: "2026-08-08",
    createdHoursAgo: 80,
    image: PALAY_IMAGES.grain,
    description:
      "Newly milled NSIC Rc 222 (Tubigan 18) from irrigated paddies in Nueva Ecija. Clean, aromatic, and suitable for household or restaurant use.",
  },
  {
    id: "prd_2",
    farmerId: "usr_farmer_1",
    name: "NSIC Rc 160 (Tubigan 14)",
    price: 52,
    stock: 160,
    organic: false,
    harvestDate: "2026-08-12",
    createdHoursAgo: 50,
    image: PALAY_IMAGES.paddy,
    description:
      "High-yielding NSIC Rc 160 (Tubigan 14) palay from Green Valley Farm. Irrigated lowland inbred with stable milling recovery.",
  },
  {
    id: "prd_3",
    farmerId: "usr_farmer_2",
    name: "NSIC Rc 216 (Tubigan 17)",
    price: 51,
    stock: 95,
    organic: true,
    harvestDate: "2026-08-13",
    createdHoursAgo: 36,
    image: PALAY_IMAGES.terrace,
    description:
      "Organically grown NSIC Rc 216 (Tubigan 17) from highland paddies. Modern inbred with consistent grain quality.",
  },
  {
    id: "prd_4",
    farmerId: "usr_farmer_2",
    name: "NSIC Rc 226 (Tubigan 19)",
    price: 50,
    stock: 210,
    organic: true,
    harvestDate: "2026-08-11",
    createdHoursAgo: 44,
    image: PALAY_IMAGES.paddy,
    description:
      "NSIC Rc 226 (Tubigan 19) palay, hand-harvested and sun-dried. Irrigated lowland inbred for everyday milling.",
  },
  {
    id: "prd_5",
    farmerId: "usr_farmer_3",
    name: "Dinorado",
    price: 68,
    stock: 140,
    organic: false,
    harvestDate: "2026-08-14",
    createdHoursAgo: 20,
    image: PALAY_IMAGES.grain,
    description:
      "Traditional Dinorado palay with a distinct aroma. A local specialty variety, not an NSIC Rc number.",
  },
  {
    id: "prd_6",
    farmerId: "usr_farmer_3",
    name: "Milagrosa",
    price: 145,
    stock: 60,
    organic: false,
    harvestDate: "2026-08-10",
    createdHoursAgo: 28,
    image: PALAY_IMAGES.terrace,
    description:
      "Traditional aromatic Milagrosa rice. Specialty palay priced for its grain quality and limited harvest.",
  },
  {
    id: "prd_7",
    farmerId: "usr_farmer_4",
    name: "NSIC Rc 300 (Tubigan 24)",
    price: 22,
    stock: 800,
    organic: false,
    harvestDate: "2026-08-09",
    createdHoursAgo: 18,
    image: PALAY_IMAGES.paddy,
    description:
      "Farmgate NSIC Rc 300 (Tubigan 24) palay. Modern irrigated inbred for milling or inventory holding.",
  },
  {
    id: "prd_8",
    farmerId: "usr_farmer_4",
    name: "Pirurutong",
    price: 48,
    stock: 75,
    organic: true,
    harvestDate: "2026-08-14",
    createdHoursAgo: 10,
    image: PALAY_IMAGES.grain,
    description:
      "Traditional glutinous Pirurutong (black rice heirloom). Named variety — not a generic black-rice class or NSIC entry.",
  },
];

const LEGACY_CROP_MAP = {
  "premium white rice": "NSIC Rc 222 (Tubigan 18)",
  "red onion": "NSIC Rc 160 (Tubigan 14)",
  "highland tomato": "NSIC Rc 216 (Tubigan 17)",
  "crisp cabbage": "NSIC Rc 226 (Tubigan 19)",
  "lakatan banana": "Dinorado",
  "carabao mango": "Milagrosa",
  "yellow corn": "NSIC Rc 300 (Tubigan 24)",
  "long eggplant": "Pirurutong",
};

export function normalizeCropName(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function isPalayVariety(name) {
  const n = normalizeCropName(name);
  return PALAY_VARIETIES.some((v) => normalizeCropName(v.name) === n);
}

export function remapLegacyCropName(name) {
  const n = normalizeCropName(name);
  if (LEGACY_CROP_MAP[n]) return LEGACY_CROP_MAP[n];
  const match = PALAY_VARIETIES.find((v) => normalizeCropName(v.name) === n);
  return match ? match.name : null;
}

export function palayVarietyByName(name) {
  const mapped = remapLegacyCropName(name) || name;
  return PALAY_VARIETIES.find((v) => normalizeCropName(v.name) === normalizeCropName(mapped)) || null;
}

export function palayCategory(category, name) {
  const variety = palayVarietyByName(name);
  if (variety) return variety.category;
  if (PALAY_CATEGORIES.includes(category)) return category;
  return "Modern inbred";
}

export function clampToGuide(price, variety) {
  const n = Number(price);
  if (!variety) return n;
  if (!Number.isFinite(n)) return variety.averagePrice;
  return Math.min(variety.maxPrice, Math.max(variety.minPrice, n));
}

export function fallbackPalayVariety(product) {
  const matched = palayVarietyByName(product?.name);
  if (matched) return matched;
  const cat = String(product?.category || "").toLowerCase();
  if (cat.includes("fruit")) return PALAY_VARIETIES.find((v) => v.name === "Dinorado");
  if (cat.includes("veg") || cat.includes("root") || cat.includes("herb")) {
    return PALAY_VARIETIES.find((v) => v.id === "gp_2");
  }
  return PALAY_VARIETIES[0];
}

export function looksLikeRiceVariety(name) {
  return isPalayVariety(name) || /nsic|\btubigan\b|\bpalay\b|\brc\s*\d+|dinorado|milagrosa|tinawon|unoy|pirurutong|ominio|\brice\b/i.test(String(name || ""));
}

export function nonPalayError(name) {
  const n = String(name || "").trim();
  if (!n || isPalayVariety(n)) return "";
  if (/^(black|red|white|brown)\s+rice$/i.test(n)) {
    return "Use a named rice variety (for example Pirurutong or Ominio), not a generic rice color class.";
  }
  if (/\b(onion|tomato|cabbage|banana|mango|eggplant|corn|potato|carrot|garlic|lettuce|ampalaya|okra|papaya|pineapple)\b/i.test(n)
    && !/\b(rice|palay|nsic|tubigan|dinorado|milagrosa|tinawon|unoy|pirurutong|ominio)\b/i.test(n)) {
    return "PalayUP only lists palay (rice) varieties.";
  }
  return "";
}

export function shouldDropGuideName(name) {
  if (isPalayVariety(name)) return false;
  const remapped = remapLegacyCropName(name);
  if (remapped && remapped !== name) return true;
  if (nonPalayError(name)) return true;
  return !looksLikeRiceVariety(name);
}
