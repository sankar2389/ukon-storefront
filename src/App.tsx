import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Flame,
  MapPin,
  Minus,
  Package,
  Phone,
  Plus,
  RotateCcw,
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

const SCROLL_BEATS = [
  {
    metric: "57 yrs",
    title: "Forged in Madurai",
    copy: "Virgin-grade aluminium & heavy-gauge stainless cookers built since 1969 with 5-year warranty.",
    image:
      "https://www.psyshoppy.com/public/uploads/all/FASC7dZrePAKFc6d8lDh2RIwFkThK3gzJU83YxaG.png",
    align: "right" as const,
  },
  {
    metric: "5 mm",
    title: "Even-heat gauge",
    copy: "3mm to 5mm non-stick tawas, triply kadais, and seasoned cast iron that hold heat without hot spots.",
    image:
      "https://www.psyshoppy.com/public/uploads/all/O3BN1DjSMdkPbX7JAEglgNC0kpfRoauu5h8QQnVK.webp",
    align: "left" as const,
  },
  {
    metric: "1800 W",
    title: "High-torque copper",
    copy: "800W 3-jar mixer grinders, granite-stone wet grinders, and induction cooktops made for Indian kitchens.",
    image:
      "https://www.psyshoppy.com/public/uploads/all/ybMalN5AoxVW6wZo5z1693kIxvw60KVf2pmpT9KT.png",
    align: "right" as const,
  },
];

function FrostWipeHero({
  onExplore,
}: {
  onExplore: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [wiped, setWiped] = useState(false);

  const paintFrost = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "rgba(241, 245, 249, 0.94)");
    grad.addColorStop(0.5, "rgba(226, 232, 240, 0.88)");
    grad.addColorStop(1, "rgba(248, 250, 252, 0.94)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle frosted crystal speckles
    for (let i = 0; i < 420; i++) {
      const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.65)" : "rgba(148,163,184,0.22)";
      ctx.beginPath();
      ctx.arc(Math.abs(x) * width, Math.abs(y) * height, (i % 3) + 1, 0, Math.PI * 2);
      ctx.fill();
    }
    setWiped(false);
  };

  useEffect(() => {
    paintFrost();
  }, []);

  const eraseAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    const r = 46;
    const g = ctx.createRadialGradient(x, y, r * 0.25, x, y, r);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (!wiped) setWiped(true);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#e4ebf5] via-[#eef3fa] to-[#f8fafc] text-slate-900">
      {/* Sunlit ambient glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-700 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-orange-500" />
            PSY Daspan · Madurai Since 1969
          </div>

          <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight text-slate-950 sm:text-7xl">
            Wipe the
            <br />
            steam off
          </h1>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            UKON crafts {CATALOG.length} cookware &amp; appliance essentials for Indian kitchens.
            <span className="font-semibold text-orange-600"> Brush the cooker with your hand</span>{" "}
            to reveal the finish.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#shelf"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f97316] px-6 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-[1.02]"
            >
              Pick Your Lineup
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-5 text-xs font-semibold text-slate-800 hover:bg-white"
            >
              Explore {CATALOG.length} SKUs
            </button>
          </div>
        </div>

        {/* Interactive 3D Tilt + Frost-Wipe Stage */}
        <div className="relative flex flex-col items-center lg:col-span-6">
          <div
            className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white bg-gradient-to-b from-white/90 to-slate-100/90 p-8 shadow-[0_30px_70px_-20px_rgba(15,23,42,0.2)]"
            style={{ perspective: "1200px" }}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ rx: -ny * 14, ry: nx * 18 });
              eraseAt(e.clientX, e.clientY);
            }}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            <div
              className="relative flex aspect-square items-center justify-center transition-transform duration-150 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <img
                src="https://www.psyshoppy.com/public/uploads/all/BnaSzlSj2LUwhnchnv9zhGSGIjaIagqBJs0s0KLq.png"
                alt="Diva 5L Induction Base Pressure Cooker"
                className="h-full w-full object-contain drop-shadow-[0_28px_28px_rgba(15,23,42,0.22)]"
              />
            </div>

            <canvas
              ref={canvasRef}
              width={480}
              height={480}
              onPointerDown={(e) => eraseAt(e.clientX, e.clientY)}
              className="absolute inset-0 h-full w-full cursor-grab touch-none"
            />

            <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>{wiped ? "Gleaming finish revealed" : "Brush to wipe frost"}</span>
              <span className="font-mono text-slate-700">DIVA 5L IB · ₹1,775</span>
            </div>
          </div>

          {wiped && (
            <button
              type="button"
              onClick={paintFrost}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Frost again
            </button>
          )}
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
  const [beatIdx, setBeatIdx] = useState(0);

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
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 text-slate-900 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/57-years.png"
              alt="57 Years of Excellence"
              className="h-9 w-9 rounded-full border border-slate-200 bg-white object-contain p-0.5"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xl font-black tracking-tight text-slate-950">
                  UKON
                </span>
                <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-orange-600">
                  by PSY Daspan
                </span>
              </div>
              <p className="hidden text-[11px] text-slate-500 sm:block">
                Madurai · Since 1969 · Diva · Daspan · Saraswathi · Mahalaxmi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setMode("retail")}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  mode === "retail"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Retail MRP
              </button>
              <button
                type="button"
                onClick={() => setMode("dealer")}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  mode === "dealer"
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Dealer Case Lot
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-[#f97316] px-4 text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.02]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>
                {cartCount > 0 ? `${cartCount} · ${inr(cartTotal)}` : "Tray (0)"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Beat 1: Millibar-style "Wipe the steam off" 3D Hero */}
      <FrostWipeHero
        onExplore={() =>
          document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* Beat 2: Scroll/Click 3D Craft Choreography (57 yrs -> 5 mm -> 1800 W) */}
      <section className="border-y border-slate-200/80 bg-[#edf2f8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-600">
                Craft Choreography
              </span>
              <h2 className="font-display text-3xl font-black tracking-tight text-slate-950">
                Built to outlast decades
              </h2>
            </div>
            <div className="flex gap-2">
              {SCROLL_BEATS.map((b, i) => (
                <button
                  key={b.metric}
                  type="button"
                  onClick={() => setBeatIdx(i)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    beatIdx === i
                      ? "bg-slate-950 text-white shadow-sm"
                      : "border border-slate-300 bg-white text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {b.metric}
                </button>
              ))}
            </div>
          </div>

          <div className="grid items-center gap-10 rounded-[2rem] border border-white bg-gradient-to-br from-white/95 to-slate-100/90 p-6 shadow-xl sm:p-10 lg:grid-cols-12">
            <div
              className={`space-y-4 lg:col-span-6 ${
                SCROLL_BEATS[beatIdx].align === "left" ? "lg:order-2" : ""
              }`}
            >
              <div className="font-display text-6xl font-black leading-none tracking-tight text-slate-950 sm:text-8xl">
                {SCROLL_BEATS[beatIdx].metric}
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                {SCROLL_BEATS[beatIdx].title}
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-slate-600">
                {SCROLL_BEATS[beatIdx].copy}
              </p>
            </div>

            <div
              className={`flex items-center justify-center lg:col-span-6 ${
                SCROLL_BEATS[beatIdx].align === "left" ? "lg:order-1" : ""
              }`}
              style={{ perspective: "1000px" }}
            >
              <img
                key={SCROLL_BEATS[beatIdx].image}
                src={SCROLL_BEATS[beatIdx].image}
                alt={SCROLL_BEATS[beatIdx].title}
                className="h-64 w-full max-w-sm object-contain drop-shadow-[0_26px_26px_rgba(15,23,42,0.2)] transition-all duration-500 hover:rotate-2 hover:scale-105 sm:h-72"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Beat 3: Sunlit "Now you're ready" Action Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#f8fafc] via-[#eef2f6] to-[#e2e8f0] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-display text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Now you&apos;re ready
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Order single units at MRP or switch to Dealer Case Lot for wholesale dispatch.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setMode((m) => (m === "retail" ? "dealer" : "retail"));
              }}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#f97316] px-6 text-xs font-bold text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-[1.02]"
            >
              {mode === "retail" ? "Switch to Dealer Case Lot" : "Switch to Retail MRP"}
            </button>
          </div>
        </div>
      </section>

      {/* Beat 4: Millibar "Take what you like" Physical Lift-Up 4-Item Shelf */}
      <section id="shelf" className="border-b border-slate-200 bg-[#e9eff6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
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

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shelfItems.map((item) => {
              const qty = cart[item.id]?.qty ?? 0;
              const lifted = qty > 0;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center rounded-3xl border border-white/80 bg-gradient-to-b from-white/70 to-[#dde6f0]/80 p-6 text-center shadow-sm"
                >
                  <div className="relative flex h-52 w-full items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`h-44 w-44 object-contain transition-all duration-500 ease-out ${
                        lifted
                          ? "-translate-y-7 scale-110 drop-shadow-[0_34px_24px_rgba(15,23,42,0.28)]"
                          : "translate-y-0 scale-100 drop-shadow-[0_14px_14px_rgba(15,23,42,0.16)]"
                      }`}
                    />
                  </div>

                  <h3 className="mt-2 line-clamp-1 text-base font-bold text-slate-950">
                    {item.name}
                  </h3>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {item.brand} · {inr(item.mrp)}
                  </div>

                  {/* Millibar - 0 + Stepper Pill */}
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
