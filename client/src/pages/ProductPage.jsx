import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import { Star, ShoppingCart, ArrowLeft, Check, Package, RotateCcw, Headphones, Lock } from "lucide-react";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    const fetch_ = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
      } catch (e) { console.error(e); }
    };
    fetch_();
  }, [id]);

  if (!product)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate("/cart");
  };

  const imageUrl = product.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=1e293b&color=f8fafc&size=800`;
  const ratingValue = (product._id.charCodeAt(0) % 2) + 4;
  const reviewCount = (product._id.charCodeAt(1) % 150) + 20;
  const isLoggedIn = localStorage.getItem("userInfo") && localStorage.getItem("userInfo") !== "undefined";

  const features = [
    { icon: <Package size={14} />, text: "Free shipping over $50" },
    { icon: <RotateCcw size={14} />, text: "30-day return policy" },
    { icon: <Headphones size={14} />, text: "24/7 customer support" },
    { icon: <Lock size={14} />, text: "Secure checkout" },
  ];

  const tabs = [
    { id: "description", label: "Description" },
    { id: "specs", label: "Specifications" },
    { id: "reviews", label: `Reviews (${reviewCount})` },
  ];

  const specs = [
    { label: "Category", value: product.category },
    { label: "Brand", value: "Premium Collection" },
    { label: "Weight", value: "~1.5 lbs" },
    { label: "Dimensions", value: "12 × 8 × 4 in" },
    { label: "Warranty", value: "2 Years Limited" },
    { label: "Material", value: "Premium grade" },
  ];

  const reviews = [
    { author: "Sarah M.", rating: ratingValue, text: "Absolutely love this! Quality is way beyond expectations. Highly recommended.", date: "May 10, 2026" },
    { author: "John D.", rating: Math.max(3, ratingValue - 1), text: "Great product, shipping was incredibly fast. Works perfectly.", date: "May 4, 2026" },
    { author: "Alice K.", rating: ratingValue, text: "Exactly as described. Would buy again without hesitation.", date: "April 28, 2026" },
  ];

  return (
    <div className="container py-8">
      <Link to="/" className="back-link mb-6 inline-flex">
        <ArrowLeft size={14} className="mr-1" /> Back to Products
      </Link>

      {/* Main product layout */}
      <div className="product-details-grid">
        {/* Image */}
        <div className="product-image-large">
          <img src={imageUrl} alt={product.name} />
        </div>

        {/* Info */}
        <div>
          <span className="badge mb-3">{product.category}</span>
          <h1 className="text-2xl font-bold text-foreground mb-3 leading-tight">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {Array.from({ length: ratingValue }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" className="text-amber-400" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
          </div>

          <p className="price-large">${product.price.toFixed(2)}</p>
          <p className="description-large mb-6">{product.description}</p>

          {/* Feature pills */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="text-primary">{f.icon}</span>
                {f.text}
              </div>
            ))}
          </div>

          {/* Stock */}
          <div className="stock-info">
            {product.stock > 0 ? (
              <span className="stock in-stock">
                <Check size={12} /> In Stock ({product.stock} units)
              </span>
            ) : (
              <span className="stock out-of-stock">Out of Stock</span>
            )}
          </div>

          {/* CTA */}
          {product.stock > 0 && (
            isLoggedIn ? (
              <div className="actions">
                <div className="qty-selector">
                  <label className="label mb-0">Qty</label>
                  <select className="input w-20" value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                    {[...Array(Math.min(product.stock, 10)).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>{x + 1}</option>
                    ))}
                  </select>
                </div>
                <button onClick={handleAddToCart} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <ShoppingCart size={16} /> Add to Cart
                </button>
              </div>
            ) : (
              <div className="mt-6">
                <Link to="/login" className="btn-primary w-full flex items-center justify-center gap-2">
                  Login to Purchase
                </Link>
              </div>
            )
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-section">
        <div className="tabs-header">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`tab-btn ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="tab-content fade-in">
          {activeTab === "description" && (
            <div>
              <h3 className="font-semibold text-lg mb-4">Product Overview</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">{product.description}</p>
              <p className="text-muted-foreground leading-relaxed">
                Experience the next level of quality with the {product.name}. Crafted to provide the ultimate experience,
                this product blends elegant design with unparalleled performance and durability.
              </p>
            </div>
          )}
          {activeTab === "specs" && (
            <div>
              <h3 className="font-semibold text-lg mb-4">Technical Specifications</h3>
              <div className="specs-grid">
                {specs.map((s, i) => (
                  <div key={i} className="spec-item">
                    <p className="spec-label">{s.label}</p>
                    <p className="spec-value">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === "reviews" && (
            <div>
              <h3 className="font-semibold text-lg mb-4">Customer Reviews</h3>
              {reviews.map((r, i) => (
                <div key={i} className="review-item">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="review-author">{r.author}</p>
                      <p className="review-meta">{r.date}</p>
                    </div>
                    <div className="flex">
                      {Array.from({ length: r.rating }).map((_, j) => (
                        <Star key={j} size={12} fill="currentColor" className="text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
