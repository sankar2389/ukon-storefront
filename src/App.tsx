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
    <div className="min-h-screen bg-[#faf7f2] text-stone-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#0c0a09]/95 text-stone-100 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/57-years.png"
              alt="57 Years of Excellence"
              className="h-9 w-9 rounded-full bg-white/95 object-contain p-0.5"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xl font-bold tracking-wide text-amber-400">
                  UKON
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-300">
                  by PSY Daspan
                </span>
              </div>
              <p className="hidden text-[11px] text-stone-400 sm:block">
                Madurai · Since 1969 · Diva · Daspan · Saraswathi · Mahalaxmi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex rounded-lg border border-stone-700 bg-stone-900 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setMode("retail")}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  mode === "retail"
                    ? "bg-amber-500 text-stone-950"
                    : "text-stone-400 hover:text-white"
                }`}
              >
                Retail MRP
              </button>
              <button
                type="button"
                onClick={() => setMode("dealer")}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  mode === "dealer"
                    ? "bg-amber-500 text-stone-950"
                    : "text-stone-400 hover:text-white"
                }`}
              >
                Dealer Case Lot
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-stone-700 bg-stone-900 px-3 text-xs font-medium text-white transition-colors hover:border-amber-500/60"
            >
              <ShoppingBag className="h-4 w-4 text-amber-400" />
              <span className="hidden sm:inline">Cart</span>
              <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-stone-950 tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Obsidian Editorial Stage (Mr. Biriyaniwala + Sushi Verse Showcase) */}
      <section
        className="relative overflow-hidden bg-[#0b0a09] text-stone-100 select-none"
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
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(245,158,11,0.18),transparent_58%)]" />

        {/* Giant Layered Watermark Behind Product */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[22vw] font-bold leading-none tracking-[0.08em] text-stone-100/[0.045] lg:text-[15rem]"
        >
          {chapter.watermark}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:pb-12 lg:pt-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Rail: Chapter Meta, Copy & CTAs */}
            <div className="space-y-5 lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                57 Years of Cookware Craft · Madurai
              </div>

              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                <span className="tabular-nums">
                  {chapter.index} / 0{SIGNATURE_CHAPTERS.length}
                </span>
                <span className="h-px w-8 bg-amber-500/40" />
                <span>{chapter.tag}</span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-stone-50 sm:text-5xl">
                {chapter.title}
              </h1>

              <div className="font-display text-2xl font-semibold text-amber-400 tabular-nums">
                {chapter.price}
              </div>

              <p className="text-sm leading-relaxed text-stone-300">
                {chapter.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {chapter.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-stone-700/80 bg-stone-900/90 px-2.5 py-1 text-[11px] text-stone-300"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const target = CATALOG.find((c) => c.id === chapter.skuId);
                    if (target) {
                      addToCart(target);
                      setCartOpen(true);
                    }
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-amber-500 px-4 text-xs font-semibold text-stone-950 transition-colors hover:bg-amber-400"
                >
                  <Plus className="h-4 w-4" />
                  Order Signature Item
                </button>
                <a
                  href="#catalog"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-stone-700 bg-stone-900/80 px-4 text-xs font-medium text-stone-200 transition-colors hover:border-amber-500/60"
                >
                  Explore {CATALOG.length} SKUs
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Center Stage: Studio-Lit Nano Banana Hero Shot */}
            <div className="relative lg:col-span-5">
              <div className="group relative overflow-hidden rounded-3xl border border-stone-800/80 bg-[#0b0a09] shadow-2xl">
                <img
                  key={chapter.image}
                  src={chapter.image}
                  alt={chapter.title}
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:aspect-[4/3]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-stone-300">
                  <span className="rounded-full border border-stone-700/80 bg-stone-950/80 px-2.5 py-1 backdrop-blur">
                    Drag or click to switch
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory(chapter.category);
                      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-stone-950/80 px-3 py-1 font-medium text-amber-300 backdrop-blur hover:bg-amber-500 hover:text-stone-950"
                  >
                    Filter {chapter.category} <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Rail: THE LINEUP Quick-Jump Index */}
            <div className="space-y-3 lg:col-span-3">
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
                  THE LINEUP
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous collection"
                    onClick={() =>
                      setChapterIdx(
                        (i) => (i - 1 + SIGNATURE_CHAPTERS.length) % SIGNATURE_CHAPTERS.length,
                      )
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-stone-800 text-stone-400 hover:border-stone-600 hover:text-white"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next collection"
                    onClick={() =>
                      setChapterIdx((i) => (i + 1) % SIGNATURE_CHAPTERS.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-stone-800 text-stone-400 hover:border-stone-600 hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                {SIGNATURE_CHAPTERS.map((c, idx) => {
                  const active = idx === chapterIdx;
                  return (
                    <button
                      key={c.index}
                      type="button"
                      onClick={() => setChapterIdx(idx)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${
                        active
                          ? "border-amber-500/50 bg-amber-500/10 text-white"
                          : "border-stone-800/60 bg-stone-950/40 text-stone-400 hover:border-stone-700 hover:text-stone-200"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            active ? "text-amber-400 font-bold" : "text-stone-500"
                          }`}
                        >
                          {c.index}
                        </span>
                        <span className="truncate text-xs font-medium">
                          {c.shortLabel}
                        </span>
                      </div>
                      <span className="ml-2 shrink-0 text-[11px] text-stone-400 tabular-nums">
                        {c.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-stone-800 pt-3 text-center">
                <div>
                  <div className="text-sm font-semibold text-white tabular-nums">57 yrs</div>
                  <div className="text-[10px] text-stone-500">Since 1969</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white tabular-nums">{CATALOG.length}</div>
                  <div className="text-[10px] text-stone-500">Total SKUs</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white tabular-nums">5 Yrs</div>
                  <div className="text-[10px] text-stone-500">Warranty</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Editorial Progress Bar */}
          <div className="mt-8 flex items-center gap-4 border-t border-stone-800/80 pt-4 text-[11px] uppercase tracking-[0.18em] text-stone-400">
            <span className="shrink-0 tabular-nums text-amber-400">
              {chapter.index} / 0{SIGNATURE_CHAPTERS.length}
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-stone-800">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-500"
                style={{
                  width: `${((chapterIdx + 1) / SIGNATURE_CHAPTERS.length) * 100}%`,
                }}
              />
            </div>
            <a
              href="#catalog"
              className="shrink-0 text-stone-300 transition-colors hover:text-amber-400"
            >
              Scroll to {CATALOG.length} Products ↓
            </a>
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
