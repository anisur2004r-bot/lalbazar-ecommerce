/**
 * LalBazar localStorage Data Layer
 * 
 * This module provides a complete frontend-only data management system
 * using localStorage. It's designed so that a real backend/API can
 * replace it later without changing the component code.
 */

import type { Product, Category, Order, Coupon, Banner, Settings, Address, Review } from "./types";

const STORAGE_KEY = "lalbazar_data_v1";

// ============================================================
// TYPES
// ============================================================

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string; // demo only - NOT secure
  role: "CUSTOMER" | "ADMIN";
  avatar?: string | null;
  createdAt: string;
  addresses: Address[];
  orders: string[]; // order IDs
}

export interface AppData {
  products: Product[];
  categories: Category[];
  orders: Order[];
  coupons: Coupon[];
  banners: Banner[];
  customers: Customer[];
  reviews: Review[];
  settings: Settings;
}

// ============================================================
// SEED DATA
// ============================================================

const IMG = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

function generateId(prefix = ""): string {
  return prefix + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

function generateOrderNumber(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `LB${y}${m}${d}${rnd}`;
}

const CATEGORIES_SEED: Category[] = [
  { id: "cat_grocery", name: "Grocery & Staples", nameBn: "মুদি ও প্রধান সামগ্রী", slug: "grocery", icon: "🛒", parentId: null, order: 0, featured: true, children: [
    { id: "cat_rice", name: "Rice & Rice Products", nameBn: "চাল", slug: "rice", icon: "🌾", parentId: "cat_grocery", order: 0, featured: false },
    { id: "cat_oil", name: "Cooking Oil & Ghee", nameBn: "রান্নার তেল ও ঘি", slug: "cooking-oil", icon: "🫗", parentId: "cat_grocery", order: 1, featured: false },
    { id: "cat_lentils", name: "Lentils & Pulses", nameBn: "ডাল", slug: "lentils", icon: "🫘", parentId: "cat_grocery", order: 2, featured: false },
    { id: "cat_spices", name: "Spices & Masala", nameBn: "মসলা", slug: "spices", icon: "🌶️", parentId: "cat_grocery", order: 3, featured: false },
  ]},
  { id: "cat_dairy", name: "Dairy & Fresh", nameBn: "ডেইরি ও তাজা", slug: "dairy-fresh", icon: "🥛", parentId: null, order: 1, featured: true, children: [
    { id: "cat_milk", name: "Milk & Dairy", nameBn: "দুধ ও ডেইরি", slug: "milk", icon: "🥛", parentId: "cat_dairy", order: 0, featured: false },
    { id: "cat_vegetables", name: "Vegetables", nameBn: "শাকসবজি", slug: "vegetables", icon: "🥬", parentId: "cat_dairy", order: 1, featured: false },
    { id: "cat_fruits", name: "Fruits", nameBn: "ফল", slug: "fruits", icon: "🍎", parentId: "cat_dairy", order: 2, featured: false },
  ]},
  { id: "cat_personal", name: "Personal Care", nameBn: "ব্যক্তিগত যত্ন", slug: "personal-care", icon: "🧴", parentId: null, order: 2, featured: true, children: [
    { id: "cat_bath", name: "Bath & Body", nameBn: "স্নান ও শরীর", slug: "bath-body", icon: "🧼", parentId: "cat_personal", order: 0, featured: false },
  ]},
  { id: "cat_electronics", name: "Electronics", nameBn: "ইলেকট্রনিক্স", slug: "electronics", icon: "📱", parentId: null, order: 3, featured: true, children: [
    { id: "cat_mobiles", name: "Mobiles & Tablets", nameBn: "মোবাইল ও ট্যাবলেট", slug: "mobiles", icon: "📱", parentId: "cat_electronics", order: 0, featured: false },
    { id: "cat_audio", name: "Audio & Headphones", nameBn: "অডিও ও হেডফোন", slug: "audio", icon: "🎧", parentId: "cat_electronics", order: 1, featured: false },
  ]},
  { id: "cat_fashion", name: "Fashion", nameBn: "ফ্যাশন", slug: "fashion", icon: "👕", parentId: null, order: 4, featured: true, children: [
    { id: "cat_mens", name: "Men's Wear", nameBn: "পুরুষ পোশাক", slug: "mens-wear", icon: "👔", parentId: "cat_fashion", order: 0, featured: false },
    { id: "cat_footwear", name: "Footwear", nameBn: "ফুটওয়্যার", slug: "footwear", icon: "👟", parentId: "cat_fashion", order: 1, featured: false },
  ]},
  { id: "cat_beauty", name: "Beauty & Health", nameBn: "সৌন্দর্য ও স্বাস্থ্য", slug: "beauty-health", icon: "💄", parentId: null, order: 5, featured: true, children: [
    { id: "cat_fragrance", name: "Fragrance", nameBn: "ফ্র্যাগরেন্স", slug: "fragrance", icon: "🌸", parentId: "cat_beauty", order: 0, featured: false },
  ]},
];

function makeProduct(
  name: string, nameBn: string, categoryId: string, categoryName: string,
  brand: string, unit: string, regularPrice: number, salePrice: number | null,
  stock: number, imageId: string, flags: Partial<Pick<Product, "isFeatured" | "isBestSeller" | "isNewArrival" | "isSpecialOffer">> = {},
  shortDesc?: string, description?: string, tags?: string
): Product {
  return {
    id: generateId("prod_"),
    name, nameBn, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    description: description || `${name} - High quality product from LalBazar. Sourced from trusted suppliers in Bangladesh.`,
    shortDesc: shortDesc || `${brand} ${name}`,
    categoryId, categoryName,
    brand, unit,
    regularPrice, salePrice,
    stock, weight: null,
    images: [IMG(imageId)],
    tags: tags || name.toLowerCase().split(" ").join(","),
    rating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
    reviewCount: Math.floor(Math.random() * 50),
    soldCount: Math.floor(Math.random() * 500),
    isFeatured: !!flags.isFeatured,
    isBestSeller: !!flags.isBestSeller,
    isNewArrival: !!flags.isNewArrival,
    isSpecialOffer: !!flags.isSpecialOffer,
    isActive: true,
  };
}

const PRODUCTS_SEED: Product[] = [
  makeProduct("Miniket Rice Premium 5kg", "মিনিকেট চাল ৫ কেজি", "cat_rice", "Rice & Rice Products", "Pran", "5 kg", 720, 685, 200, "photo-1586201375761-83865001e31c", { isBestSeller: true, isFeatured: true }, "Premium long grain white rice", "Premium quality Miniket rice, carefully selected and polished. Perfect for everyday meals. Long grain, fragrant and fluffy when cooked.", "rice,grocery,staple"),
  makeProduct("Soyabean Oil 5 Litre", "সয়াবিন তেল ৫ লিটার", "cat_oil", "Cooking Oil & Ghee", "Fresh", "5 L", 1180, 1120, 120, "photo-1474919027084-26b8d4c2e7d6", { isBestSeller: true, isFeatured: true }, "Refined soyabean cooking oil", "Refined soyabean cooking oil, cholesterol free and rich in Vitamin E. Light and healthy for daily cooking.", "oil,grocery,cooking"),
  makeProduct("Red Lentil (Masoor Dal) 1kg", "মসুর ডাল ১ কেজি", "cat_lentils", "Lentils & Pulses", "ACI Pure", "1 kg", 145, 130, 200, "photo-1599909533730-c4e0f3a3a3a3", { isFeatured: true }, "Premium quality red lentils", "Premium quality red lentils. Quick cooking, protein-rich, perfect for everyday dal.", "lentils,dal,grocery"),
  makeProduct("Tea Leaves Premium 400g", "চা পাতা ৪০০ গ্রাম", "cat_spices", "Spices & Masala", "Ispahani", "400 g", 280, 265, 250, "photo-1597318181409-cf64d0b5d8a2", { isBestSeller: true, isFeatured: true }, "Premium blended tea leaves", "Premium blended tea leaves for strong, aromatic tea. 400g pack.", "tea,grocery,beverage"),
  makeProduct("Turmeric Powder 200g", "হলুদ গুঁড়া ২০০ গ্রাম", "cat_spices", "Spices & Masala", "Pran", "200 g", 70, 62, 300, "photo-1596040033229-a9821ebd05e5", {}, "Pure turmeric powder", "Pure turmeric powder, no artificial color. Adds rich color and aroma.", "spices,turmeric,grocery"),
  makeProduct("Fresh Liquid Milk 1 Litre", "তরল দুধ ১ লিটার", "cat_milk", "Milk & Dairy", "Milk Vita", "1 L", 90, null, 180, "photo-1563636619-e9ffb3fb4d56", { isBestSeller: true, isFeatured: true }, "Pasteurized fresh liquid milk", "Pasteurized fresh liquid milk. Rich and creamy. Best for tea, coffee, and cooking.", "milk,dairy,fresh"),
  makeProduct("Farm Eggs (12 pcs)", "ডিম ১২টি", "cat_milk", "Milk & Dairy", "", "12 pcs", 165, 155, 200, "photo-1582722872445-44dc5f7e3c8f", { isBestSeller: true }, "Fresh farm eggs", "Fresh farm eggs, pack of 12. High protein, nutritious.", "eggs,dairy,protein"),
  makeProduct("Mixed Vegetables Pack", "মিশ্র শাকসবজি প্যাক", "cat_vegetables", "Vegetables", "", "2 kg", 180, 165, 100, "photo-1540420773420-3366772f4999", { isNewArrival: true, isFeatured: true }, "Fresh seasonal vegetables", "Fresh seasonal vegetables mix - potato, tomato, onion, brinjal, pumpkin. 2kg pack.", "vegetables,fresh"),
  makeProduct("Banana 1 Dozen", "কলা ১ ডজন", "cat_fruits", "Fruits", "", "12 pcs", 80, null, 150, "photo-1619566636856-adf1856a9675", { isBestSeller: true }, "Fresh ripe bananas", "Fresh ripe bananas, 1 dozen (12 pcs). Sweet and nutritious.", "fruits,banana,fresh"),
  makeProduct("Apple (Premium) 1kg", "আপেল ১ কেজি", "cat_fruits", "Fruits", "", "1 kg", 280, 250, 100, "photo-1571771894821-ce9b6c11b08e", { isFeatured: true, isSpecialOffer: true }, "Imported premium apples", "Imported premium apples. Crisp, sweet and juicy.", "fruits,apple"),
  makeProduct("Bath Soap Pack of 3", "বাথ সাবান ৩টি", "cat_bath", "Bath & Body", "Meril", "3x100g", 120, 105, 300, "photo-1600857544200-b2f666a9fe2c", { isBestSeller: true }, "Moisturizing bath soap", "Moisturizing bath soap, pack of 3 bars. Gentle on skin.", "soap,personal-care"),
  makeProduct("Smartphone Galaxy A05 128GB", "স্মার্টফোন গ্যালাক্সি A05", "cat_mobiles", "Mobiles & Tablets", "Samsung", "1 pc", 18999, 17499, 25, "photo-1511708178613-38e2f3a3a3a3", { isFeatured: true, isNewArrival: true }, "Samsung Galaxy A05", "Samsung Galaxy A05 with 128GB storage, 6GB RAM, 50MP dual camera, 5000mAh battery, 6.7-inch display. Official warranty.", "phone,smartphone,electronics,samsung"),
  makeProduct("Wireless Earbuds Pro", "ওয়্যারলেস ইয়ারবাডস প্রো", "cat_audio", "Audio & Headphones", "Xiaomi", "1 pc", 2499, 1999, 50, "photo-1505740420928-5e560c81d6e5", { isBestSeller: true, isSpecialOffer: true }, "Bluetooth 5.3 wireless earbuds", "Bluetooth 5.3 wireless earbuds with active noise cancellation. 30 hour battery life with charging case.", "earbuds,audio,electronics"),
  makeProduct("Smart LED TV 43 inch Full HD", "স্মার্ট এলইডি টিভি ৪৩ ইঞ্চি", "cat_mobiles", "Mobiles & Tablets", "Walton", "1 pc", 32999, 29999, 15, "photo-1593359677877-a8de6684f1b1f", { isFeatured: true, isSpecialOffer: true }, "43 inch Full HD smart LED TV", '43 inch Full HD smart LED TV with Android, built-in WiFi, Netflix, YouTube. 1 year warranty.', "tv,smart-tv,electronics"),
  makeProduct("Men's Casual Shirt - Blue", "পুরুষদের ক্যাজুয়াল শার্ট", "cat_mens", "Men's Wear", "Easy", "1 pc", 1290, 990, 60, "photo-1602810318383-e386cc2a3ccf", { isFeatured: true, isSpecialOffer: true }, "Premium cotton casual shirt", "Premium cotton casual shirt for men. Comfortable fit, machine washable. Available in multiple sizes.", "shirt,fashion,men"),
  makeProduct("Sports Running Shoes", "স্পোর্টস রানিং শুজ", "cat_footwear", "Footwear", "Bata", "1 pair", 2499, 1999, 50, "photo-1542291026-7eec264c27ff", { isBestSeller: true, isFeatured: true }, "Lightweight running shoes", "Lightweight running shoes with cushioned sole and breathable mesh upper. Unisex.", "shoes,footwear,fashion,sports"),
  makeProduct("Eau de Parfum 100ml", "ইয়া দ্য পারফিউম ১০০মিলি", "cat_fragrance", "Fragrance", "AX Black", "100 ml", 2990, 2490, 35, "photo-1541643600914-78b084683601", { isSpecialOffer: true, isFeatured: true }, "Long lasting eau de parfum", "Long lasting eau de parfum for men. Woody and spicy notes. 100ml bottle.", "perfume,beauty,fragrance"),
  makeProduct("Detergent Powder 2kg", "ডিটারজেন্ট পাউডার ২ কেজি", "cat_bath", "Bath & Body", "Surf Excel", "2 kg", 380, 350, 200, "photo-1583947215259-8a4d1b1b1f1f", { isBestSeller: true, isFeatured: true }, "Powerful detergent powder", "Powerful detergent powder for tough stain removal. 2kg pack.", "detergent,cleaning"),
  makeProduct("Instant Noodles 8 Pack", "ইনস্ট্যান্ট নুডলস ৮ প্যাক", "cat_spices", "Spices & Masala", "Maggi", "8 pack", 120, null, 350, "photo-1612929633738-9e1f1b1f1b1f", { isBestSeller: true }, "Quick cooking instant noodles", "Quick cooking instant noodles, pack of 8. Tasty masala flavor.", "noodles,snacks,instant"),
  makeProduct("3D Biscuits Family Pack", "থ্রিডি বিস্কুট ফ্যামিলি প্যাক", "cat_spices", "Spices & Masala", "Energy", "300 g", 60, 55, 400, "photo-1558961363-fa8fdf809355", { isNewArrival: true }, "Crunchy coconut biscuits", "Crunchy coconut biscuits, family pack. Loved by all ages.", "biscuits,snacks"),
];

const BANNERS_SEED: Banner[] = [
  { id: generateId("ban_"), title: "Mega Grocery Sale", subtitle: "Up to 30% off on daily essentials", image: IMG("photo-1604719312566-8912e9227c6a", 1400), link: "shop?category=grocery", buttonText: "Shop Now", position: "HERO", order: 1 },
  { id: generateId("ban_"), title: "Fresh Fruits & Vegetables", subtitle: "Farm fresh, delivered daily", image: IMG("photo-1610348725531-843dff563e2c", 1400), link: "shop?category=dairy-fresh", buttonText: "Order Fresh", position: "HERO", order: 2 },
  { id: generateId("ban_"), title: "Smart Electronics Festival", subtitle: "Latest gadgets at best prices", image: IMG("photo-1498049794561-7780e7231661", 1400), link: "shop?category=electronics", buttonText: "Explore", position: "HERO", order: 3 },
  { id: generateId("ban_"), title: "Fashion Week Special", subtitle: "Style up for the season", image: IMG("photo-1483985988355-763728e1935b", 1400), link: "shop?category=fashion", buttonText: "Shop Fashion", position: "HERO", order: 4 },
];

const COUPONS_SEED: Coupon[] = [
  { id: generateId("cpn_"), code: "WELCOME10", type: "PERCENTAGE", value: 10, minOrder: 500, maxDiscount: 200, usageLimit: 100, usedCount: 5, startDate: new Date(Date.now() - 30 * 86400000).toISOString(), endDate: new Date(Date.now() + 60 * 86400000).toISOString(), isActive: true },
  { id: generateId("cpn_"), code: "LALBAZAR50", type: "FIXED", value: 50, minOrder: 500, usageLimit: 200, usedCount: 12, startDate: new Date(Date.now() - 30 * 86400000).toISOString(), endDate: new Date(Date.now() + 60 * 86400000).toISOString(), isActive: true },
  { id: generateId("cpn_"), code: "MEGA100", type: "FIXED", value: 100, minOrder: 1000, usageLimit: 100, usedCount: 3, startDate: new Date(Date.now() - 15 * 86400000).toISOString(), endDate: new Date(Date.now() + 15 * 86400000).toISOString(), isActive: true },
];

const CUSTOMERS_SEED: Customer[] = [
  { id: "cust_admin", name: "LalBazar Admin", email: "admin@lalbazar.com", phone: "01700000000", password: "admin123", role: "ADMIN", avatar: null, createdAt: new Date(Date.now() - 90 * 86400000).toISOString(), addresses: [], orders: [] },
  { id: "cust_demo", name: "Demo Customer", email: "demo@lalbazar.com", phone: "01711111111", password: "demo123", role: "CUSTOMER", avatar: null, createdAt: new Date(Date.now() - 60 * 86400000).toISOString(), addresses: [{ id: generateId("addr_"), name: "Demo Customer", phone: "01711111111", district: "Dhaka", area: "Mohammadpur", addressLine: "House 12, Road 5, Mohammadpur, Dhaka 1207", landmark: "Near Plaza Market", isDefault: true }], orders: [] },
  { id: "cust_ahmed", name: "Ahmed Rahman", email: "ahmed@gmail.com", phone: "01822222222", password: "password123", role: "CUSTOMER", avatar: null, createdAt: new Date(Date.now() - 45 * 86400000).toISOString(), addresses: [{ id: generateId("addr_"), name: "Ahmed Rahman", phone: "01822222222", district: "Dhaka", area: "Gulshan", addressLine: "House 45, Road 11, Gulshan-1, Dhaka 1212", landmark: "Next to Gulshan Circle 1", isDefault: true }], orders: [] },
  { id: "cust_fatima", name: "Fatima Begum", email: "fatima@gmail.com", phone: "01933333333", password: "password123", role: "CUSTOMER", avatar: null, createdAt: new Date(Date.now() - 20 * 86400000).toISOString(), addresses: [{ id: generateId("addr_"), name: "Fatima Begum", phone: "01933333333", district: "Chattogram", area: "Sadar", addressLine: "Flat B3, GEC Circle, Chattogram", landmark: "Opposite GEC Mosque", isDefault: true }], orders: [] },
];

function makeOrders(products: Product[], customers: Customer[]): Order[] {
  const statuses = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];
  const orders: Order[] = [];
  for (let i = 0; i < 12; i++) {
    const customer = customers[Math.floor(Math.random() * customers.length)];
    const itemCount = Math.floor(Math.random() * 3) + 1;
    const items = [];
    let subtotal = 0;
    for (let j = 0; j < itemCount; j++) {
      const p = products[Math.floor(Math.random() * products.length)];
      const qty = Math.floor(Math.random() * 3) + 1;
      const price = p.salePrice ?? p.regularPrice;
      const lineTotal = price * qty;
      subtotal += lineTotal;
      items.push({ id: generateId("itm_"), productId: p.id, name: p.name, image: p.images[0], price, quantity: qty, unit: p.unit, subtotal: lineTotal });
    }
    const deliveryCharge = subtotal >= 2000 ? 0 : 60;
    const discount = Math.random() > 0.7 ? 50 : 0;
    const total = Math.max(0, subtotal - discount) + deliveryCharge;
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const daysAgo = Math.floor(Math.random() * 30);
    const createdAt = new Date(Date.now() - daysAgo * 86400000);
    orders.push({ id: generateId("ord_"), orderNumber: generateOrderNumber(), customerName: customer.name, customerPhone: customer.phone, customerEmail: customer.email, shippingName: customer.name, shippingPhone: customer.phone, shippingAddress: customer.addresses[0]?.addressLine || "123 Main Street", shippingDistrict: customer.addresses[0]?.district || "Dhaka", shippingArea: customer.addresses[0]?.area || "Gulshan", subtotal, discount, deliveryCharge, total, paymentMethod: ["COD", "BKASH", "NAGAD"][Math.floor(Math.random() * 3)], paymentStatus: status === "DELIVERED" ? "PAID" : "UNPAID", status, couponCode: discount > 0 ? "LALBAZAR50" : null, trackingNumber: ["SHIPPED", "DELIVERED"].includes(status) ? `LB${Date.now().toString(36).toUpperCase()}` : null, notes: null, cancelReason: status === "CANCELLED" ? "Customer cancelled" : null, createdAt: createdAt.toISOString(), updatedAt: new Date(Date.now() - Math.max(0, daysAgo - 2) * 86400000).toISOString(), items });
  }
  return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

const SETTINGS_SEED: Settings = {
  id: "settings", siteName: "LalBazar", tagline: "Your Daily Shopping Companion", phone: "+8809613-000000", email: "support@lalbazar.com", address: "Plot 12, Block C, Gulshan-1, Dhaka 1212, Bangladesh", facebook: "https://facebook.com/lalbazar", instagram: "https://instagram.com/lalbazar", youtube: "https://youtube.com/@lalbazar", whatsapp: "+8801700000000", insideDhakaCharge: 60, outsideDhakaCharge: 120, freeDeliveryThreshold: 2000, bkashNumber: "01700000000", nagadNumber: "01700000000",
};

const REVIEWS_SEED: Review[] = [
  { id: generateId("rev_"), userId: "cust_demo", userName: "Demo Customer", productId: "", rating: 5, comment: "Great product, highly recommended!", createdAt: new Date(Date.now() - 10 * 86400000).toISOString() },
  { id: generateId("rev_"), userId: "cust_ahmed", userName: "Ahmed Rahman", productId: "", rating: 4, comment: "Good quality for the price.", createdAt: new Date(Date.now() - 5 * 86400000).toISOString() },
];

function createSeedData(): AppData {
  const products = PRODUCTS_SEED.map(p => ({ ...p }));
  const reviews = REVIEWS_SEED.map(r => ({ ...r, productId: products[0].id }));
  products[0].rating = 4.5;
  products[0].reviewCount = 2;
  const customers = CUSTOMERS_SEED.map(c => ({ ...c }));
  const orders = makeOrders(products, customers);
  orders.forEach((order) => { const customer = customers.find((c) => c.name === order.customerName); if (customer) customer.orders.push(order.id); });
  return { products, categories: CATEGORIES_SEED.map(c => ({ ...c, children: c.children?.map(ch => ({ ...ch, children: undefined })) })), orders, coupons: COUPONS_SEED.map(c => ({ ...c })), banners: BANNERS_SEED.map(b => ({ ...b })), customers, reviews, settings: { ...SETTINGS_SEED } };
}

function getData(): AppData {
  if (typeof window === "undefined") return createSeedData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) { const seed = createSeedData(); localStorage.setItem(STORAGE_KEY, JSON.stringify(seed)); return seed; }
    return JSON.parse(raw) as AppData;
  } catch { return createSeedData(); }
}

function saveData(data: AppData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetData(): AppData {
  const seed = createSeedData();
  if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  return seed;
}

export const dataApi = {
  getProducts(filters?: { category?: string; subcategory?: string; search?: string; featured?: boolean; bestSeller?: boolean; newArrival?: boolean; specialOffer?: boolean; sort?: string; minPrice?: number; maxPrice?: number; brand?: string; inStock?: boolean; page?: number; limit?: number; admin?: boolean; }): { products: Product[]; total: number; page: number; totalPages: number } {
    const data = getData();
    let products = [...data.products];
    if (!filters?.admin) products = products.filter(p => p.isActive);
    if (filters?.category) { const cat = data.categories.find(c => c.slug === filters.category); if (cat) { const catIds = [cat.id, ...(cat.children?.map(c => c.id) || [])]; if (filters.subcategory && filters.subcategory !== filters.category) { const sub = data.categories.find(c => c.slug === filters.subcategory); if (sub) products = products.filter(p => p.categoryId === sub.id); else products = products.filter(p => catIds.includes(p.categoryId)); } else products = products.filter(p => catIds.includes(p.categoryId)); } }
    if (filters?.featured) products = products.filter(p => p.isFeatured);
    if (filters?.bestSeller) products = products.filter(p => p.isBestSeller);
    if (filters?.newArrival) products = products.filter(p => p.isNewArrival);
    if (filters?.specialOffer) products = products.filter(p => p.isSpecialOffer);
    if (filters?.brand) products = products.filter(p => p.brand === filters.brand);
    if (filters?.inStock) products = products.filter(p => p.stock > 0);
    if (filters?.search) { const q = filters.search.toLowerCase(); products = products.filter(p => p.name.toLowerCase().includes(q) || (p.nameBn?.includes(q) ?? false) || p.description.toLowerCase().includes(q) || (p.tags?.toLowerCase().includes(q) ?? false) || (p.brand?.toLowerCase().includes(q) ?? false)); }
    if (filters?.minPrice || filters?.maxPrice) { const min = filters.minPrice || 0; const max = filters.maxPrice || 9999999; products = products.filter(p => { const price = p.salePrice ?? p.regularPrice; return price >= min && price <= max; }); }
    const sort = filters?.sort || "popular";
    if (sort === "popular") products.sort((a, b) => b.soldCount - a.soldCount);
    else if (sort === "price-low") products.sort((a, b) => (a.salePrice ?? a.regularPrice) - (b.salePrice ?? b.regularPrice));
    else if (sort === "price-high") products.sort((a, b) => (b.salePrice ?? b.regularPrice) - (a.salePrice ?? a.regularPrice));
    else if (sort === "newest") products.sort((a, b) => b.id.localeCompare(a.id));
    else if (sort === "rating") products.sort((a, b) => b.rating - a.rating);
    const total = products.length;
    const page = filters?.page || 1;
    const limit = filters?.limit || 24;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    products = products.slice(start, start + limit);
    return { products, total, page, totalPages };
  },
  getProductBySlug(slug: string): { product: Product | null; related: Product[]; reviews: Review[] } {
    const data = getData();
    const product = data.products.find(p => p.slug === slug);
    if (!product) return { product: null, related: [], reviews: [] };
    const related = data.products.filter(p => p.categoryId === product.categoryId && p.id !== product.id && p.isActive).slice(0, 8);
    const reviews = data.reviews.filter(r => r.productId === product.id);
    return { product, related, reviews };
  },
  createProduct(product: Omit<Product, "id">): Product { const data = getData(); const newProduct: Product = { ...product, id: generateId("prod_") }; data.products.unshift(newProduct); saveData(data); return newProduct; },
  updateProduct(id: string, updates: Partial<Product>): Product | null { const data = getData(); const idx = data.products.findIndex(p => p.id === id); if (idx === -1) return null; data.products[idx] = { ...data.products[idx], ...updates }; saveData(data); return data.products[idx]; },
  deleteProduct(id: string): boolean { const data = getData(); const idx = data.products.findIndex(p => p.id === id); if (idx === -1) return false; data.products.splice(idx, 1); saveData(data); return true; },
  getCategories(): Category[] { return getData().categories; },
  createCategory(category: Omit<Category, "id">): Category { const data = getData(); const newCategory: Category = { ...category, id: generateId("cat_") }; if (category.parentId) { const parent = data.categories.find(c => c.id === category.parentId); if (parent) { if (!parent.children) parent.children = []; parent.children.push(newCategory); } } else data.categories.push(newCategory); saveData(data); return newCategory; },
  deleteCategory(id: string): boolean { const data = getData(); const idx = data.categories.findIndex(c => c.id === id); if (idx === -1) return false; data.categories.splice(idx, 1); saveData(data); return true; },
  getOrders(): Order[] { return getData().orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); },
  getOrderById(id: string): Order | null { return getData().orders.find(o => o.id === id) || null; },
  getOrderByNumber(orderNumber: string): Order | null { return getData().orders.find(o => o.orderNumber === orderNumber.toUpperCase()) || null; },
  createOrder(order: { items: { productId: string; quantity: number; unit?: string }[]; customer: { name: string; phone: string; email?: string }; shipping: { name: string; phone: string; address: string; district: string; area: string; landmark?: string }; paymentMethod: string; couponCode?: string; notes?: string; }): Order {
    const data = getData(); let subtotal = 0;
    const orderItems = order.items.map(item => { const p = data.products.find(pr => pr.id === item.productId); if (!p) return null; const price = p.salePrice ?? p.regularPrice; const lineTotal = price * item.quantity; subtotal += lineTotal; p.stock = Math.max(0, p.stock - item.quantity); p.soldCount += item.quantity; return { id: generateId("itm_"), productId: p.id, name: p.name, image: p.images[0], price, quantity: item.quantity, unit: item.unit || p.unit || null, subtotal: lineTotal }; }).filter(Boolean) as any[];
    const isInsideDhaka = order.shipping.district === "Dhaka";
    const deliveryCharge = subtotal >= data.settings.freeDeliveryThreshold ? 0 : (isInsideDhaka ? data.settings.insideDhakaCharge : data.settings.outsideDhakaCharge);
    let discount = 0; let appliedCoupon = null;
    if (order.couponCode) { const coupon = data.coupons.find(c => c.code === order.couponCode!.toUpperCase() && c.isActive); if (coupon && subtotal >= coupon.minOrder) { if (coupon.type === "PERCENTAGE") discount = Math.min((subtotal * coupon.value) / 100, coupon.maxDiscount ?? Infinity); else discount = coupon.value; appliedCoupon = coupon.code; coupon.usedCount++; } }
    const total = Math.max(0, subtotal - discount) + deliveryCharge;
    const newOrder: Order = { id: generateId("ord_"), orderNumber: generateOrderNumber(), customerName: order.shipping.name, customerPhone: order.shipping.phone, customerEmail: order.customer.email || null, shippingName: order.shipping.name, shippingPhone: order.shipping.phone, shippingAddress: order.shipping.address, shippingDistrict: order.shipping.district, shippingArea: order.shipping.area, subtotal, discount, deliveryCharge, total, paymentMethod: order.paymentMethod, paymentStatus: "UNPAID", status: "PENDING", couponCode: appliedCoupon, trackingNumber: null, notes: order.notes || null, cancelReason: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), items: orderItems };
    data.orders.unshift(newOrder); saveData(data); return newOrder;
  },
  updateOrderStatus(id: string, status: string): Order | null { const data = getData(); const order = data.orders.find(o => o.id === id); if (!order) return null; order.status = status; order.updatedAt = new Date().toISOString(); if (status === "DELIVERED" && order.paymentMethod === "COD") order.paymentStatus = "PAID"; if (status === "SHIPPED" && !order.trackingNumber) order.trackingNumber = `LB${Date.now().toString(36).toUpperCase()}`; saveData(data); return order; },
  getCustomers(): Customer[] { return getData().customers.filter(c => c.role === "CUSTOMER"); },
  getCustomerByEmail(email: string): Customer | null { return getData().customers.find(c => c.email === email.toLowerCase().trim()) || null; },
  createCustomer(customer: { name: string; email: string; phone: string; password: string }): Customer { const data = getData(); const newCustomer: Customer = { id: generateId("cust_"), name: customer.name, email: customer.email.toLowerCase().trim(), phone: customer.phone, password: customer.password, role: "CUSTOMER", avatar: null, createdAt: new Date().toISOString(), addresses: [], orders: [] }; data.customers.push(newCustomer); saveData(data); return newCustomer; },
  getCoupons(): Coupon[] { return getData().coupons; },
  validateCoupon(code: string, subtotal: number): { valid: boolean; discount?: number; error?: string } { const data = getData(); const coupon = data.coupons.find(c => c.code === code.toUpperCase()); if (!coupon || !coupon.isActive) return { valid: false, error: "Invalid or inactive coupon" }; if (new Date() < new Date(coupon.startDate) || new Date() > new Date(coupon.endDate)) return { valid: false, error: "Coupon expired" }; if (subtotal < coupon.minOrder) return { valid: false, error: `Minimum order ৳${coupon.minOrder} required` }; if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) return { valid: false, error: "Coupon usage limit reached" }; let discount = 0; if (coupon.type === "PERCENTAGE") discount = Math.min((subtotal * coupon.value) / 100, coupon.maxDiscount ?? Infinity); else discount = coupon.value; return { valid: true, discount }; },
  createCoupon(coupon: Omit<Coupon, "id" | "usedCount">): Coupon { const data = getData(); const newCoupon: Coupon = { ...coupon, id: generateId("cpn_"), usedCount: 0 }; data.coupons.push(newCoupon); saveData(data); return newCoupon; },
  deleteCoupon(id: string): boolean { const data = getData(); const idx = data.coupons.findIndex(c => c.id === id); if (idx === -1) return false; data.coupons.splice(idx, 1); saveData(data); return true; },
  getBanners(): Banner[] { return getData().banners.filter(b => true).sort((a, b) => a.order - b.order); },
  createBanner(banner: Omit<Banner, "id">): Banner { const data = getData(); const newBanner: Banner = { ...banner, id: generateId("ban_") }; data.banners.push(newBanner); saveData(data); return newBanner; },
  deleteBanner(id: string): boolean { const data = getData(); const idx = data.banners.findIndex(b => b.id === id); if (idx === -1) return false; data.banners.splice(idx, 1); saveData(data); return true; },
  getSettings(): Settings { return getData().settings; },
  updateSettings(updates: Partial<Settings>): Settings { const data = getData(); data.settings = { ...data.settings, ...updates }; saveData(data); return data.settings; },
  getReviews(productId: string): Review[] { return getData().reviews.filter(r => r.productId === productId); },
  createReview(review: { userId: string; userName: string; productId: string; rating: number; comment?: string }): Review { const data = getData(); const newReview: Review = { id: generateId("rev_"), ...review, createdAt: new Date().toISOString() }; data.reviews.push(newReview); const product = data.products.find(p => p.id === review.productId); if (product) { const reviews = data.reviews.filter(r => r.productId === review.productId); product.rating = Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10; product.reviewCount = reviews.length; } saveData(data); return newReview; },
  getDashboardStats(): { stats: { totalOrders: number; totalProducts: number; totalCustomers: number; pendingOrders: number; completedOrders: number; totalRevenue: number; banners: number; coupons: number; lowStockProducts: number; }; recentOrders: Order[]; topProducts: Product[]; months: { label: string; revenue: number; orders: number }[]; statusCounts: { status: string; count: number }[]; } {
    const data = getData();
    const totalOrders = data.orders.length;
    const totalProducts = data.products.length;
    const totalCustomers = data.customers.filter(c => c.role === "CUSTOMER").length;
    const pendingOrders = data.orders.filter(o => ["PENDING", "CONFIRMED", "PROCESSING"].includes(o.status)).length;
    const completedOrders = data.orders.filter(o => o.status === "DELIVERED").length;
    const totalRevenue = data.orders.filter(o => o.status === "DELIVERED").reduce((s, o) => s + o.total, 0);
    const lowStockProducts = data.products.filter(p => p.stock <= 5).length;
    const recentOrders = data.orders.slice(0, 8);
    const topProducts = [...data.products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 5);
    const now = new Date();
    const months: { label: string; revenue: number; orders: number }[] = [];
    for (let i = 5; i >= 0; i--) { const start = new Date(now.getFullYear(), now.getMonth() - i, 1); const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 1); const monthOrders = data.orders.filter(o => { const d = new Date(o.createdAt); return d >= start && d < end; }); const revenue = monthOrders.filter(o => o.status === "DELIVERED").reduce((s, o) => s + o.total, 0); months.push({ label: start.toLocaleString("en", { month: "short" }), revenue, orders: monthOrders.length }); }
    const statusCounts = data.orders.reduce((acc, o) => { const existing = acc.find(s => s.status === o.status); if (existing) existing.count++; else acc.push({ status: o.status, count: 1 }); return acc; }, [] as { status: string; count: number }[]);
    return { stats: { totalOrders, totalProducts, totalCustomers, pendingOrders, completedOrders, totalRevenue, banners: data.banners.length, coupons: data.coupons.length, lowStockProducts }, recentOrders, topProducts, months, statusCounts };
  },
  login(email: string, password: string): { user: Customer | null; error?: string } { const data = getData(); const customer = data.customers.find(c => c.email === email.toLowerCase().trim()); if (!customer) return { user: null, error: "Invalid email or password" }; if (customer.password !== password) return { user: null, error: "Invalid email or password" }; return { user: customer }; },
  reset(): void { resetData(); },
};
