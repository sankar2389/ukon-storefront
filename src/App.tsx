import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  MapPin,
  Minus,
  Package,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  CATALOG,
  SIGNATURE_CHAPTERS,
  type BrandLine,
  type CatalogItem,
  type Category,
} from "./data/catalog";

type OrderMode = "retail" | "dealer";

interface CartEntry {
  item: CatalogItem;
  qty: number;
}

const CATEGORIES: Array<"All" | Category> = [
  "All",
  "Pressure Cookers",
  "Tawa & Kadai",
  "Triply & Cast Iron",
  "Appliances",
  "Combos & Stoves",
  "Spares & Lighters",
];

const BRANDS: Array<"All" | BrandLine> = [
  "All",
  "Diva",
  "Daspan",
  "Mahalaxmi",
  "Saraswathi",
  "Icon",
  "Grace",
];

const inr = (n: number) =>
  `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

export default function App() {
  const [mode, setMode] = useState<OrderMode>("retail");
  const [chapterIdx, setChapterIdx] = useState(0);
  const [category, setCategory] = useState<"All" | Category>("All");
  const [brandFilter, setBrandFilter] = useState<"All" | BrandLine>("All");
  const [inductionOnly, setInductionOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<number, CartEntry>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [gstin, setGstin] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const chapter = SIGNATURE_CHAPTERS[chapterIdx];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (brandFilter !== "All" && item.brand !== brandFilter) return false;
      if (inductionOnly && !item.induction) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, brandFilter, inductionOnly, query]);

  const cartItems = useMemo(() => Object.values(cart), [cart]);
  const cartCount = useMemo(
    () => cartItems.reduce((sum, e) => sum + e.qty, 0),
    [cartItems],
  );
  const cartTotal = useMemo(
    () =>
      cartItems.reduce((sum, e) => {
        const unitMultiplier = mode === "dealer" && e.item.caseLot ? e.item.caseLot : 1;
        return sum + e.item.mrp * unitMultiplier * e.qty;
      }, 0),
    [cartItems, mode],
  );

  const addToCart = (item: CatalogItem) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: { item, qty: (existing?.qty ?? 0) + 1 },
      };
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) => {
      const cur = prev[id];
      if (!cur) return prev;
      const next = cur.qty + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: { ...cur, qty: next } };
    });
  };

  const whatsappUrl = useMemo(() => {
    const lines = cartItems.map((e) => {
      const mult = mode === "dealer" && e.item.caseLot ? e.item.caseLot : 1;
      const unitLabel = mode === "dealer" && e.item.caseLot ? `${e.qty} case(s) x ${mult} pcs` : `${e.qty} pc(s)`;
      return `- ${e.item.name}: ${unitLabel} (${inr(e.item.mrp * mult * e.qty)})`;
    });
    const text = [
      `Hello PSY Daspan / UKON Team,`,
      `Mode: ${mode === "dealer" ? "Dealer Case Lot Order" : "Retail Order"}`,
      customerName ? `Name: ${customerName}` : "",
      customerPhone ? `Phone: ${customerPhone}` : "",
      mode === "dealer" && gstin ? `GSTIN: ${gstin}` : "",
      `Items:`,
      ...lines,
      `Estimated MRP Total: ${inr(cartTotal)}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/919585252595?text=${encodeURIComponent(text)}`;
  }, [cartItems, mode, customerName, customerPhone, gstin, cartTotal]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Light Daylight Floating Header */}
      <header className="sticky top-0 z-30 border-b border-white/25 bg-[#3b6fd8]/85 text-white backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/57-years.png"
              alt="57 Years of Excellence"
              className="h-9 w-9 rounded-full bg-white object-contain p-0.5 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xl font-bold tracking-wide text-white">
                  UKON
                </span>
                <span className="rounded-full border border-white/30 bg-white/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white">
                  by PSY Daspan
                </span>
              </div>
              <p className="hidden text-[11px] text-blue-100/90 sm:block">
                Madurai · Since 1969 · Diva · Daspan · Saraswathi · Mahalaxmi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex rounded-full border border-white/30 bg-white/15 p-0.5 text-xs backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setMode("retail")}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  mode === "retail"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-white/90 hover:text-white"
                }`}
              >
                Retail MRP
              </button>
              <button
                type="button"
                onClick={() => setMode("dealer")}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  mode === "dealer"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-white/90 hover:text-white"
                }`}
              >
                Dealer Case Lot
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-white/35 bg-white/15 px-3.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              <ShoppingBag className="h-4 w-4 text-[#d9f94b]" />
              <span className="hidden sm:inline">My Cart</span>
              <span className="rounded-full bg-[#d9f94b] px-1.5 py-0.5 text-[10px] font-bold text-slate-950 tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Light-Themed 3D Daylight Showcase (Inspired by PrettySites Daytrip) */}
      <section
        className="relative min-h-[560px] overflow-hidden bg-gradient-to-b from-[#3b6fd8] via-[#5388e8] to-[#7ab0f6] text-white select-none lg:min-h-[640px]"
        onPointerDown={(e) => {
          (e.currentTarget as HTMLElement).dataset.dragX = String(e.clientX);
        }}
        onPointerUp={(e) => {
          const startX = Number((e.currentTarget as HTMLElement).dataset.dragX || 0);
          if (!startX) return;
          const delta = e.clientX - startX;
          if (Math.abs(delta) > 48) {
            setChapterIdx((i) =>
              delta < 0
                ? (i + 1) % SIGNATURE_CHAPTERS.length
                : (i - 1 + SIGNATURE_CHAPTERS.length) % SIGNATURE_CHAPTERS.length,
            );
          }
        }}
      >
        {/* Full-bleed 3D Daylight Render Backdrop */}
        <img
          key={chapter.image}
          src={chapter.image}
          alt={chapter.title}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-all duration-700"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2f5ec4]/45 via-transparent to-[#244da8]/55" />

        {/* Giant White Display Wordmark Across Upper Sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 text-center font-display text-[22vw] font-black uppercase leading-none tracking-[0.06em] text-white/90 mix-blend-overlay sm:top-4 lg:text-[14rem]"
        >
          {chapter.watermark}
        </div>

        {/* HUD Overlay Grid */}
        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl flex-col justify-between px-4 pb-6 pt-8 sm:px-6 lg:min-h-[640px] lg:pb-8 lg:pt-12">
          {/* Top-side Specs Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5 rounded-2xl border border-white/25 bg-slate-950/20 p-3.5 backdrop-blur-md">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-100">
                UKON / MADURAI · 1969
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <span className="tabular-nums">
                  {chapter.index} / 0{SIGNATURE_CHAPTERS.length}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#d9f94b]" />
                <span>{chapter.shortLabel}</span>
              </div>
              <div className="flex items-center gap-1.5 pt-0.5">
                <button
                  type="button"
                  aria-label="Previous 3D item"
                  onClick={() =>
                    setChapterIdx(
                      (i) => (i - 1 + SIGNATURE_CHAPTERS.length) % SIGNATURE_CHAPTERS.length,
                    )
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white hover:bg-white/25"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next 3D item"
                  onClick={() =>
                    setChapterIdx((i) => (i + 1) % SIGNATURE_CHAPTERS.length)
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white hover:bg-white/25"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <span className="ml-1 text-[11px] text-blue-100">
                  Drag or click swatches
                </span>
              </div>
            </div>

            <div className="hidden text-right sm:block rounded-2xl border border-white/25 bg-slate-950/20 p-3.5 backdrop-blur-md">
              <div className="font-display text-2xl font-bold tabular-nums text-white">
                {chapter.price}
              </div>
              <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-blue-100">
                57 YRS · {CATALOG.length} SKUS
              </div>
            </div>
          </div>

          {/* Bottom HUD Row: Left CTA + Center Scroll + Right Swatches */}
          <div className="mt-auto flex flex-col gap-5 pt-40 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-sm space-y-3 rounded-2xl border border-white/25 bg-slate-950/25 p-4 backdrop-blur-md">
              <div>
                <h1 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {chapter.title}
                </h1>
                <p className="mt-1 text-xs leading-relaxed text-blue-50/95">
                  {chapter.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = CATALOG.find((c) => c.id === chapter.skuId);
                    if (target) {
                      addToCart(target);
                      setCartOpen(true);
                    }
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#d9f94b] px-5 text-xs font-bold text-slate-950 shadow-lg transition-transform hover:scale-[1.02]"
                >
                  Order Signature Item
                  <Sparkles className="h-3.5 w-3.5" />
                </button>
                <a
                  href="#catalog"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/40 bg-white/15 px-4 text-xs font-semibold text-white backdrop-blur hover:bg-white/25"
                >
                  {CATALOG.length} SKUs
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <a
              href="#catalog"
              className="hidden items-center gap-1.5 self-end pb-2 text-xs font-medium text-white/90 hover:text-white lg:inline-flex"
            >
              ↓ Scroll to explore
            </a>

            {/* Daytrip-style Swatch Switcher */}
            <div className="flex flex-col items-start gap-2 rounded-2xl border border-white/25 bg-slate-950/20 p-3.5 backdrop-blur-md sm:items-end">
              <div className="flex items-center gap-2.5">
                {SIGNATURE_CHAPTERS.map((c, idx) => {
                  const active = idx === chapterIdx;
                  return (
                    <button
                      key={c.index}
                      type="button"
                      title={c.shortLabel}
                      aria-label={`Switch to ${c.shortLabel}`}
                      onClick={() => setChapterIdx(idx)}
                      className={`h-7 w-7 rounded-full transition-all ${
                        active
                          ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#3b6fd8]"
                          : "opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: c.swatchColor }}
                    />
                  );
                })}
              </div>
              <div className="text-xs font-semibold text-white">
                {chapter.swatchLabel} · {chapter.shortLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <main id="catalog" className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950">
              Complete Product Catalog
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Showing{" "}
              <span className="font-semibold text-stone-900 tabular-nums">{filtered.length}</span>{" "}
              of {CATALOG.length} products ·{" "}
              {mode === "dealer"
                ? "Dealer Case Lot pricing active"
                : "Retail MRP pricing active"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cooker, tawa, grinder..."
                className="h-9 w-60 rounded-lg border border-stone-300 bg-white pl-8 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setInductionOnly((v) => !v)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
                inductionOnly
                  ? "border-amber-600 bg-amber-50 text-amber-800"
                  : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              Induction Base (IB)
            </button>
          </div>
        </div>

        {/* Category & Brand Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  category === c
                    ? "bg-stone-950 text-white"
                    : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {BRANDS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrandFilter(b)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                  brandFilter === b
                    ? "bg-amber-500 text-stone-950"
                    : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-100"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => {
            const inCart = cart[item.id]?.qty ?? 0;
            const caseTotal = item.caseLot ? item.mrp * item.caseLot : null;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 transition-colors hover:border-amber-400"
              >
                <div>
                  <div className="relative mb-3 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-stone-100 bg-stone-50/80 p-3">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/images/psy-range.jpg";
                        }}
                        className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-stone-400">
                        <Package className="h-7 w-7 stroke-[1.5]" />
                        <span className="text-[10px] font-medium uppercase tracking-wider">
                          {item.brand} Genuine Part
                        </span>
                      </div>
                    )}
                    {item.originalMrp && item.originalMrp > item.mrp && (
                      <span className="absolute left-2 top-2 rounded-md bg-emerald-600 px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums">
                        Save {Math.round(((item.originalMrp - item.mrp) / item.originalMrp) * 100)}%
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-stone-700">
                      {item.brand}
                    </span>
                    <span className="font-mono text-[10px] text-stone-400">
                      SKU #{String(item.id).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-sm font-semibold leading-snug text-stone-950">
                    {item.name}
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-stone-200 px-2 py-0.5 text-[10px] text-stone-500">
                      {item.category}
                    </span>
                    {item.induction && (
                      <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                        Induction Ready
                      </span>
                    )}
                    {item.warranty && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                        <ShieldCheck className="h-3 w-3" />
                        {item.warranty}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 border-t border-stone-100 pt-3">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      {mode === "dealer" && item.caseLot && caseTotal ? (
                        <>
                          <div className="text-[11px] font-medium text-amber-700">
                            Case Lot: {item.caseLot} pcs
                          </div>
                          <div className="text-lg font-bold text-stone-950 tabular-nums">
                            {inr(caseTotal)}
                            <span className="ml-1 text-[11px] font-normal text-stone-400">
                              ({inr(item.mrp)}/pc)
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-[11px] text-stone-400">
                            {item.originalMrp ? "Offer Price" : "MRP"}
                            {item.caseLot ? ` · Case Lot ${item.caseLot}` : ""}
                          </div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-lg font-bold text-stone-950 tabular-nums">
                              {inr(item.mrp)}
                            </span>
                            {item.originalMrp && item.originalMrp > item.mrp && (
                              <span className="text-xs text-stone-400 line-through tabular-nums">
                                {inr(item.originalMrp)}
                              </span>
                            )}
                          </div>
                        </>
                      )}
                    </div>

                    {inCart > 0 ? (
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="rounded p-1 text-stone-600 hover:bg-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-semibold tabular-nums">
                          {inCart}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="rounded p-1 text-stone-600 hover:bg-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-stone-950 px-3 text-xs font-medium text-white transition-colors hover:bg-amber-500 hover:text-stone-950"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {mode === "dealer" && item.caseLot ? "Add Case" : "Add"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-[#0c0a09] text-stone-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/57-years.png"
                alt="57 Years"
                className="h-10 w-10 rounded-full bg-white p-0.5"
              />
              <div>
                <div className="font-display text-lg font-bold text-amber-400">
                  PSY Daspan Industries Pvt. Ltd.
                </div>
                <div className="text-xs text-stone-400">57 Years of Excellence · Madurai</div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-stone-400">
              House of UKON, Diva, Daspan, PSY Saraswathi, and PSY Mahalaxmi cookware &amp; home
              appliances.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-semibold text-white">Warehouse &amp; Dispatch</div>
            <p className="flex items-start gap-2 text-stone-400">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              Pandian Saraswathi Warehouse, 2-1-32, Milakaranai, Pasingapuram, Madurai - 625 018
            </p>
            <p className="flex items-center gap-2 text-stone-400">
              <Phone className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              Customer Care: +91 95852 52595
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-semibold text-white">Powered by Perqz</div>
            <p className="text-stone-400">
              Hosted on Perqz Cloud (`ap-south-1` Mumbai) with automatic HTTPS and Perqz Brand
              Workspace integration.
            </p>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-stone-950/50 backdrop-blur-[1px]"
          onClick={() => setCartOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <div>
                <h2 className="text-base font-semibold text-stone-950">
                  {mode === "dealer" ? "Dealer Case Lot Order" : "Your Shopping Cart"}
                </h2>
                <p className="text-xs text-stone-500">
                  {cartCount} line item(s) · {mode === "dealer" ? "Bulk GST Quote" : "Retail MRP"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {cartItems.length === 0 ? (
                <p className="py-12 text-center text-xs text-stone-500">
                  Your cart is empty. Add products from the catalog to begin.
                </p>
              ) : (
                cartItems.map(({ item, qty }) => {
                  const mult = mode === "dealer" && item.caseLot ? item.caseLot : 1;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold text-stone-900">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-stone-500">
                          {mode === "dealer" && item.caseLot
                            ? `${qty} case(s) x ${item.caseLot} pcs @ ${inr(item.mrp)}`
                            : `${qty} pc(s) @ ${inr(item.mrp)}`}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-stone-950 tabular-nums">
                          {inr(item.mrp * mult * qty)}
                        </span>
                        <div className="flex items-center gap-1 rounded-md border border-stone-200 px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            className="p-0.5 text-stone-600"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-medium tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="p-0.5 text-stone-600"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}

              {cartItems.length > 0 && (
                <div className="space-y-2.5 border-t border-stone-100 pt-4">
                  <input
                    placeholder="Your Name / Business Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="h-9 w-full rounded-lg border border-stone-200 px-3 text-xs focus:border-amber-500 focus:outline-none"
                  />
                  <input
                    placeholder="Phone / WhatsApp Number"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="h-9 w-full rounded-lg border border-stone-200 px-3 text-xs focus:border-amber-500 focus:outline-none"
                  />
                  {mode === "dealer" && (
                    <input
                      placeholder="GSTIN (Optional for B2B Invoice)"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value.toUpperCase())}
                      className="h-9 w-full rounded-lg border border-stone-200 px-3 font-mono text-xs focus:border-amber-500 focus:outline-none"
                    />
                  )}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="space-y-3 border-t border-stone-200 bg-stone-50 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-stone-600">Estimated Total (MRP)</span>
                  <span className="text-lg font-bold text-stone-950 tabular-nums">
                    {inr(cartTotal)}
                  </span>
                </div>
                {orderPlaced ? (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                    <Check className="h-4 w-4 shrink-0" />
                    Order summary prepared! Send on WhatsApp below to confirm dispatch from Madurai.
                  </div>
                ) : null}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderPlaced(true)}
                    className="h-10 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-900 hover:bg-stone-100"
                  >
                    Save Order
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-amber-500 text-xs font-semibold text-stone-950 hover:bg-amber-400"
                  >
                    Order via WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
