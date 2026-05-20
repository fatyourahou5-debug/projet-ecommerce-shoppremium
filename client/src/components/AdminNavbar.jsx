import { Link, useNavigate } from "react-router-dom";
import { BarChart3, Package, LogOut, ShieldCheck } from "lucide-react";

function AdminNavbar({ userInfo }) {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      {/* Brand */}
      <Link to="/admin" className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: "hsl(var(--primary))" }}>
          <ShieldCheck size={15} className="text-white" />
        </div>
        <span className="navbar-brand">Admin Panel</span>
      </Link>

      {/* Admin nav links */}
      <ul className="navbar-nav">
        <li>
          <Link to="/admin" className="nav-link flex items-center gap-1.5">
            <BarChart3 size={14} /> Dashboard
          </Link>
        </li>
        <li>
          <Link to="/admin" className="nav-link flex items-center gap-1.5">
            <Package size={14} /> Products
          </Link>
        </li>

        {/* Divider */}
        <li className="mx-1" style={{ width: 1, height: 20, background: "hsl(var(--border))" }} />

        {/* Admin user */}
        <li className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "hsl(var(--primary))" }}>
            {userInfo?.name?.charAt(0).toUpperCase()}
          </div>
          <span className="hidden sm:inline">{userInfo?.name}</span>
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
      </ul>
    </nav>
  );
}

export default AdminNavbar;
