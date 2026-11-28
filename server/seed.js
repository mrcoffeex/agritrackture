import crypto from "crypto";
import { PALAY_SEED_PRODUCTS, PALAY_VARIETIES } from "./crops.js";

export const hash = (value) =>
  crypto.createHash("sha256").update(String(value)).digest("hex");

const hoursAgo = (hours) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

export function createSeed() {
  const users = [
    {
      id: "usr_admin",
      name: "Elena Cruz",
      email: "admin@palayapp.com",
      password: hash("Admin@123"),
      role: "admin",
      phone: "+63 917 555 0100",
      avatar: "EC",
      location: {
        address: "PalayUP HQ, 8 Harvest Tower",
        city: "Quezon City",
        province: "Metro Manila",
        lat: 14.676,
        lng: 121.0437,
      },
      status: "active",
      createdAt: hoursAgo(720),
    },
    {
      id: "usr_farmer_1",
      name: "Rosa Mendoza",
      farmName: "Green Valley Farm",
      email: "rosa@palayapp.com",
      password: hash("Farmer@123"),
      role: "farmer",
      phone: "+63 918 221 4470",
      avatar: "RM",
      location: {
        address: "Sitio Maligaya, Brgy. Palusapis",
        city: "Science City of Muñoz",
        province: "Nueva Ecija",
        lat: 15.7167,
        lng: 120.9,
      },
      verified: true,
      status: "active",
      createdAt: hoursAgo(400),
    },
    {
      id: "usr_farmer_2",
      name: "Juan Dela Cruz",
      farmName: "Highland Harvest",
      email: "juan@palayapp.com",
      password: hash("Farmer@123"),
      role: "farmer",
      phone: "+63 927 334 8812",
      avatar: "JD",
      location: {
        address: "Km 5 Pico Road",
        city: "La Trinidad",
        province: "Benguet",
        lat: 16.455,
        lng: 120.59,
      },
      verified: true,
      status: "active",
      createdAt: hoursAgo(380),
    },
    {
      id: "usr_farmer_3",
      name: "Maria Santos",
      farmName: "Sunshine Orchard",
      email: "maria@palayapp.com",
      password: hash("Farmer@123"),
      role: "farmer",
      phone: "+63 919 776 2201",
      avatar: "MS",
      location: {
        address: "Purok 4, Brgy. Bago Aplaya",
        city: "Davao City",
        province: "Davao del Sur",
        lat: 7.0731,
        lng: 125.6128,
      },
      verified: true,
      status: "active",
      createdAt: hoursAgo(300),
    },
    {
      id: "usr_farmer_4",
      name: "Pedro Ramirez",
      farmName: "Cornucopia Fields",
      email: "pedro@palayapp.com",
      password: hash("Farmer@123"),
      role: "farmer",
      phone: "+63 915 442 1188",
      avatar: "PR",
      location: {
        address: "Purok 2, Brgy. Lumbo",
        city: "Valencia",
        province: "Bukidnon",
        lat: 7.9064,
        lng: 125.0942,
      },
      verified: false,
      status: "active",
      createdAt: hoursAgo(120),
    },
    {
      id: "usr_buyer_1",
      name: "Ana Reyes",
      email: "ana@palayapp.com",
      password: hash("Buyer@123"),
      role: "buyer",
      phone: "+63 916 880 3344",
      avatar: "AR",
      location: {
        address: "22 Maginhawa Street",
        city: "Quezon City",
        province: "Metro Manila",
        lat: 14.647,
        lng: 121.058,
      },
      status: "active",
      createdAt: hoursAgo(90),
    },
    {
      id: "usr_buyer_2",
      name: "Carlo Lim",
      email: "carlo@palayapp.com",
      password: hash("Buyer@123"),
      role: "buyer",
      phone: "+63 917 221 0098",
      avatar: "CL",
      location: {
        address: "Unit 12B, Poblacion",
        city: "Makati",
        province: "Metro Manila",
        lat: 14.5547,
        lng: 121.0244,
      },
      status: "active",
      createdAt: hoursAgo(70),
    },
    {
      id: "usr_buyer_3",
      name: "Lisa Tan",
      email: "lisa@palayapp.com",
      password: hash("Buyer@123"),
      role: "buyer",
      phone: "+63 928 665 4410",
      avatar: "LT",
      location: {
        address: "Colon Street, Brgy. Santo Niño",
        city: "Cebu City",
        province: "Cebu",
        lat: 10.3157,
        lng: 123.8854,
      },
      status: "active",
      createdAt: hoursAgo(40),
    },
  ];

  const products = PALAY_SEED_PRODUCTS.map((p) => {
    const variety = PALAY_VARIETIES.find((v) => v.name === p.name);
    return {
      id: p.id,
      farmerId: p.farmerId,
      name: p.name,
      category: variety?.category || "Modern inbred",
      description: p.description,
      unit: "kg",
      price: p.price,
      stock: p.stock,
      image: p.image,
      harvestDate: p.harvestDate,
      organic: p.organic,
      status: "active",
      createdAt: hoursAgo(p.createdHoursAgo),
    };
  });

  const guidePrices = PALAY_VARIETIES.map((v, i) => ({
    ...v,
    updatedAt: hoursAgo(6 - Math.min(i, 5)),
  }));

  const orders = [
    {
      id: "ord_1001",
      buyerId: "usr_buyer_1",
      farmerId: "usr_farmer_1",
      items: [{ productId: "prd_1", name: "NSIC Rc 222 (Tubigan 18)", qty: 25, unit: "kg", price: 52 }],
      total: 1300,
      status: "preparing",
      queuePosition: 1,
      notes: "Please mill extra-clean. Pickup Friday morning.",
      createdAt: hoursAgo(30),
      updatedAt: hoursAgo(4),
      statusHistory: [
        { status: "queued", at: hoursAgo(30), note: "Order placed by buyer" },
        { status: "confirmed", at: hoursAgo(28), note: "Farmer confirmed stock" },
        { status: "preparing", at: hoursAgo(4), note: "Milling in progress" },
      ],
    },
    {
      id: "ord_1002",
      buyerId: "usr_buyer_2",
      farmerId: "usr_farmer_1",
      items: [{ productId: "prd_2", name: "NSIC Rc 160 (Tubigan 14)", qty: 10, unit: "kg", price: 52 }],
      total: 520,
      status: "queued",
      queuePosition: 2,
      notes: "Need for weekend service.",
      createdAt: hoursAgo(8),
      updatedAt: hoursAgo(8),
      statusHistory: [{ status: "queued", at: hoursAgo(8), note: "Order placed by buyer" }],
    },
    {
      id: "ord_1003",
      buyerId: "usr_buyer_1",
      farmerId: "usr_farmer_2",
      items: [
        { productId: "prd_3", name: "NSIC Rc 216 (Tubigan 17)", qty: 8, unit: "kg", price: 51 },
        { productId: "prd_4", name: "NSIC Rc 226 (Tubigan 19)", qty: 6, unit: "kg", price: 50 },
      ],
      total: 708,
      status: "ready",
      queuePosition: 1,
      notes: "Restaurant restock.",
      createdAt: hoursAgo(20),
      updatedAt: hoursAgo(2),
      statusHistory: [
        { status: "queued", at: hoursAgo(20), note: "Order placed by buyer" },
        { status: "confirmed", at: hoursAgo(18), note: "Accepted" },
        { status: "preparing", at: hoursAgo(10), note: "Sorted and packed" },
        { status: "ready", at: hoursAgo(2), note: "Ready for pickup at farm stall" },
      ],
    },
    {
      id: "ord_1004",
      buyerId: "usr_buyer_3",
      farmerId: "usr_farmer_3",
      items: [{ productId: "prd_5", name: "Dinorado", qty: 15, unit: "kg", price: 68 }],
      total: 1020,
      status: "completed",
      queuePosition: 0,
      notes: "",
      createdAt: hoursAgo(72),
      updatedAt: hoursAgo(24),
      statusHistory: [
        { status: "queued", at: hoursAgo(72), note: "Order placed by buyer" },
        { status: "confirmed", at: hoursAgo(70), note: "Accepted" },
        { status: "preparing", at: hoursAgo(48), note: "Packed" },
        { status: "ready", at: hoursAgo(36), note: "Ready" },
        { status: "completed", at: hoursAgo(24), note: "Buyer collected palay" },
      ],
    },
    {
      id: "ord_1005",
      buyerId: "usr_buyer_2",
      farmerId: "usr_farmer_3",
      items: [{ productId: "prd_6", name: "Milagrosa", qty: 5, unit: "kg", price: 145 }],
      total: 725,
      status: "confirmed",
      queuePosition: 1,
      notes: "Prefer slightly ripe.",
      createdAt: hoursAgo(12),
      updatedAt: hoursAgo(9),
      statusHistory: [
        { status: "queued", at: hoursAgo(12), note: "Order placed by buyer" },
        { status: "confirmed", at: hoursAgo(9), note: "Sacks tagged for milling" },
      ],
    },
    {
      id: "ord_1006",
      buyerId: "usr_buyer_3",
      farmerId: "usr_farmer_4",
      items: [{ productId: "prd_7", name: "NSIC Rc 300 (Tubigan 24)", qty: 50, unit: "kg", price: 22 }],
      total: 1100,
      status: "queued",
      queuePosition: 1,
      notes: "For small store weekly stock.",
      createdAt: hoursAgo(3),
      updatedAt: hoursAgo(3),
      statusHistory: [{ status: "queued", at: hoursAgo(3), note: "Order placed by buyer" }],
    },
  ];

  const conversations = [
    {
      id: "con_1",
      farmerId: "usr_farmer_1",
      buyerId: "usr_buyer_1",
      lastMessage: "Rice will be milled by 8am. Farm is along Palusapis road.",
      lastAt: hoursAgo(3),
    },
    {
      id: "con_2",
      farmerId: "usr_farmer_2",
      buyerId: "usr_buyer_1",
      lastMessage: "Tubigan 17 and Tubigan 19 are packed. See you at the farm stall.",
      lastAt: hoursAgo(2),
    },
    {
      id: "con_3",
      farmerId: "usr_farmer_3",
      buyerId: "usr_buyer_2",
      lastMessage: "I can set aside the more aromatic Milagrosa sacks as requested.",
      lastAt: hoursAgo(7),
    },
  ];

  const messages = [
    { id: "msg_1", conversationId: "con_1", senderId: "usr_buyer_1", text: "Hi Rosa, can I pick up the rice this Friday?", createdAt: hoursAgo(29) },
    { id: "msg_2", conversationId: "con_1", senderId: "usr_farmer_1", text: "Yes, Friday morning works. I'll mill a clean 25kg sack.", createdAt: hoursAgo(28) },
    { id: "msg_3", conversationId: "con_1", senderId: "usr_farmer_1", text: "Rice will be milled by 8am. Farm is along Palusapis road.", createdAt: hoursAgo(3) },
    { id: "msg_4", conversationId: "con_2", senderId: "usr_buyer_1", text: "Juan, is the Tubigan 17 order ready?", createdAt: hoursAgo(5) },
    { id: "msg_5", conversationId: "con_2", senderId: "usr_farmer_2", text: "Tubigan 17 and Tubigan 19 are packed. See you at the farm stall.", createdAt: hoursAgo(2) },
    { id: "msg_6", conversationId: "con_3", senderId: "usr_buyer_2", text: "Please choose Milagrosa that can be milled in 2 days.", createdAt: hoursAgo(11) },
    { id: "msg_7", conversationId: "con_3", senderId: "usr_farmer_3", text: "I can set aside the more aromatic Milagrosa sacks as requested.", createdAt: hoursAgo(7) },
  ];

  const notifications = [
    { id: "ntf_1", userId: "usr_admin", title: "New farmer registered", body: "Pedro Ramirez joined as Cornucopia Fields.", type: "user", read: false, createdAt: hoursAgo(120) },
    { id: "ntf_2", userId: "usr_admin", title: "Guide prices due for review", body: "Dinorado and Milagrosa averages were last checked today.", type: "pricing", read: false, createdAt: hoursAgo(4) },
    { id: "ntf_3", userId: "usr_farmer_1", title: "New order in queue", body: "Carlo Lim ordered 10kg NSIC Rc 160 (Tubigan 14).", type: "order", read: false, createdAt: hoursAgo(8) },
    { id: "ntf_4", userId: "usr_farmer_1", title: "Buyer message", body: "Ana Reyes asked about Friday pickup.", type: "chat", read: true, createdAt: hoursAgo(29) },
    { id: "ntf_5", userId: "usr_buyer_1", title: "Order preparing", body: "Green Valley Farm is milling your rice order.", type: "order", read: false, createdAt: hoursAgo(4) },
    { id: "ntf_6", userId: "usr_buyer_1", title: "Order ready", body: "Highland Harvest packed your palay.", type: "order", read: false, createdAt: hoursAgo(2) },
    { id: "ntf_7", userId: "usr_buyer_2", title: "Order confirmed", body: "Sunshine Orchard confirmed your Milagrosa.", type: "order", read: true, createdAt: hoursAgo(9) },
    { id: "ntf_8", userId: "usr_farmer_4", title: "New order in queue", body: "Lisa Tan ordered 50kg NSIC Rc 300 (Tubigan 24).", type: "order", read: false, createdAt: hoursAgo(3) },
    { id: "ntf_9", userId: "usr_farmer_2", title: "Order marked ready", body: "Ana Reyes can now collect Tubigan 17 and Tubigan 19.", type: "order", read: true, createdAt: hoursAgo(2) },
  ];

  const settings = {
    appName: "PalayUP",
    tagline: "Fair farm prices. Direct from the field.",
    supportEmail: "hello@palayapp.com",
    supportPhone: "+63 917 555 0100",
    allowRegistration: true,
    guidePriceNote:
      "Guide prices are weekly market averages uploaded by PalayUP. Farmers must set listing prices within each product’s min–max range so buyers see a fair comparison.",
    noPaymentNote:
      "PalayUP does not process payments. Buyers contact the farmer using the listed phone and location to arrange pickup or delivery.",
    orderFlow: ["queued", "confirmed", "preparing", "ready", "completed"],
    citiesServed: ["Nueva Ecija", "Benguet", "Davao del Sur", "Bukidnon", "Metro Manila", "Cebu"],
  };

  return {
    users,
    products,
    guidePrices,
    orders,
    conversations,
    messages,
    notifications,
    settings,
    sessions: {},
    nextId: 2000,
  };
}
