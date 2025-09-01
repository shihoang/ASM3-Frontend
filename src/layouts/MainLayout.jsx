import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./MainLayout.css";
import ProductPopup from "../components/ProductPopup";

export default function MainLayout() {
  return (
    <div className="site d-flex flex-column min-vh-100">
      <Navbar />
      <main className="site-content flex-grow-1">
        <div className="container py-4">
          <Outlet />
        </div>
      </main>
      <Footer />
      {/* Popup đặt ở root để overlay che toàn trang */}
      <ProductPopup />
    </div>
  );
}
