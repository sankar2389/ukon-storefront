import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Check,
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

const MILLIBAR_SHELF_IDS = [4, 25, 27, 76] as const;

const MOTION_STAGES = [
  {
    index: "01",
    metric: "57 yrs",
    title: "Diva 5L Induction Cooker",
    copy: "Virgin-grade aluminium outer-lid pressure cooker with 5-year warranty and induction-ready base.",
    image: "/images/daylight-diva-cooker.jpg",
    skuId: 4,
    price: "₹1,775",
  },
  {
    index: "02",
    metric: "5 mm",
    title: "Mahalaxmi Triply & Tawa",
    copy: "Heavy-gauge triply stainless kadais and 5mm non-stick tawas for even heat distribution.",
    image: "/images/daylight-triply-kadai.jpg",
    skuId: 48,
    price: "₹2,195",
  },
  {
    index: "03",
    metric: "800 W",
    title: "Icon 800W 3-Jar Mixer",
    copy: "High-torque copper motor built for heavy Indian masalas, chutneys, and wet batter.",
    image: "/images/daylight-icon-mixer.jpg",
    skuId: 25,
    price: "₹4,950",
  },
  {
    index: "04",
    metric: "Granite",
    title: "Dura 2L Table Top Grinder",
    copy: "Natural granite roller stones with quiet drive for daily idli and dosa batter.",
    image: "/images/daylight-dura-grinder.jpg",
    skuId: 27,
    price: "₹5,750",
  },
  {
    index: "05",
    metric: "3 Burner",
    title: "Glory Glasstop Gas Stove",
    copy: "Toughened black glass top with forged brass burners and heavy cast-iron pan supports.",
    image: "/images/daylight-glory-stove.jpg",
    skuId: 76,
    price: "₹7,850",
  },
] as const;

function MotionPipelineShowcase({
  onAddSku,
  onExplore,
}: {
  onAddSku: (skuId: number) => void;
  onExplore: () => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      MOTION_STAGES.length - 1,
      Math.max(0, Math.floor(latest * MOTION_STAGES.length)),
    );
    setActiveIdx(idx);
  });

  const stageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.08, 1.02]);
  const stageX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ["0%", "-2%", "2%", "-2%", "0%"],
  );
  const stage = MOTION_STAGES[activeIdx];

  // Clicking a switcher must move the scroll position to that stage, otherwise
  // the scroll listener overwrites activeIdx on the next tick and it snaps back.
  const goToStage = (idx: number) => {
    const el = trackRef.current;
    if (!el) {
      setActiveIdx(idx);
      return;
    }
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    const progress = (idx + 0.5) / MOTION_STAGES.length;
    window.scrollTo({ top: trackTop + progress * scrollable, behavior: "smooth" });
    setActiveIdx(idx);
  };

  return (
    <section ref={trackRef} className="relative h-[280vh] bg-[#3b6fd8] text-white">
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center overflow-hidden">
        {/* Scroll-driven parallax (scale + drift) lives on this wrapper so the
            image's own enter/exit scale pop is not overridden by a style MotionValue. */}
        <motion.div
          style={{ scale: stageScale, x: stageX }}
          className="absolute inset-0"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={stage.image}
              src={stage.image}
              alt={stage.title}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />
          </AnimatePresence>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/65 via-slate-950/20 to-slate-950/25" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-end">
          <motion.div
            key={stage.index}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="max-w-lg space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#d9f94b]" />
              {stage.index} / 0{MOTION_STAGES.length} · Scroll Multi-Angle
            </div>

            <div className="font-display text-6xl font-black leading-none tracking-tight text-white sm:text-8xl">
              {stage.metric}
            </div>

            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              {stage.title}
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-blue-50/95">
              {stage.copy}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onAddSku(stage.skuId)}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f97316] px-6 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-500/30 transition-transform hover:scale-[1.03]"
              >
                Add to Tray · {stage.price}
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/25"
              >
                Explore {CATALOG.length} SKUs
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* 5-Render Quick Switcher */}
          <div className="flex flex-wrap gap-2 rounded-2xl border border-white/25 bg-slate-950/30 p-2.5 backdrop-blur-md lg:flex-col">
            {MOTION_STAGES.map((s, idx) => (
              <button
                key={s.index}
                type="button"
                onClick={() => goToStage(idx)}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs transition-all ${
                  activeIdx === idx
                    ? "bg-white text-slate-950 font-bold shadow-sm"
                    : "text-white/85 hover:bg-white/15"
                }`}
              >
                <span className="font-mono text-[11px] opacity-70">{s.index}</span>
                <span className="whitespace-nowrap">{s.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [mode, setMode] = useState<OrderMode>("retail");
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

  const shelfItems = useMemo(
    () =>
      MILLIBAR_SHELF_IDS.map((id) => CATALOG.find((c) => c.id === id)).filter(
        (x): x is CatalogItem => Boolean(x),
      ),
    [],
  );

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
      {/* Light Millibar Floating Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 text-slate-900 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
            <img
              src="/images/57-years.png"
              alt="57 Years of Excellence"
              className="h-8 w-8 shrink-0 rounded-full border border-slate-200 bg-white object-contain p-0.5 sm:h-9 sm:w-9"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-black tracking-tight text-slate-950 sm:text-xl">
                  UKON
                </span>
                <span className="hidden rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-orange-600 sm:inline-flex">
                  by PSY Daspan
                </span>
              </div>
              <p className="hidden text-[11px] text-slate-500 md:block">
                Madurai · Since 1969 · Diva · Daspan · Saraswathi · Mahalaxmi
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <div className="flex shrink-0 rounded-full border border-slate-200 bg-slate-100 p-0.5 text-[11px] sm:text-xs">
              <button
                type="button"
                onClick={() => setMode("retail")}
                className={`whitespace-nowrap rounded-full px-2.5 py-1 font-medium transition-colors sm:px-3 ${
                  mode === "retail"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <span className="sm:hidden">Retail</span>
                <span className="hidden sm:inline">Retail MRP</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("dealer")}
                className={`whitespace-nowrap rounded-full px-2.5 py-1 font-medium transition-colors sm:px-3 ${
                  mode === "dealer"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <span className="sm:hidden">Dealer</span>
                <span className="hidden sm:inline">Dealer Case Lot</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#f97316] px-3 text-[11px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02] sm:h-9 sm:gap-2 sm:px-4 sm:text-xs"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span>
                {cartCount > 0 ? `${cartCount} · ${inr(cartTotal)}` : "Tray (0)"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Sticky 5-Render Motion Pipeline */}
      <MotionPipelineShowcase
        onAddSku={(skuId) => {
          const item = CATALOG.find((c) => c.id === skuId);
          if (item) {
            addToCart(item);
            setCartOpen(true);
          }
        }}
        onExplore={() =>
          document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* Beat 3: Full-Bleed Sunlit "Now you're ready" */}
      <section className="relative overflow-hidden bg-[#3b6fd8] py-20 text-white">
        <img
          src="/images/daylight-triply-kadai.jpg"
          alt="Mahalaxmi Triply Cookware"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/60 via-slate-950/25 to-transparent" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-display text-4xl font-black tracking-tight text-white sm:text-6xl">
              Now you&apos;re ready
            </h2>
            <p className="mt-2 text-sm text-blue-50/90">
              Order single units at MRP or switch to Dealer Case Lot for wholesale dispatch.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMode((m) => (m === "retail" ? "dealer" : "retail"))}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#f97316] px-6 text-xs font-bold text-white shadow-lg shadow-orange-500/30 transition-transform hover:scale-[1.03]"
          >
            {mode === "retail" ? "Switch to Dealer Case Lot" : "Switch to Retail MRP"}
          </button>
        </div>
      </section>

      {/* Beat 4: Seamless "Take what you like" Spring Lift-Up Shelf */}
      <section id="shelf" className="border-b border-slate-200 bg-[#e9eff6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Take what you like
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Tap <span className="font-bold text-slate-900">+</span> to lift your picks onto the tray.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 tabular-nums">
                {cartCount > 0 ? `${cartCount} items, ${inr(cartTotal)}` : "Nothing picked yet"}
              </span>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#f97316] px-5 text-xs font-bold text-white shadow-md shadow-orange-500/20 hover:bg-orange-600"
              >
                Keep them in my tray
              </button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {shelfItems.map((item) => {
              const qty = cart[item.id]?.qty ?? 0;
              const lifted = qty > 0;
              return (
                <div key={item.id} className="flex flex-col items-center text-center">
                  <motion.div
                    animate={{
                      y: lifted ? -28 : 0,
                      scale: lifted ? 1.12 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className="relative flex h-56 w-full items-center justify-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-48 w-48 object-contain mix-blend-multiply drop-shadow-[0_24px_20px_rgba(15,23,42,0.22)]"
                    />
                  </motion.div>

                  <h3 className="mt-2 line-clamp-1 text-base font-bold text-slate-950">
                    {item.name}
                  </h3>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {item.brand} · {inr(item.mrp)}
                  </div>

                  <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => updateQty(item.id, -1)}
                      disabled={qty === 0}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-5 text-center text-sm font-bold text-slate-950 tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Add ${item.name}`}
                      onClick={() => addToCart(item)}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-slate-900 hover:bg-orange-50 hover:text-orange-600"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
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
