export type BrandLine = "Diva" | "Daspan" | "Mahalaxmi" | "Saraswathi" | "Grace" | "Icon";
export type Category =
  | "Pressure Cookers"
  | "Tawa & Kadai"
  | "Triply & Cast Iron"
  | "Appliances"
  | "Combos & Stoves"
  | "Spares & Lighters";

export interface CatalogItem {
  id: number;
  name: string;
  brand: BrandLine;
  category: Category;
  caseLot: number | null;
  mrp: number;
  originalMrp?: number;
  induction?: boolean;
  warranty?: string;
  image?: string;
  url?: string;
}

export const CATALOG: CatalogItem[] = [
  // DIVA Pressure Cookers
  { id: 1, name: "DIVA OLPC - 3 LTR", brand: "Diva", category: "Pressure Cookers", caseLot: 18, mrp: 1295, warranty: "5 Years", image: "/images/diva-cooker.jpg" },
  { id: 2, name: "DIVA OLPC - 3 LTR IB", brand: "Diva", category: "Pressure Cookers", caseLot: 18, mrp: 1395, induction: true, warranty: "5 Years", image: "/images/diva-cooker.jpg" },
  { id: 3, name: "DIVA OLPC - 5 LTR", brand: "Diva", category: "Pressure Cookers", caseLot: 12, mrp: 1675, warranty: "5 Years", image: "https://www.psyshoppy.com/public/uploads/all/XuijaM3GZQTiIEXSEQjQF0mtooJlBWbhp6ZDfXDW.webp", url: "https://www.psyshoppy.com/product/diva-aluminum-5ltr-outer-lid-pressure-cooker-lightweight-efficient-cooking" },
  { id: 4, name: "DIVA OLPC - 5 LTR IB", brand: "Diva", category: "Pressure Cookers", caseLot: 12, mrp: 1775, induction: true, warranty: "5 Years", image: "https://www.psyshoppy.com/public/uploads/all/BnaSzlSj2LUwhnchnv9zhGSGIjaIagqBJs0s0KLq.png", url: "https://www.psyshoppy.com/product/diva-aluminum-5-ltr-outer-lid-pressure-cooker-induction-base-lightweight-efficient-cooking" },
  { id: 5, name: "DIVA OLPC - 7.5 LTR", brand: "Diva", category: "Pressure Cookers", caseLot: 12, mrp: 2050, warranty: "5 Years", image: "/images/diva-cooker-box.jpg" },
  { id: 6, name: "DIVA OLPC - 7.5 LTR IB", brand: "Diva", category: "Pressure Cookers", caseLot: 12, mrp: 2195, induction: true, warranty: "5 Years", image: "/images/diva-cooker-box.jpg" },

  // DASPAN Pressure Cookers
  { id: 7, name: "DASPAN OLPC - 1 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1250, image: "https://www.psyshoppy.com/public/uploads/all/13SIa4ngvpUvH8zRWkmdh9iI9CWX1AZekFXt10iv.webp" },
  { id: 8, name: "DASPAN OLPC - 1.5 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1265, image: "https://www.psyshoppy.com/public/uploads/all/13SIa4ngvpUvH8zRWkmdh9iI9CWX1AZekFXt10iv.webp" },
  { id: 9, name: "DASPAN OLPC - 2 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1425, image: "https://www.psyshoppy.com/public/uploads/all/13SIa4ngvpUvH8zRWkmdh9iI9CWX1AZekFXt10iv.webp", url: "https://www.psyshoppy.com/product/daspan-2-ltr-outer-lid-pressure-cooker" },
  { id: 10, name: "DASPAN OLPC - 2 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1535, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/13SIa4ngvpUvH8zRWkmdh9iI9CWX1AZekFXt10iv.webp" },
  { id: 11, name: "DASPAN OLPC - 3 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1535, image: "https://www.psyshoppy.com/public/uploads/all/FASC7dZrePAKFc6d8lDh2RIwFkThK3gzJU83YxaG.png", url: "https://www.psyshoppy.com/product/daspan-3ltr-outer-lid-pressure-cooker" },
  { id: 12, name: "DASPAN OLPC - 3 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1645, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/FASC7dZrePAKFc6d8lDh2RIwFkThK3gzJU83YxaG.png" },
  { id: 13, name: "DASPAN OLPC - 5 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2090, image: "https://www.psyshoppy.com/public/uploads/all/Z28c4Jo7j4hea4o85wgIsXYSAyXiYPZfI2D77iII.webp", url: "https://www.psyshoppy.com/product/daspan-5-ltr-outer-lid-pressure-cooker" },
  { id: 14, name: "DASPAN OLPC - 5 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2195, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/Z28c4Jo7j4hea4o85wgIsXYSAyXiYPZfI2D77iII.webp" },
  { id: 15, name: "DASPAN OLPC - 7.5 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2635, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/wIu0nhu6cv3y7mmg7Z5LNqPXI0atSvE3yvs37HGk.webp" },
  { id: 16, name: "DASPAN OLPC - 7.5 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2475, image: "https://www.psyshoppy.com/public/uploads/all/wIu0nhu6cv3y7mmg7Z5LNqPXI0atSvE3yvs37HGk.webp", url: "https://www.psyshoppy.com/product/daspan-75-ltr-outer-lid-pressure-cooker" },
  { id: 17, name: "DASPAN OLPC - 10 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 8, mrp: 2745, image: "https://www.psyshoppy.com/public/uploads/all/6aLvcI6orZ8z9KwNwd431Vfn9H4BphcyVe2q1lo5.webp", url: "https://www.psyshoppy.com/product/daspan-10-ltr-outer-lid-pressure-cooker" },
  { id: 18, name: "DASPAN OLPC - 10 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 8, mrp: 2965, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/6aLvcI6orZ8z9KwNwd431Vfn9H4BphcyVe2q1lo5.webp" },
  { id: 19, name: "DASPAN OLPC - 12 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 8, mrp: 3075, image: "https://www.psyshoppy.com/public/uploads/all/jqArn4Kpx2ZGZtzIcTLiKvpjWlJLQsjoVAo7Hj2s.webp", url: "https://www.psyshoppy.com/product/daspan-12-ltr-outer-lid-pressure-cooker" },
  { id: 20, name: "DASPAN OLPC - 3.5 LTR PAN", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 1925, image: "https://www.psyshoppy.com/public/uploads/all/s4159PPu6JRUde5n0Mw2YOQIcqBnc2oIbnAPvdHY.jpg" },
  { id: 21, name: "DASPAN OLPC - 5.5 LTR PAN", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2310, image: "https://www.psyshoppy.com/public/uploads/all/s4159PPu6JRUde5n0Mw2YOQIcqBnc2oIbnAPvdHY.jpg" },
  { id: 22, name: "DASPAN COMBI 3 + 2 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2365, image: "https://www.psyshoppy.com/public/uploads/all/CC5o6WHV7IvCKuEXqPtfv6r1uSC7GoLhvS29N8O3.png", url: "https://www.psyshoppy.com/product/daspan-outerlid-pressure-cooker-combi-pack-3-2-ltr-3" },
  { id: 23, name: "DASPAN COMBI 5 + 3.5 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 8, mrp: 3185, image: "https://www.psyshoppy.com/public/uploads/all/CC5o6WHV7IvCKuEXqPtfv6r1uSC7GoLhvS29N8O3.png", url: "https://www.psyshoppy.com/product/daspan-outerlid-pressure-cooker-combi-pack-3-2-ltr-rqc0a" },

  // UKON / Appliances
  { id: 24, name: "DIVA MIXER GRINDER 500W - 3 JAR", brand: "Diva", category: "Appliances", caseLot: 6, mrp: 3100, originalMrp: 3630, image: "https://www.psyshoppy.com/public/uploads/all/AirZ23ytDqpEQMCeVB2itGFVriQf9174dNyewkew.webp", url: "https://www.psyshoppy.com/product/daspan-crush-550-w-mixer" },
  { id: 25, name: "ICON MIXER GRINDER 800W - 3 JAR", brand: "Icon", category: "Appliances", caseLot: 6, mrp: 4950, originalMrp: 5700, image: "https://www.psyshoppy.com/public/uploads/all/ybMalN5AoxVW6wZo5z1693kIxvw60KVf2pmpT9KT.png", url: "https://www.psyshoppy.com/product/daspan-ultra-800-w-mixer-2-24qea" },
  { id: 26, name: "SARASWATHI 2.5 L TABLE TOP WET GRINDER WITH MASALA DRUM", brand: "Saraswathi", category: "Appliances", caseLot: 1, mrp: 7200, image: "https://www.psyshoppy.com/public/uploads/all/cyKJ7BbXbpROCxLtsnlbKBZO6Eo59EGWiy6ghQt7.png" },
  { id: 27, name: "MAHALAXMI 2 L TABLE TOP WET GRINDER", brand: "Mahalaxmi", category: "Appliances", caseLot: 1, mrp: 5750, image: "https://www.psyshoppy.com/public/uploads/all/xmDrsxo42QeEGKwmBeIxV9z5AFJ1onYKDFhJhwPC.png", url: "https://www.psyshoppy.com/product/daspan-table-top-grinder-dura-pink" },
  { id: 28, name: "GRACE IRON BOX - 1000W - LIGHT", brand: "Grace", category: "Appliances", caseLot: 40, mrp: 1375, image: "https://www.psyshoppy.com/public/uploads/all/BhPdXQM5v8JEJ5TwXV6IIXDUmWRggF0TAgbvUeW0.png" },
  { id: 29, name: "DASPAN IMMERSION WATER HEATER 1000W", brand: "Daspan", category: "Appliances", caseLot: 72, mrp: 825, image: "https://www.psyshoppy.com/public/uploads/all/4KDHLmNkQE3SdZEJxSlt0vG7FhJG40MVUWyaNjBi.webp", url: "https://www.psyshoppy.com/product/daspan-aqua-15-ltr-electric-kettle-3" },

  // MAHALAXMI Cookware
  { id: 30, name: "MAHALAXMI APPAM PAN 230 X 3 MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 72, mrp: 1100, originalMrp: 1405, image: "https://www.psyshoppy.com/public/uploads/all/AeuUB2LOWvAXN7bB9odw4u4R408aUhHT2pudB5qK.webp", url: "https://www.psyshoppy.com/product/deep-appachatti-non-stick-for-perfect-appams-and-curries" },
  { id: 31, name: "MAHALAXMI KADAI 280 MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1350, image: "https://www.psyshoppy.com/public/uploads/all/O3BN1DjSMdkPbX7JAEglgNC0kpfRoauu5h8QQnVK.webp", url: "https://www.psyshoppy.com/product/non-stick-kadai-280-mm-large-capacity-even-cooking-oil-free-cooking" },
  { id: 32, name: "MAHALAXMI TAWA 280X3MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1100, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 33, name: "MAHALAXMI TAWA 280X3MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1250, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 34, name: "MAHALAXMI TAWA 280X4MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1186, originalMrp: 1250, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp", url: "https://www.psyshoppy.com/product/daspan-ace-non-stick-tawa-280-mm-durable-even-heat-distribution-for-perfect-cooking" },
  { id: 35, name: "MAHALAXMI TAWA 280X4MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1400, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 36, name: "MAHALAXMI TAWA 300X3MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1100, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 37, name: "MAHALAXMI TAWA 300X3MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1250, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 38, name: "MAHALAXMI TAWA 300X4MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1400, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 39, name: "MAHALAXMI TAWA 300X4MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1550, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 40, name: "MAHALAXMI TAWA 300X5MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1550, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 41, name: "MAHALAXMI TAWA-300X5MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1700, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 42, name: "MAHALAXMI CONCAVE TAWA-300X3MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1150, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 43, name: "MAHALAXMI CONCAVE TAWA-300X4MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1450, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 44, name: "MAHALAXMI BRIYANI POT 7 LITRES", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1985, image: "/images/psy-range.jpg" },
  { id: 45, name: "MAHALAXMI BRIYANI POT 10 LITRES", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 2355, image: "/images/psy-range.jpg" },
  { id: 46, name: "MAHALAXMI INDUCTION STOVE -1800 W", brand: "Mahalaxmi", category: "Appliances", caseLot: 8, mrp: 4250, originalMrp: 4350, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/UNvHXOcD4yyIZY3OZdujcRHQb7Twufy0ofECh0LP.webp", url: "https://www.psyshoppy.com/product/daspan-magnum-touch-induction" },

  // Triply & Cast Iron
  { id: 47, name: "MAHALAXMI SS TRIPLY KADAI 18 CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 2050, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/O3BN1DjSMdkPbX7JAEglgNC0kpfRoauu5h8QQnVK.webp" },
  { id: 48, name: "MAHALAXMI SS TRIPLY KADAI 22 CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 2195, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/O3BN1DjSMdkPbX7JAEglgNC0kpfRoauu5h8QQnVK.webp" },
  { id: 49, name: "MAHALAXMI SS TRIPLY FRY PAN 22 CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 1365, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/9NJiYen281Lno0fE1nhh6TK1xGl15jbh4hNnSrz9.webp" },
  { id: 50, name: "MAHALAXMI SS TRIPLY FRY PAN 24 CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 1525, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/9NJiYen281Lno0fE1nhh6TK1xGl15jbh4hNnSrz9.webp" },
  { id: 51, name: "MAHALAXMI CAST IRON DOSA TAWA 30CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 1977, image: "https://www.psyshoppy.com/public/uploads/all/OPsEtqgBF1LPy01H2lv2jgokvnjsDPhoTty76u9A.webp" },
  { id: 52, name: "MAHALAXMI CAST IRON PANIYARAKAL 9 PIT", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 1815, image: "https://www.psyshoppy.com/public/uploads/all/Q6yzTNlRMYqZ28h1p9ecGe2eGy162EeIUgHrbgY7.webp", url: "https://www.psyshoppy.com/product/paniyarakal-9-kuli-non-stick-easy-cooking-for-traditional-paniyaram-snacks" },

  // Spares & Lighters
  { id: 53, name: "MAHALAXMI LIGHTER - S1 WITHOUT KNIFE", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 10, mrp: 150 },
  { id: 54, name: "MAHALAXMI LIGHTER - P1 WITH KNIFE,SCRAPPER", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 14, mrp: 200 },
  { id: 55, name: "MAHALAXMI SUB JUNIOR GASKET", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 10, mrp: 90 },
  { id: 56, name: "MAHALAXMI JUNIOR GASKET", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 10, mrp: 100 },
  { id: 57, name: "MAHALAXMI SENIOR GASKET", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 10, mrp: 110 },
  { id: 58, name: "MAHALAXMI COOKER WEIGHT+VENT TUBE", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 10, mrp: 175 },
  { id: 59, name: "MAHALAXMI HANDLE BODY OUTER LID", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 1, mrp: 60 },
  { id: 60, name: "MAHALAXMI HANDLE LID OUTER LID", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 1, mrp: 60 },
  { id: 61, name: "MAHALAXMI HANDLE SIDE OUTER LID", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 1, mrp: 30 },
  { id: 62, name: "MAHALAXMI HANDLE BODY OUTER LID (COMPACT)", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 1, mrp: 45 },
  { id: 63, name: "MAHALAXMI HANDLE LID OUTER LID (COMPACT)", brand: "Mahalaxmi", category: "Spares & Lighters", caseLot: 1, mrp: 45 },

  // Psyshoppy Live Kitchenware: Combos, Gas Stoves, Kettles, Rice Cookers & Irons
  { id: 64, name: "4-in-1 Combo: Daspan OLPC 12L + Tawa 280mm + Diva OLPC 3L + Kadai 280mm", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 2832, originalMrp: 4045, image: "https://www.psyshoppy.com/public/uploads/all/pF91zqVUSIAzowSO8B5wfaKZhpuQSLD0hojsWfs6.webp", url: "https://www.psyshoppy.com/product/4-in-1-combo-daspan-olpc-12-ltr-tawa-280-x-4-mm-diva-olpc-3-ltr-kadai280-mm" },
  { id: 65, name: "2-in-1 Combo: Icon 800W Mixer + Headphone + Tawa 280mm", brand: "Icon", category: "Combos & Stoves", caseLot: null, mrp: 3465, originalMrp: 4950, image: "https://www.psyshoppy.com/public/uploads/all/G94Mcx7ye6UEhnNku0T4ShFp1K3zRoYMrOUn86Fg.png", url: "https://www.psyshoppy.com/product/2-in-1-combo-icon-800w-3-jar-isi-head-phone-tawa-280-x-4-mm" },
  { id: 66, name: "2-in-1 Combo: Diva 500W 3-Jar Mixer + Diva OLPC 7.5 Ltr", brand: "Diva", category: "Combos & Stoves", caseLot: null, mrp: 2170, originalMrp: 3100, image: "https://www.psyshoppy.com/public/uploads/all/RfnBpKktqzvvLEAB8SDDxAafPHMWLoL85xo9giQM.jpg", url: "https://www.psyshoppy.com/product/diva-500w-3-jar-isi-diva-olpc-75-ltr" },
  { id: 67, name: "3-in-1 Combo: Dura Wet Grinder + Headphone + Daspan OLPC 3L", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 4025, originalMrp: 5750, image: "https://www.psyshoppy.com/public/uploads/all/csZuco69tj3L4vmgadbFQqsP6a0kNiq9ew7okvpK.webp", url: "https://www.psyshoppy.com/product/3-in-1-combo-dura-wet-grinder-headphone-daspan-olpc-3-ltr" },
  { id: 68, name: "3-in-1 Combo: Kadai 280mm + Tawa 300x5mm + Daspan OLPC 3L IB", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 2030, originalMrp: 2900, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/iDAqFM6WvrFTfjAaOWr5aKuYl18Lfom6COhSEcwU.webp", url: "https://www.psyshoppy.com/product/3-in-1-combo-kadai280-mm-tawa-300-x-5-mm-daspan-olpc-3-ltr-ib" },
  { id: 69, name: "2-in-1 Combo: Daspan 5L OLPC IB + Diva OLPC 3L IB", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 2300, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/GhIMN9G11qgJZRxp8fBmUkpjuerKkL66VVaI8HUP.webp", url: "https://www.psyshoppy.com/product/2-in-1-combo-daspan-il-ib-5l-diva-olpc-3-ltr-ib" },
  { id: 70, name: "2-in-1 Combo: Daspan OLPC 5.5L Pan + Tawa 300x4mm", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 2100, image: "https://www.psyshoppy.com/public/uploads/all/yaJbodY1bJeKb3DIII8hPqSSCFPSIOEmr9XcMiT1.webp", url: "https://www.psyshoppy.com/product/2-in-1-combo-daspan-olpc-55-ltr-pan-tawa-300-x-4-mm" },
  { id: 71, name: "Non-Stick Cookware Gift Set (Tawa + Frypan + Kadai)", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 3000, image: "https://www.psyshoppy.com/public/uploads/all/tZyzKK8nuggSdVPkyPtr0UssVHvsWISH95osajQk.webp", url: "https://www.psyshoppy.com/product/non-stick-cookware-gift-set-includes-tawa-frypan-kadai-perfect-for-all-your-cooking-needs" },
  { id: 72, name: "Gold Stainless Steel 2-Burner Gas Stove", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 3750, image: "https://www.psyshoppy.com/public/uploads/all/HJUqtLZdcmQBcAKxQYPmdEMS4Is0SRgKUGeOlXDD.webp", url: "https://www.psyshoppy.com/product/gold-stainless-steel-2-burner" },
  { id: 73, name: "Elite Stainless Steel 2-Burner Gas Stove", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 4500, image: "https://www.psyshoppy.com/public/uploads/all/2UItIk3k0fB55j5q4x7zVGV7fh6YMnLVAmGgOAiJ.webp", url: "https://www.psyshoppy.com/product/elite-stainless-steel-2-burner" },
  { id: 74, name: "Elite Stainless Steel 3-Burner Gas Stove", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 6500, image: "https://www.psyshoppy.com/public/uploads/all/GUTBtJbvG8lHO3cgBpaVWIdoDRdqWluM6NJ1DxA1.webp", url: "https://www.psyshoppy.com/product/elite-stainless-steel-3-burner" },
  { id: 75, name: "Glory Glasstop 2-Burner Gas Stove", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 5850, image: "https://www.psyshoppy.com/public/uploads/all/iCsZ8FnkpLUunavapoIMsdjCbFZgSad7irnkaEXc.webp", url: "https://www.psyshoppy.com/product/glory-glasstop-2-burner" },
  { id: 76, name: "Glory Glasstop 3-Burner Gas Stove", brand: "Daspan", category: "Combos & Stoves", caseLot: null, mrp: 7850, image: "https://www.psyshoppy.com/public/uploads/all/9QOQW7JeBAMDfjgXZUPovCiUf5VN8TqRmXuqTfdx.webp", url: "https://www.psyshoppy.com/product/glory-glasstop-3-burner" },
  { id: 77, name: "Daspan PLATINA Stainless Steel OLPC 5 Ltr", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 3500, induction: true, warranty: "5 Years", image: "https://www.psyshoppy.com/public/uploads/all/QY2fb2MfZtxoFK7TrQiv86QsIpQtACLLeCqNXtAb.webp", url: "https://www.psyshoppy.com/product/daspan-platina-stainless-steel-outer-lid-pressure-cooker-5-litre-capacity-safe-durable-cooking" },
  { id: 78, name: "Odin Daspan Inner Lid 3 Ltr Pressure Cooker IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1495, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/sxMuthXWYzXMVoXBr4HoMr6SVuHGKOqH67ra77M2.webp", url: "https://www.psyshoppy.com/product/odin-daspan-inner-lid-3ltr-pressure-cooker-with-induction-base-aluminium" },
  { id: 79, name: "Daspan Ace Non-Stick Frypan 260 mm", brand: "Daspan", category: "Tawa & Kadai", caseLot: 24, mrp: 1250, image: "https://www.psyshoppy.com/public/uploads/all/9NJiYen281Lno0fE1nhh6TK1xGl15jbh4hNnSrz9.webp", url: "https://www.psyshoppy.com/product/daspan-ace-non-stick-frypan-260-mm-perfect-for-oil-free-cooking-even-heat-distribution" },
  { id: 80, name: "Daspan Aqua 1.5 Ltr Electric Kettle", brand: "Daspan", category: "Appliances", caseLot: 12, mrp: 1495, image: "https://www.psyshoppy.com/public/uploads/all/u5DTucfJ9yzoiJSTVMDRxiMoOevpzEynXAoFK3Lh.webp", url: "https://www.psyshoppy.com/product/daspan-aqua-15-ltr-electric-kettle-2" },
  { id: 81, name: "Daspan Aqua 1.8 Ltr Electric Kettle", brand: "Daspan", category: "Appliances", caseLot: 12, mrp: 1595, image: "https://www.psyshoppy.com/public/uploads/all/u5DTucfJ9yzoiJSTVMDRxiMoOevpzEynXAoFK3Lh.webp", url: "https://www.psyshoppy.com/product/daspan-aqua-18-ltr-electric-kettle" },
  { id: 82, name: "Daspan Magnum Induction Stove", brand: "Daspan", category: "Appliances", caseLot: 8, mrp: 2950, induction: true, image: "https://www.psyshoppy.com/public/uploads/all/qRxmzXDmqdbqJ5nHc8htqfdhuKY05oC2rl28hoEN.webp", url: "https://www.psyshoppy.com/product/daspan-magnum-induction" },
  { id: 83, name: "Rave 1.8 Ltr Electric Rice Cooker", brand: "Daspan", category: "Appliances", caseLot: 6, mrp: 4500, image: "https://www.psyshoppy.com/public/uploads/all/yFWhSj6daGPyN6xCELmD5K4Qpn3nHIU4xPo9OMdQ.webp", url: "https://www.psyshoppy.com/product/rave-18-ltr-electric-rice-cooker" },
  { id: 84, name: "Rave Plus 1.8 Ltr Electric Rice Cooker", brand: "Daspan", category: "Appliances", caseLot: 6, mrp: 4750, image: "https://www.psyshoppy.com/public/uploads/all/JJwePtoI5tucdeHnzc94Ag2Tv1MLiUEG1RAZcPO0.webp", url: "https://www.psyshoppy.com/product/rave-plus-18-ltr-electric-rice-cooker" },
  { id: 85, name: "Daspan Turbo 550W Mixer Grinder", brand: "Daspan", category: "Appliances", caseLot: 6, mrp: 3500, originalMrp: 4375, image: "https://www.psyshoppy.com/public/uploads/all/6wUN0H7s7q5qT65azlYyvQgUhlKb5hu9cLnxWwjM.png", url: "https://www.psyshoppy.com/product/daspan-turbo-550-w-mixer" },
  { id: 86, name: "Daspan Taffy 750W Mixer Grinder", brand: "Daspan", category: "Appliances", caseLot: 6, mrp: 4050, originalMrp: 4500, image: "https://www.psyshoppy.com/public/uploads/all/I76admccvDglOzZgK7LJK4Lg3aaO6h2Tz4DVgZbi.png", url: "https://www.psyshoppy.com/product/daspan-taffy-750-w-mixer" },
  { id: 87, name: "Daspan Ultra 750W Mixer Grinder", brand: "Daspan", category: "Appliances", caseLot: 6, mrp: 4500, image: "https://www.psyshoppy.com/public/uploads/all/WrLUEQXawflN3xB4gy9CRUjJbezpyGefEulyRGIU.png", url: "https://www.psyshoppy.com/product/daspan-ultra-750-w-mixer-2" },
  { id: 88, name: "Daspan Table Top Grinder - Dura Blue", brand: "Daspan", category: "Appliances", caseLot: 1, mrp: 5750, image: "https://www.psyshoppy.com/public/uploads/all/sKo5Kn37QXQM2VpUXsTOKR8FyyQvSkgaBry0oKfb.png", url: "https://www.psyshoppy.com/product/daspan-table-top-grinder-dura-blue" },
  { id: 89, name: "Daspan Table Top Grinder - Dura Tilter", brand: "Daspan", category: "Appliances", caseLot: 1, mrp: 7500, image: "https://www.psyshoppy.com/public/uploads/all/cyKJ7BbXbpROCxLtsnlbKBZO6Eo59EGWiy6ghQt7.png", url: "https://www.psyshoppy.com/product/daspan-table-top-grinder-dura-tilter" },
  { id: 90, name: "Daspan Electric Iron Box - Sumo Plus 1000W", brand: "Daspan", category: "Appliances", caseLot: 20, mrp: 1550, image: "https://www.psyshoppy.com/public/uploads/all/LLhLY49Mq0kLmyNDb6xVHk0Dm3TExXq14RIboOpS.webp", url: "https://www.psyshoppy.com/product/daspan-electric-iron-box-sumo" },
  { id: 91, name: "Daspan Electric Iron Box - Astra", brand: "Daspan", category: "Appliances", caseLot: 24, mrp: 1050, image: "https://www.psyshoppy.com/public/uploads/all/KD5CKO6BjKEp7X691k0nZrYoHMbE8MBvo2LV3JHH.png", url: "https://www.psyshoppy.com/product/daspan-electric-iron-box-6" },
  { id: 92, name: "Daspan Electric Iron Box - Viva", brand: "Daspan", category: "Appliances", caseLot: 24, mrp: 950, image: "https://www.psyshoppy.com/public/uploads/all/hV2vzsVYEh9H1uKl6IHFwNRgl68O0A1MPF4qzxi5.png", url: "https://www.psyshoppy.com/product/daspan-electric-iron-box-viva" },
];

export const SIGNATURE_CHAPTERS = [
  {
    index: "01",
    tag: "SIGNATURE COOKWARE",
    shortLabel: "Diva & Daspan Cookers",
    title: "Diva OLPC 3L – 7.5L",
    watermark: "DIVA",
    price: "From ₹1,295",
    skuId: 4,
    swatchColor: "#f97316",
    swatchLabel: "Tangerine",
    description:
      "Virgin-grade aluminium outer-lid pressure cookers with 5-year warranty, ergonomic heat-resistant handles, and induction-ready base.",
    image: "/images/daylight-diva-cooker.jpg",
    category: "Pressure Cookers" as Category,
    highlights: ["5 Years Warranty", "Gas & Induction (IB)", "Case Lot 12–18 pcs"],
  },
  {
    index: "02",
    tag: "HIGH-TORQUE GRINDING",
    shortLabel: "Icon 800W Mixer",
    title: "Icon 800W 3-Jar Mixer",
    watermark: "ICON",
    price: "₹4,950",
    skuId: 25,
    swatchColor: "#fb923c",
    swatchLabel: "Coral",
    description:
      "Heavy-duty 800W copper motor engineered for Indian masalas, chutneys, and wet batter — paired with 3 brushed stainless steel jars.",
    image: "/images/daylight-icon-mixer.jpg",
    category: "Appliances" as Category,
    highlights: ["800W Copper Motor", "3 Stainless Jars", "ISI Certified"],
  },
  {
    index: "03",
    tag: "MADURAI STONE GRINDER",
    shortLabel: "Dura Wet Grinder",
    title: "Dura 2L & 2.5L Wet Grinder",
    watermark: "DURA",
    price: "From ₹5,750",
    skuId: 27,
    swatchColor: "#3b82f6",
    swatchLabel: "Cobalt",
    description:
      "Table-top & tilter wet grinders with natural granite stones and optional masala drum — silent operation built for daily idli & dosa batter.",
    image: "/images/daylight-dura-grinder.jpg",
    category: "Appliances" as Category,
    highlights: ["Natural Granite Stones", "2L & 2.5L Tilter", "Low-Noise Drive"],
  },
  {
    index: "04",
    tag: "GLASSTOP & SS STOVES",
    shortLabel: "Glory 3-Burner Stove",
    title: "Glory & Elite Gas Stoves",
    watermark: "GLORY",
    price: "From ₹3,750",
    skuId: 76,
    swatchColor: "#fef3c7",
    swatchLabel: "Cream",
    description:
      "Toughened black glass and heavy-gauge stainless steel 2- & 3-burner gas stoves with forged brass burners and cast-iron pan supports.",
    image: "/images/daylight-glory-stove.jpg",
    category: "Combos & Stoves" as Category,
    highlights: ["Forged Brass Burners", "Toughened Glass", "2 & 3 Burner"],
  },
  {
    index: "05",
    tag: "TRIPLY & CAST IRON",
    shortLabel: "Triply Kadai & Tawa",
    title: "Mahalaxmi Triply & Tawa",
    watermark: "TRIPLY",
    price: "From ₹1,100",
    skuId: 48,
    swatchColor: "#d97706",
    swatchLabel: "Copper",
    description:
      "3mm–5mm heavy-gauge non-stick tawas, 30cm seasoned cast iron dosa tawas, 9-pit paniyarakals, and SS Triply kadais & fry pans.",
    image: "/images/daylight-triply-kadai.jpg",
    category: "Triply & Cast Iron" as Category,
    highlights: ["Up to 5mm Gauge", "Triply Stainless", "Induction Ready"],
  },
];
