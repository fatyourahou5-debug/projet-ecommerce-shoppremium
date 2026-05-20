import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, ShoppingBag, MapPin, Settings, ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";

function ProfilePage() {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [activeTab, setActiveTab] = useState("orders");
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [addresses, setAddresses] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newAddr, setNewAddr] = useState({ title: "", street: "", city: "", country: "" });

  useEffect(() => {
    const data = localStorage.getItem("userInfo");
    if (data && data !== "undefined") {
      const parsed = JSON.parse(data);
      setUserInfo(parsed);
      setName(parsed.name || "");
      setEmail(parsed.email || "");
    } else {
      navigate("/login");
    }
    const saved = localStorage.getItem("addresses");
    if (saved) {
      setAddresses(JSON.parse(saved));
    } else {
      const def = [{ id: 1, title: "Home (Default)", street: "123 Premium Street", city: "New York, NY 10001", country: "United States" }];
      setAddresses(def);
      localStorage.setItem("addresses", JSON.stringify(def));
    }
  }, [navigate]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const updated = { ...userInfo, name, email };
    setUserInfo(updated);
    localStorage.setItem("userInfo", JSON.stringify(updated));
    alert("Profile updated!");
    window.location.reload();
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    const added = [...addresses, { ...newAddr, id: Date.now() }];
    setAddresses(added);
    localStorage.setItem("addresses", JSON.stringify(added));
    setNewAddr({ title: "", street: "", city: "", country: "" });
    setIsAdding(false);
  };

  const handleDeleteAddress = (id) => {
    const filtered = addresses.filter((a) => a.id !== id);
    setAddresses(filtered);
    localStorage.setItem("addresses", JSON.stringify(filtered));
  };

  if (!userInfo) return null;

  const orders = [
    {
      id: "ORD-84392", status: "Delivered", date: "May 12, 2026", total: 349.99,
      items: [{ name: "Premium Noise-Canceling Headphones", qty: 1, price: 349.99 }],
      address: "123 Premium Street, Suite 400, New York, NY 10001", payment: "Visa ••••4242",
    },
    {
      id: "ORD-12048", status: "Processing", date: "May 16, 2026", total: 1250.00,
      items: [{ name: "Professional Mirrorless Camera", qty: 1, price: 1250.00 }],
      address: "123 Premium Street, Suite 400, New York, NY 10001", payment: "Mastercard ••••8899",
    },
  ];

  const sidebarItems = [
    { id: "orders", label: "Orders", icon: <ShoppingBag size={15} /> },
    { id: "settings", label: "Account", icon: <Settings size={15} /> },
    { id: "addresses", label: "Addresses", icon: <MapPin size={15} /> },
  ];

  return (
    <div className="container py-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="profile-avatar">{userInfo.name.charAt(0).toUpperCase()}</div>
        <div>
          <h1 className="text-xl font-bold">{userInfo.name}</h1>
          <p className="text-sm text-muted-foreground">{userInfo.email}</p>
        </div>
      </div>

      <div className="profile-layout">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-btn ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div className="profile-panel fade-in">
          {/* Orders */}
          {activeTab === "orders" && (
            <div>
              <h2 className="font-semibold text-lg mb-5">Order History</h2>
              {orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div>
                      <p className="text-sm font-semibold">#{order.id}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{order.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={order.status === "Delivered" ? "status-delivered" : "status-processing"}>
                        {order.status}
                      </span>
                      <span className="text-sm font-bold">${order.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    className="btn-ghost btn-sm mt-2 text-xs flex items-center gap-1"
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  >
                    {expandedOrder === order.id ? <><ChevronUp size={12} /> Hide</> : <><ChevronDown size={12} /> View Details</>}
                  </button>

                  {expandedOrder === order.id && (
                    <div className="mt-4 pt-4 border-t fade-in" style={{ borderColor: "hsl(var(--border))" }}>
                      <div className="mb-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between text-sm py-1.5">
                            <span className="text-muted-foreground">{item.qty}× {item.name}</span>
                            <span className="font-medium">${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <p className="text-muted-foreground mb-1">Shipping Address</p>
                          <p className="font-medium leading-relaxed">{order.address}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Payment</p>
                          <p className="font-medium">{order.payment}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Settings */}
          {activeTab === "settings" && (
            <div>
              <h2 className="font-semibold text-lg mb-5">Account Settings</h2>
              <form onSubmit={handleUpdateProfile} className="max-w-sm">
                <div className="form-group">
                  <label className="label">Full Name</label>
                  <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="label">Email Address</label>
                  <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="label">New Password</label>
                  <input className="input" type="password" placeholder="Leave blank to keep current" />
                </div>
                <button type="submit" className="btn-primary mt-2">Save Changes</button>
              </form>
            </div>
          )}

          {/* Addresses */}
          {activeTab === "addresses" && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-semibold text-lg">Saved Addresses</h2>
                {!isAdding && (
                  <button className="btn-secondary btn-sm flex items-center gap-1" onClick={() => setIsAdding(true)}>
                    <Plus size={13} /> Add New
                  </button>
                )}
              </div>

              {isAdding && (
                <form onSubmit={handleAddAddress} className="address-card mb-4 fade-in">
                  <h3 className="font-semibold mb-3 text-sm">New Address</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="form-group col-span-2 mb-3">
                      <input className="input" placeholder="Title (e.g. Work)" value={newAddr.title} onChange={(e) => setNewAddr({ ...newAddr, title: e.target.value })} required />
                    </div>
                    <div className="form-group col-span-2 mb-3">
                      <input className="input" placeholder="Street Address" value={newAddr.street} onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })} required />
                    </div>
                    <div className="form-group mb-3">
                      <input className="input" placeholder="City & ZIP" value={newAddr.city} onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })} required />
                    </div>
                    <div className="form-group mb-3">
                      <input className="input" placeholder="Country" value={newAddr.country} onChange={(e) => setNewAddr({ ...newAddr, country: e.target.value })} required />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="btn-primary btn-sm">Save</button>
                    <button type="button" className="btn-secondary btn-sm" onClick={() => setIsAdding(false)}>Cancel</button>
                  </div>
                </form>
              )}

              {addresses.map((addr) => (
                <div key={addr.id} className="address-card flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold mb-1">{addr.title}</p>
                    <p className="text-xs text-muted-foreground">{addr.street}</p>
                    <p className="text-xs text-muted-foreground">{addr.city}</p>
                    <p className="text-xs text-muted-foreground">{addr.country}</p>
                  </div>
                  <button className="btn-danger btn-sm" onClick={() => handleDeleteAddress(addr.id)}>
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
              {addresses.length === 0 && !isAdding && (
                <p className="text-sm text-muted-foreground">No addresses saved yet.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
