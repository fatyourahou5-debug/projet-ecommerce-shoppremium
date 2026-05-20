import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { Search, ShoppingBag, User, LogOut, LayoutDashboard } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  let userInfo = null;
  try {
    const item = localStorage.getItem("userInfo");
    if (item && item !== "undefined") userInfo = JSON.parse(item);
  } catch (e) {}

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/?keyword=${encodeURIComponent(q)}` : "/");
  };

  const isAuthPage = ["/login", "/register"].includes(location.pathname);

  return (
    <nav className="navbar">
      {/* Brand */}
      <Link to="/" className="navbar-brand">ShopPremium</Link>

      {/* Search */}
      {!isAuthPage && (
        <form className="search-bar mx-6 flex-1 max-w-xs" onSubmit={handleSearch}>
          <Search size={14} className="shrink-0" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      )}

      {/* Nav links */}
      <ul className="navbar-nav">
        {userInfo ? (
          <>
            <li>
              <Link to="/profile" className="nav-link flex items-center gap-1.5">
                <User size={14} />
                <span className="hidden sm:inline">{userInfo.name.split(" ")[0]}</span>
              </Link>
            </li>
            {userInfo.isAdmin && (
              <li>
                <Link to="/admin" className="nav-link flex items-center gap-1.5 text-amber-400 hover:text-amber-300">
                  <LayoutDashboard size={14} />
                  <span className="hidden sm:inline">Admin</span>
                </Link>
              </li>
            )}
            <li>
              <Link to="/cart" className="nav-link relative flex items-center gap-1.5">
                <ShoppingBag size={14} />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
            </li>
            <li>
              <button
                onClick={logoutHandler}
                className="nav-link flex items-center gap-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <LogOut size={14} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login" className="nav-link">Login</Link></li>
            <li>
              <Link to="/register" className="btn-primary btn-sm ml-1">Sign up</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;