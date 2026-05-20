import { Link, Navigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus } from "lucide-react";

function CartPage() {
  const { cartItems, removeFromCart, addToCart, clearCart } = useCart();

  const isLoggedIn = localStorage.getItem("userInfo") && localStorage.getItem("userInfo") !== "undefined";
  if (!isLoggedIn) return <Navigate to="/login" replace />;

  const total = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);
  const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  if (cartItems.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
          </svg>
        </div>
        <h2 className="text-lg font-semibold mb-2">Your cart is empty</h2>
        <p className="text-sm text-muted-foreground mb-6">Add some products to get started.</p>
        <Link to="/" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Shopping Cart <span className="text-muted-foreground text-lg font-normal">({itemCount} items)</span></h1>
        <button onClick={clearCart} className="btn-ghost text-sm text-muted-foreground flex items-center gap-1">
          <Trash2 size={14} /> Clear cart
        </button>
      </div>

      <div className="cart-layout">
        {/* Items */}
        <div>
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <img
                src={item.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}`}
                alt={item.name}
              />
              <div className="cart-info">
                <Link to={`/product/${item._id}`}>
                  <p className="cart-name hover:text-primary transition-colors">{item.name}</p>
                </Link>
                <p className="cart-price">${item.price.toFixed(2)} each</p>
                <div className="cart-actions">
                  <button
                    className="btn-ghost btn-sm p-1"
                    onClick={() => item.qty > 1 ? addToCart(item, -1) : removeFromCart(item._id)}
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-sm font-semibold w-6 text-center">{item.qty}</span>
                  <button
                    className="btn-ghost btn-sm p-1"
                    onClick={() => addToCart(item, 1)}
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    className="btn-danger btn-sm ml-2"
                    onClick={() => removeFromCart(item._id)}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-foreground">${(item.qty * item.price).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h3 className="font-semibold text-base mb-4">Order Summary</h3>
          <div className="summary-row">
            <span className="text-muted-foreground">Subtotal ({itemCount} items)</span>
            <span>${total}</span>
          </div>
          <div className="summary-row">
            <span className="text-muted-foreground">Shipping</span>
            <span className="text-green-400 text-sm">{Number(total) >= 50 ? "Free" : "$9.99"}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span className="text-primary">${(Number(total) >= 50 ? Number(total) : Number(total) + 9.99).toFixed(2)}</span>
          </div>
          <button
            className="btn-primary w-full mt-4"
            onClick={() => alert("Checkout coming soon! (Stripe integration)")}
          >
            Proceed to Checkout
          </button>
          <Link to="/" className="btn-ghost w-full text-center block mt-2 text-sm">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
