export type BrandLine = "Diva" | "Daspan" | "Mahalaxmi" | "Saraswathi" | "Grace" | "Icon";
export type Category =
  | "Pressure Cookers"
  | "Tawa & Kadai"
  | "Triply & Cast Iron"
  | "Appliances"
  | "Spares & Lighters";

export interface CatalogItem {
  id: number;
  name: string;
  brand: BrandLine;
  category: Category;
  caseLot: number | null;
  mrp: number;
  induction?: boolean;
  warranty?: string;
}

export const CATALOG: CatalogItem[] = [
  // DIVA Pressure Cookers
  { id: 1, name: "DIVA OLPC - 3 LTR", brand: "Diva", category: "Pressure Cookers", caseLot: 18, mrp: 1295, warranty: "5 Years" },
  { id: 2, name: "DIVA OLPC - 3 LTR IB", brand: "Diva", category: "Pressure Cookers", caseLot: 18, mrp: 1395, induction: true, warranty: "5 Years" },
  { id: 3, name: "DIVA OLPC - 5 LTR", brand: "Diva", category: "Pressure Cookers", caseLot: 12, mrp: 1675, warranty: "5 Years" },
  { id: 4, name: "DIVA OLPC - 5 LTR IB", brand: "Diva", category: "Pressure Cookers", caseLot: 12, mrp: 1775, induction: true, warranty: "5 Years" },
  { id: 5, name: "DIVA OLPC - 7.5 LTR", brand: "Diva", category: "Pressure Cookers", caseLot: 12, mrp: 2050, warranty: "5 Years" },
  { id: 6, name: "DIVA OLPC - 7.5 LTR IB", brand: "Diva", category: "Pressure Cookers", caseLot: 12, mrp: 2195, induction: true, warranty: "5 Years" },

  // DASPAN Pressure Cookers
  { id: 7, name: "DASPAN OLPC - 1 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1250 },
  { id: 8, name: "DASPAN OLPC - 1.5 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1265 },
  { id: 9, name: "DASPAN OLPC - 2 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1425 },
  { id: 10, name: "DASPAN OLPC - 2 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1535, induction: true },
  { id: 11, name: "DASPAN OLPC - 3 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1535 },
  { id: 12, name: "DASPAN OLPC - 3 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 18, mrp: 1645, induction: true },
  { id: 13, name: "DASPAN OLPC - 5 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2090 },
  { id: 14, name: "DASPAN OLPC - 5 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2195, induction: true },
  { id: 15, name: "DASPAN OLPC - 7.5 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2635, induction: true },
  { id: 16, name: "DASPAN OLPC - 7.5 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2475 },
  { id: 17, name: "DASPAN OLPC - 10 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 8, mrp: 2745 },
  { id: 18, name: "DASPAN OLPC - 10 LTR IB", brand: "Daspan", category: "Pressure Cookers", caseLot: 8, mrp: 2965, induction: true },
  { id: 19, name: "DASPAN OLPC - 12 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 8, mrp: 3075 },
  { id: 20, name: "DASPAN OLPC - 3.5 LTR PAN", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 1925 },
  { id: 21, name: "DASPAN OLPC - 5.5 LTR PAN", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2310 },
  { id: 22, name: "DASPAN COMBI 3 + 2 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 12, mrp: 2365 },
  { id: 23, name: "DASPAN COMBI 5 + 3.5 LTR", brand: "Daspan", category: "Pressure Cookers", caseLot: 8, mrp: 3185 },

  // UKON / Appliances
  { id: 24, name: "DIVA MIXER GRINDER 500W - 3 JAR", brand: "Diva", category: "Appliances", caseLot: 6, mrp: 3630 },
  { id: 25, name: "ICON MIXER GRINDER 800W - 3 JAR", brand: "Icon", category: "Appliances", caseLot: 6, mrp: 5700 },
  { id: 26, name: "SARASWATHI 2.5 L TABLE TOP WET GRINDER WITH MASALA DRUM", brand: "Saraswathi", category: "Appliances", caseLot: 1, mrp: 7200 },
  { id: 27, name: "MAHALAXMI 2 L TABLE TOP WET GRINDER", brand: "Mahalaxmi", category: "Appliances", caseLot: 1, mrp: 5750 },
  { id: 28, name: "GRACE IRON BOX - 1000W - LIGHT", brand: "Grace", category: "Appliances", caseLot: 40, mrp: 1375 },
  { id: 29, name: "DASPAN IMMERSION WATER HEATER 1000W", brand: "Daspan", category: "Appliances", caseLot: 72, mrp: 649 },

  // MAHALAXMI Cookware
  { id: 30, name: "MAHALAXMI APPAM PAN 230 X 3 MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 72, mrp: 1405 },
  { id: 31, name: "MAHALAXMI KADAI 280 MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1260 },
  { id: 32, name: "MAHALAXMI TAWA 280X3MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1100 },
  { id: 33, name: "MAHALAXMI TAWA 280X3MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1250, induction: true },
  { id: 34, name: "MAHALAXMI TAWA 280X4MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1250 },
  { id: 35, name: "MAHALAXMI TAWA 280X4MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1400, induction: true },
  { id: 36, name: "MAHALAXMI TAWA 300X3MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1100 },
  { id: 37, name: "MAHALAXMI TAWA 300X3MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1250, induction: true },
  { id: 38, name: "MAHALAXMI TAWA 300X4MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1400 },
  { id: 39, name: "MAHALAXMI TAWA 300X4MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1550, induction: true },
  { id: 40, name: "MAHALAXMI TAWA 300X5MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1550 },
  { id: 41, name: "MAHALAXMI TAWA-300X5MM IB", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1700, induction: true },
  { id: 42, name: "MAHALAXMI CONCAVE TAWA-300X3MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1150 },
  { id: 43, name: "MAHALAXMI CONCAVE TAWA-300X4MM", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1450 },
  { id: 44, name: "MAHALAXMI BRIYANI POT 7 LITRES", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 1985 },
  { id: 45, name: "MAHALAXMI BRIYANI POT 10 LITRES", brand: "Mahalaxmi", category: "Tawa & Kadai", caseLot: 24, mrp: 2355 },
  { id: 46, name: "MAHALAXMI INDUCTION STOVE -1800 W", brand: "Mahalaxmi", category: "Appliances", caseLot: 8, mrp: 4350, induction: true },

  // Triply & Cast Iron
  { id: 47, name: "MAHALAXMI SS TRIPLY KADAI 18 CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 2050, induction: true },
  { id: 48, name: "MAHALAXMI SS TRIPLY KADAI 22 CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 2195, induction: true },
  { id: 49, name: "MAHALAXMI SS TRIPLY FRY PAN 22 CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 1365, induction: true },
  { id: 50, name: "MAHALAXMI SS TRIPLY FRY PAN 24 CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 1525, induction: true },
  { id: 51, name: "MAHALAXMI CAST IRON DOSA TAWA 30CM", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 1977 },
  { id: 52, name: "MAHALAXMI CAST IRON PANIYARAKAL 9 PIT", brand: "Mahalaxmi", category: "Triply & Cast Iron", caseLot: null, mrp: 1815 },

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
];

export const SIGNATURE_CHAPTERS = [
  {
    index: "01",
    tag: "SIGNATURE COOKWARE",
    title: "Diva OLPC 3L – 7.5L",
    watermark: "DIVA",
    price: "From ₹1,295",
    description:
      "Virgin-grade aluminium outer-lid pressure cookers with 5-year warranty, ergonomic heat-resistant handles, and optional induction base.",
    image: "/images/diva-cooker.jpg",
    category: "Pressure Cookers" as Category,
    highlights: ["5 Years Warranty", "Gas & Induction (IB)", "Case Lot 12–18 pcs"],
  },
  {
    index: "02",
    tag: "HEAVY DUTY SERIES",
    title: "Daspan 1L – 12L & Combi",
    watermark: "DASPAN",
    price: "From ₹1,250",
    description:
      "Built for Indian homes and commercial kitchens — from compact 1L personal cookers to 12L family and 5+3.5L combi sets.",
    image: "/images/diva-cooker-box.jpg",
    category: "Pressure Cookers" as Category,
    highlights: ["1L to 12L Range", "Combi Packs Available", "Madurai Heritage"],
  },
  {
    index: "03",
    tag: "TRIPLY & CAST IRON",
    title: "Mahalaxmi Triply & Tawa",
    watermark: "TRIPLY",
    price: "From ₹1,100",
    description:
      "3mm–5mm heavy-gauge non-stick tawas, 30cm cast iron dosa tawas, 9-pit paniyarakals, and SS Triply kadais & fry pans.",
    image: "/images/psy-range.jpg",
    category: "Triply & Cast Iron" as Category,
    highlights: ["Up to 5mm Gauge", "Triply Stainless", "Induction Ready"],
  },
  {
    index: "04",
    tag: "KITCHEN APPLIANCES",
    title: "Wet & Mixer Grinders",
    watermark: "UKON",
    price: "From ₹3,630",
    description:
      "Table-top wet grinders (2L & 2.5L with masala drum), 500W–800W 3-jar mixer grinders, and 1800W induction cooktops.",
    image: "/images/psy-range.jpg",
    category: "Appliances" as Category,
    highlights: ["500W / 800W Motors", "2.5L Masala Drum", "1800W Induction"],
  },
];
