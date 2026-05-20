import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import {
  ChevronRight, Laptop, Headphones, Camera, Watch, Shirt,
  Home, Dumbbell, BookOpen, Gamepad2, Sparkles, Layers,
  Truck, RotateCcw, ShieldCheck, Tag
} from "lucide-react";

const CATEGORY_ICONS = {
  electronics: <Laptop size={14} />,
  audio: <Headphones size={14} />,
  cameras: <Camera size={14} />,
  watches: <Watch size={14} />,
  clothing: <Shirt size={14} />,
  home: <Home size={14} />,
  fitness: <Dumbbell size={14} />,
  books: <BookOpen size={14} />,
  gaming: <Gamepad2 size={14} />,
  beauty: <Sparkles size={14} />,
  accessories: <Watch size={14} />,
};
function getCategoryIcon(cat) {
  return CATEGORY_ICONS[cat?.toLowerCase()] ?? <Layers size={14} />;
}

const PROMO_BANNERS = [
  { color: "from-violet-600/30 to-indigo-700/20", tag: "Flash Deal", title: "Up to 40% off Audio", sub: "Limited time — today only", cta: "Shop Audio" },
  { color: "from-emerald-600/20 to-teal-700/10", tag: "New Arrival", title: "Latest Electronics", sub: "Just landed in our store", cta: "Explore" },
];

function HomePage() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [categoryStats, setCategoryStats] = useState({});
  const [allCategories, setAllCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";

  useEffect(() => {
    const init = async () => {
      try {
        const { data } = await API.get("/products");
        const unique = [...new Set(data.map((p) => p.category))].filter(Boolean);
        setAllCategories(unique);
        const stats = {};
        data.forEach((p) => { stats[p.category] = (stats[p.category] || 0) + 1; });
        setCategoryStats(stats);
      } catch (e) { console.error(e); }
    };
    init();
  }, []);

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      try {
        let url = "/products";
        if (keyword) { url = `/products?keyword=${keyword}`; setCategory(""); }
        else if (category) { url = `/products?category=${category}`; }
        const { data } = await API.get(url);
        setProducts(data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetch_();
  }, [keyword, category]);

  const handleCategory = (cat) => {
    setCategory(cat);
    if (keyword) window.history.pushState({}, "", "/");
    document.getElementById("shop-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const totalProducts = Object.values(categoryStats).reduce((a, b) => a + b, 0);

  return (
    <div>
      {/* ── Hero ── */}
      {!keyword && !category && (
        <section className="hero-section">
          <div className="hero-content fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6" style={{ background: "hsl(var(--primary) / 0.15)", border: "1px solid hsl(var(--primary) / 0.3)", color: "hsl(var(--primary))" }}>
              <Tag size={11} /> New arrivals every week
            </div>
            <h1 className="hero-title">Discover<br />Premium Products</h1>
            <p className="hero-subtitle">
              {totalProducts}+ curated items across {allCategories.length} categories. Fast delivery, easy returns.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <button onClick={() => document.getElementById("shop-section").scrollIntoView({ behavior: "smooth" })} className="btn-primary px-7 py-3 text-sm font-semibold">
                Shop Now <ChevronRight size={15} className="inline" />
              </button>
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Truck size={12} /> Free shipping over $50
              </span>
            </div>
          </div>
        </section>
      )}

      {/* ── Promo banners (only on landing) ── */}
      {!keyword && !category && (
        <div className="container mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROMO_BANNERS.map((b, i) => (
              <div key={i} className={`relative rounded-2xl p-6 overflow-hidden bg-gradient-to-br ${b.color} cursor-pointer group`} style={{ border: "1px solid hsl(var(--border))" }}>
                <p className="text-xs font-semibold mb-1" style={{ color: "hsl(var(--primary))" }}>{b.tag}</p>
                <h3 className="text-lg font-bold text-foreground mb-1">{b.title}</h3>
                <p className="text-xs text-muted-foreground mb-4">{b.sub}</p>
                <button
                  className="btn-secondary btn-sm group-hover:border-primary/40 transition-colors"
                  onClick={() => handleCategory(b.cta === "Shop Audio" ? "Audio" : "Electronics")}
                >
                  {b.cta} <ChevronRight size={12} className="inline" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Main: sidebar + products ── */}
      <div className="container py-10" id="shop-section">
        {!keyword ? (
          <div className="flex gap-8 items-start">

            {/* Sidebar */}
            <aside className="hidden md:flex flex-col w-56 shrink-0 sticky top-20">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-1">
                Browse
              </p>
              <div className="rounded-xl overflow-hidden" style={{ border: "1px solid hsl(var(--border))" }}>
                {/* All */}
                <button onClick={() => handleCategory("")} className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-all ${category === "" ? "bg-primary/10 text-primary font-semibold border-l-2 border-primary" : "text-muted-foreground hover:text-foreground hover:bg-accent"}`}>
                  <span className="flex items-center gap-2.5"><Layers size={14} /> All Products</span>
                  <span className={`text-xs rounded-full px-2 py-0.5 font-medium tabular-nums ${category === "" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>{totalProducts}</span>
                </button>

                <div style={{ height: 1, background: "hsl(var(--border))" }} />

                {allCategories.map((cat, i) => (
                  <button key={cat} onClick={() => handleCategory(cat)}
                    className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-all ${i < allCategories.length - 1 ? "border-b" : ""} ${category === cat ? "bg-primary/10 text-primary font-semibold border-l-2 border-primary" : "text-muted-foreground hover:text-foreground hover:bg-accent"}`}
                    style={{ borderColor: "hsl(var(--border))" }}
                  >
                    <span className="flex items-center gap-2.5">{getCategoryIcon(cat)} {cat}</span>
                    <span className={`text-xs rounded-full px-2 py-0.5 font-medium tabular-nums ${category === cat ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>{categoryStats[cat] || 0}</span>
                  </button>
                ))}
              </div>

              {/* Mini trust badges in sidebar */}
              <div className="mt-6 rounded-xl p-4 space-y-3" style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
                {[
                  { icon: <Truck size={12} />, text: "Free shipping $50+" },
                  { icon: <RotateCcw size={12} />, text: "30-day returns" },
                  { icon: <ShieldCheck size={12} />, text: "Secure checkout" },
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span style={{ color: "hsl(var(--primary))" }}>{b.icon}</span>
                    {b.text}
                  </div>
                ))}
              </div>
            </aside>

            {/* Right column */}
            <div className="flex-1 min-w-0">
              {/* Mobile chips */}
              <div className="flex gap-2 overflow-x-auto pb-2 mb-5 md:hidden" style={{ scrollbarWidth: "none" }}>
                <button className={`filter-btn shrink-0 ${category === "" ? "active" : ""}`} onClick={() => handleCategory("")}>All</button>
                {allCategories.map((cat) => (
                  <button key={cat} className={`filter-btn shrink-0 ${category === cat ? "active" : ""}`} onClick={() => handleCategory(cat)}>{cat}</button>
                ))}
              </div>

              {/* Heading + sort */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold tracking-tight">{category || "All Products"}</h2>
                  {!loading && <p className="text-xs text-muted-foreground mt-0.5">{products.length} {products.length === 1 ? "product" : "products"} found</p>}
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Sort by</span>
                  <select className="input text-xs py-1.5 w-36 cursor-pointer">
                    <option>Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Top Rated</option>
                  </select>
                </div>
              </div>

              {/* Grid */}
              {loading ? (
                <div className="flex items-center justify-center py-24">
                  <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                </div>
              ) : products.length > 0 ? (
                <div className="products">
                  {products.map((product) => (<ProductCard key={product._id} product={product} />))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
                  <Layers size={40} className="mb-4 opacity-20" />
                  <p className="text-lg font-medium mb-1">No products found</p>
                  <p className="text-sm">Try a different category</p>
                </div>
              )}
            </div>
          </div>

        ) : (
          /* Search results */
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Results for &ldquo;{keyword}&rdquo;</h2>
                {!loading && <p className="text-xs text-muted-foreground mt-0.5">{products.length} products found</p>}
              </div>
              <button onClick={() => window.history.pushState({}, "", "/") || window.location.reload()} className="btn-ghost btn-sm text-xs">Clear search</button>
            </div>
            {loading ? (
              <div className="flex items-center justify-center py-24">
                <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              </div>
            ) : products.length > 0 ? (
              <div className="products">
                {products.map((p) => (<ProductCard key={p._id} product={p} />))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
                <p className="text-lg font-medium mb-1">No results for &ldquo;{keyword}&rdquo;</p>
                <p className="text-sm">Try a different search term</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
