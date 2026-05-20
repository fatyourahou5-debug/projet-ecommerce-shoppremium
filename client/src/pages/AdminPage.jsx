import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import API from "../services/api";
import {
  Plus, Pencil, Trash2, X, Check,
  Package, DollarSign, AlertTriangle, BarChart3,
  TrendingUp, ShoppingCart, Users, Tag
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area
} from "recharts";

// ─── Palette for charts ───────────────────────────────────────────
const COLORS = ["#6366f1", "#8b5cf6", "#a78bfa", "#c4b5fd", "#ddd6fe", "#818cf8", "#4f46e5"];

// ─── Custom Tooltip ───────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg px-3 py-2 text-xs shadow-xl" style={{ background: "hsl(222 47% 11%)", border: "1px solid hsl(var(--border))", color: "hsl(var(--foreground))" }}>
        {label && <p className="text-muted-foreground mb-1">{label}</p>}
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Stat Card ─────────────────────────────────────────────────────
function StatCard({ icon, label, value, sub, color = "text-primary" }) {
  return (
    <div className="rounded-xl p-5 flex items-start gap-4" style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${color} bg-current`} style={{ background: `hsl(var(--primary) / 0.12)` }}>
        <span className={color}>{icon}</span>
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
        <p className="text-2xl font-bold leading-none mb-1">{value}</p>
        {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────
function AdminPage() {
  const [products, setProducts] = useState([]);
  const [activeView, setActiveView] = useState("dashboard");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "", price: "", image: "", category: "", stock: "" });

  let userInfo = null;
  try {
    const d = localStorage.getItem("userInfo");
    if (d && d !== "undefined") userInfo = JSON.parse(d);
  } catch (e) {}

  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { if (userInfo?.isAdmin) fetchProducts(); }, []);

  if (!userInfo?.isAdmin) return <Navigate to="/login" replace />;

  // ─── Derived stats ──────────────────────────────────────────────
  const totalRevenue = products.reduce((acc, p) => acc + p.price * p.stock, 0);
  const totalStock   = products.reduce((acc, p) => acc + p.stock, 0);
  const lowStock     = products.filter((p) => p.stock > 0 && p.stock <= 5);
  const outOfStock   = products.filter((p) => p.stock === 0);

  // Products per category (for bar/pie chart)
  const categoryMap = {};
  products.forEach((p) => {
    categoryMap[p.category] = (categoryMap[p.category] || 0) + 1;
  });
  const categoryData = Object.entries(categoryMap).map(([name, count]) => ({ name, count }));

  // Price distribution data for area chart
  const priceRanges = [
    { range: "$0–50",    count: products.filter((p) => p.price <= 50).length },
    { range: "$51–200",  count: products.filter((p) => p.price > 50 && p.price <= 200).length },
    { range: "$201–500", count: products.filter((p) => p.price > 200 && p.price <= 500).length },
    { range: "$500+",    count: products.filter((p) => p.price > 500).length },
  ];

  // Stock health for pie
  const stockHealth = [
    { name: "In Stock",     value: products.filter((p) => p.stock > 5).length },
    { name: "Low Stock",    value: lowStock.length },
    { name: "Out of Stock", value: outOfStock.length },
  ].filter((d) => d.value > 0);
  const STOCK_COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

  // Top 5 most valuable products
  const topProducts = [...products]
    .sort((a, b) => b.price * b.stock - a.price * a.stock)
    .slice(0, 5);

  // ─── Product CRUD ───────────────────────────────────────────────
  const resetForm = () => {
    setEditingId(null);
    setFormData({ name: "", description: "", price: "", image: "", category: "", stock: "" });
    setShowForm(false);
  };
  const handleEdit = (product) => {
    setEditingId(product._id);
    setFormData({ name: product.name, description: product.description, price: product.price, image: product.image || "", category: product.category, stock: product.stock });
    setActiveView("products");
    setShowForm(true);
    window.scrollTo(0, 0);
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try { await API.delete(`/products/${id}`); fetchProducts(); } catch (e) { console.error(e); }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) await API.put(`/products/${editingId}`, formData);
      else await API.post("/products", formData);
      resetForm();
      fetchProducts();
    } catch (e) { alert("Error saving product"); }
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <BarChart3 size={15} /> },
    { id: "products", label: "Products", icon: <Package size={15} /> },
  ];

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Welcome back, {userInfo.name}</p>
        </div>
        <div className="flex items-center gap-2 p-1 rounded-lg" style={{ background: "hsl(var(--muted))", border: "1px solid hsl(var(--border))" }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveView(item.id); resetForm(); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeView === item.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ═══════════════ DASHBOARD VIEW ═══════════════ */}
      {activeView === "dashboard" && (
        <div className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={<Package size={18} />} label="Total Products"   value={products.length}               sub={`${outOfStock.length} out of stock`} />
            <StatCard icon={<DollarSign size={18} />} label="Inventory Value" value={`$${totalRevenue.toLocaleString("en", { maximumFractionDigits: 0 })}`} sub="Based on stock × price" color="text-green-400" />
            <StatCard icon={<Tag size={18} />}         label="Categories"      value={categoryData.length}            sub="Distinct categories" color="text-violet-400" />
            <StatCard icon={<AlertTriangle size={18} />} label="Low Stock Items" value={lowStock.length}             sub="≤ 5 units remaining" color="text-amber-400" />
          </div>

          {/* Charts row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Products per category bar chart */}
            <div className="rounded-xl p-6" style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
              <h3 className="font-semibold mb-1 text-sm">Products by Category</h3>
              <p className="text-xs text-muted-foreground mb-5">Distribution across all categories</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={categoryData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsl(var(--accent))" }} />
                  <Bar dataKey="count" name="Products" radius={[6, 6, 0, 0]}>
                    {categoryData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Stock health pie */}
            <div className="rounded-xl p-6" style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
              <h3 className="font-semibold mb-1 text-sm">Stock Health</h3>
              <p className="text-xs text-muted-foreground mb-5">Current inventory status</p>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={stockHealth} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                    {stockHealth.map((_, index) => (
                      <Cell key={index} fill={STOCK_COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "12px", color: "hsl(var(--muted-foreground))" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Charts row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Price range area chart */}
            <div className="rounded-xl p-6" style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
              <h3 className="font-semibold mb-1 text-sm">Price Distribution</h3>
              <p className="text-xs text-muted-foreground mb-5">How products are priced</p>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={priceRanges}>
                  <defs>
                    <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="range" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="count" name="Products" stroke="#6366f1" strokeWidth={2} fill="url(#priceGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Top 5 most valuable products */}
            <div className="rounded-xl p-6" style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
              <h3 className="font-semibold mb-1 text-sm">Top Products by Value</h3>
              <p className="text-xs text-muted-foreground mb-4">Price × Stock units</p>
              <div className="space-y-3">
                {topProducts.map((p, i) => {
                  const value = p.price * p.stock;
                  const max = topProducts[0].price * topProducts[0].stock;
                  const pct = Math.round((value / max) * 100);
                  return (
                    <div key={p._id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-foreground font-medium truncate max-w-[180px]">{p.name}</span>
                        <span className="text-muted-foreground">${value.toLocaleString("en", { maximumFractionDigits: 0 })}</span>
                      </div>
                      <div className="w-full rounded-full h-1.5" style={{ background: "hsl(var(--muted))" }}>
                        <div className="h-1.5 rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: COLORS[i % COLORS.length] }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Low stock alert table */}
          {lowStock.length > 0 && (
            <div className="rounded-xl p-6" style={{ background: "hsl(var(--card))", border: "1px solid hsl(217 33% 14%)" }}>
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={15} className="text-amber-400" />
                <h3 className="font-semibold text-sm">Low Stock Alerts</h3>
                <span className="ml-auto text-xs text-muted-foreground">{lowStock.length} items need restocking</span>
              </div>
              <div className="space-y-2">
                {lowStock.map((p) => (
                  <div key={p._id} className="flex items-center justify-between py-2 px-3 rounded-lg" style={{ background: "hsl(var(--muted))" }}>
                    <div className="flex items-center gap-3">
                      <img src={p.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(p.name)}&background=1e293b&color=fff`} alt={p.name} className="w-8 h-8 rounded object-cover" />
                      <div>
                        <p className="text-xs font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-amber-400">{p.stock} left</span>
                      <button className="btn-secondary btn-sm text-xs" onClick={() => handleEdit(p)}>Restock</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════ PRODUCTS VIEW ═══════════════ */}
      {activeView === "products" && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">{products.length} products total</p>
            <button
              className={showForm ? "btn-secondary flex items-center gap-2" : "btn-primary flex items-center gap-2"}
              onClick={() => { showForm ? resetForm() : setShowForm(true); }}
            >
              {showForm ? <><X size={15} /> Cancel</> : <><Plus size={15} /> Add Product</>}
            </button>
          </div>

          {/* Form */}
          {showForm && (
            <div className="p-6 rounded-xl mb-6 fade-in" style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}>
              <h2 className="font-semibold mb-5">{editingId ? "Edit Product" : "New Product"}</h2>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="label">Product Name</label>
                    <input className="input" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="label">Category</label>
                    <input className="input" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="label">Price ($)</label>
                    <input className="input" type="number" step="0.01" min="0" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="label">Stock</label>
                    <input className="input" type="number" min="0" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} required />
                  </div>
                  <div className="form-group col-span-2">
                    <label className="label">Image URL</label>
                    <input className="input" placeholder="https://..." value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
                  </div>
                  <div className="form-group col-span-2">
                    <label className="label">Description</label>
                    <textarea rows={3} className="input resize-none" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
                  </div>
                </div>
                <div className="flex gap-3 mt-2">
                  <button type="submit" className="btn-primary flex items-center gap-2">
                    <Check size={15} /> {editingId ? "Update" : "Create"} Product
                  </button>
                  <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          {/* Table */}
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Value</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <img src={p.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(p.name)}&background=1e293b&color=fff`} alt={p.name} className="admin-thumb" />
                        <div>
                          <p className="font-medium text-sm">{p.name}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[180px]">{p.description}</p>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge">{p.category}</span></td>
                    <td className="font-semibold">${Number(p.price).toFixed(2)}</td>
                    <td>
                      <span className={`stock ${p.stock > 5 ? "in-stock" : p.stock > 0 ? "" : "out-of-stock"}`}
                            style={p.stock > 0 && p.stock <= 5 ? { background: "hsl(38 92% 50% / 0.15)", color: "hsl(38 92% 60%)" } : {}}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="text-muted-foreground text-sm">${(p.price * p.stock).toLocaleString("en", { maximumFractionDigits: 0 })}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button className="btn-secondary btn-sm flex items-center gap-1" onClick={() => handleEdit(p)}>
                          <Pencil size={12} /> Edit
                        </button>
                        <button className="btn-danger btn-sm flex items-center gap-1" onClick={() => handleDelete(p._id)}>
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr><td colSpan={6} className="text-center py-12 text-muted-foreground">No products found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPage;
