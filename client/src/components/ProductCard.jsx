import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Star, Heart, Eye, Zap } from "lucide-react";
import { useState } from "react";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [wished, setWished] = useState(false);
  const [addedFlash, setAddedFlash] = useState(false);

  const isLoggedIn =
    localStorage.getItem("userInfo") &&
    localStorage.getItem("userInfo") !== "undefined";

  const imageUrl =
    product.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=1e293b&color=f8fafc&size=400`;

  const ratingValue = (product._id.charCodeAt(0) % 2) + 4;
  const reviewCount = (product._id.charCodeAt(1) % 150) + 20;

  // Deterministic "discount" for visual richness
  const hasDiscount = product._id.charCodeAt(2) % 3 === 0;
  const discountPct = hasDiscount ? (10 + (product._id.charCodeAt(3) % 20)) : 0;
  const originalPrice = hasDiscount ? (product.price / (1 - discountPct / 100)) : null;

  // Low stock urgency
  const isLowStock = product.stock > 0 && product.stock <= 5;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (product.stock > 0 && isLoggedIn) {
      addToCart(product, 1);
      setAddedFlash(true);
      setTimeout(() => setAddedFlash(false), 1500);
    }
  };

  const handleWish = (e) => {
    e.preventDefault();
    setWished((w) => !w);
  };

  return (
    <Link to={`/product/${product._id}`} className="card group" style={{ textDecoration: "none", display: "block" }}>
      {/* Image */}
      <div className="card-image-container relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
        <img src={imageUrl} alt={product.name} className="card-image w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />

        {/* Top badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="px-1.5 py-0.5 rounded text-xs font-bold" style={{ background: "#ef4444", color: "white" }}>
              -{discountPct}%
            </span>
          )}
          {isLowStock && (
            <span className="px-1.5 py-0.5 rounded text-xs font-bold flex items-center gap-1" style={{ background: "hsl(38 92% 50%)", color: "white" }}>
              <Zap size={9} fill="white" /> {product.stock} left
            </span>
          )}
          {product.stock === 0 && (
            <span className="px-1.5 py-0.5 rounded text-xs font-medium" style={{ background: "hsl(0 0% 20%)", color: "hsl(var(--muted-foreground))" }}>
              Sold out
            </span>
          )}
        </div>

        {/* Category badge top-right */}
        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md text-xs font-semibold" style={{ background: "hsl(var(--primary) / 0.85)", color: "white", backdropFilter: "blur(4px)" }}>
          {product.category}
        </span>

        {/* Action buttons — appear on hover */}
        <div className="absolute right-2 bottom-12 flex flex-col gap-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          <button
            onClick={handleWish}
            className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
            style={{ background: wished ? "#ef4444" : "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
            title="Wishlist"
          >
            <Heart size={13} fill={wished ? "white" : "none"} color={wished ? "white" : "hsl(var(--muted-foreground))"} />
          </button>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
            style={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
            title="Quick view"
          >
            <Eye size={13} color="hsl(var(--muted-foreground))" />
          </button>
        </div>

        {/* Quick add — bottom center */}
        {product.stock > 0 && isLoggedIn && (
          <button
            className="absolute bottom-0 left-0 right-0 py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 translate-y-full group-hover:translate-y-0"
            style={{
              background: addedFlash ? "hsl(142 76% 36%)" : "hsl(var(--primary))",
              color: "white",
            }}
            onClick={handleQuickAdd}
          >
            {addedFlash ? (
              <>✓ Added to Cart</>
            ) : (
              <><ShoppingCart size={12} /> Add to Cart</>
            )}
          </button>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-foreground mb-1 line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={10} fill={i < ratingValue ? "currentColor" : "none"} className={i < ratingValue ? "text-amber-400" : "text-muted-foreground/30"} />
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-0.5">({reviewCount})</span>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold" style={{ color: "hsl(var(--primary))" }}>
            ${product.price?.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;