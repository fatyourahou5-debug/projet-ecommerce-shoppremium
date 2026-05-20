import { Link } from "react-router-dom";
import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";

const TRUST_BADGES = [
  { icon: <Truck size={18} />,        title: "Free Shipping",     sub: "On orders over $50" },
  { icon: <RotateCcw size={18} />,    title: "Free Returns",      sub: "30-day return policy" },
  { icon: <ShieldCheck size={18} />,  title: "Secure Checkout",   sub: "SSL encrypted payments" },
  { icon: <Headphones size={18} />,   title: "24/7 Support",      sub: "Always here to help" },
];

function Footer() {
  return (
    <footer className="footer mt-0">
      {/* Trust badges bar */}
      <div className="border-b" style={{ borderColor: "hsl(var(--border))" }}>
        <div className="container py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUST_BADGES.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "hsl(var(--primary) / 0.1)" }}>
                  <span style={{ color: "hsl(var(--primary))" }}>{b.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{b.title}</p>
                  <p className="text-xs text-muted-foreground">{b.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container py-12">
        <div className="footer-grid mb-10">
          {/* Brand */}
          <div>
            <h2 className="text-base font-bold mb-3 tracking-tight">ShopPremium</h2>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs mb-5">
              Curated products across every category, delivered fast and securely to your door worldwide.
            </p>
          </div>

          {/* Shop */}
          <div>
            <p className="footer-title">Shop</p>
            <Link to="/" className="footer-link">All Products</Link>
            <Link to="/" className="footer-link">New Arrivals</Link>
            <Link to="/" className="footer-link">Best Sellers</Link>
            <Link to="/" className="footer-link">Electronics</Link>
            <Link to="/" className="footer-link">Audio</Link>
          </div>

          {/* Account */}
          <div>
            <p className="footer-title">Account</p>
            <Link to="/profile" className="footer-link">My Profile</Link>
            <Link to="/profile" className="footer-link">My Orders</Link>
            <Link to="/cart" className="footer-link">My Cart</Link>
            <Link to="/login" className="footer-link">Sign In</Link>
            <Link to="/register" className="footer-link">Register</Link>
          </div>

          {/* Newsletter */}
          <div>
            <p className="footer-title">Newsletter</p>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              Get exclusive deals, new arrivals and curated picks straight to your inbox.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed! 🎉"); }} className="space-y-2">
              <input type="email" className="input text-xs py-2 w-full" placeholder="you@example.com" required />
              <button type="submit" className="btn-primary btn-sm w-full">Subscribe for free</button>
            </form>
            <p className="text-xs text-muted-foreground mt-2">No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6" style={{ borderTop: "1px solid hsl(var(--border))" }}>
          <p className="text-xs text-muted-foreground">© 2026 ShopPremium. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
