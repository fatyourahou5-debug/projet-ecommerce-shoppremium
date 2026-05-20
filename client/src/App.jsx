import { Routes, Route, Navigate } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";

function App() {
  let userInfo = null;
  try {
    const d = localStorage.getItem("userInfo");
    if (d && d !== "undefined") userInfo = JSON.parse(d);
  } catch (e) {}

  const isAdmin = userInfo?.isAdmin === true;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"             element={<HomePage />} />
          <Route path="/product/:id"  element={<ProductPage />} />
          <Route path="/cart"         element={<CartPage />} />
          <Route path="/login"        element={<LoginPage />} />
          <Route path="/register"     element={<RegisterPage />} />
          <Route path="/profile"      element={<ProfilePage />} />
          <Route path="/admin"        element={<AdminPage />} />
          <Route path="*"             element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;