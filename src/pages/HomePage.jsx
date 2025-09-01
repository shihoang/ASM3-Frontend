import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { SHOW_POPUP } from "../store";
import "./HomePage.css";

const DATA_URL =
  "https://firebasestorage.googleapis.com/v0/b/funix-subtitle.appspot.com/o/Boutique_products.json?alt=media&token=dc67a5ea-e3e0-479e-9eaf-5e01bcd09c74";

// format 10999000 -> "10.999.000"
const formatPrice = (n) =>
  String(Number(n) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export default function HomePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const categories = [
    { title: "iPhone", img: "/assets/product_1.png", cols: "col-12 col-md-6" },
    { title: "Mac", img: "/assets/product_2.png", cols: "col-12 col-md-6" },
    { title: "iPad", img: "/assets/product_3.png", cols: "col-12 col-md-4" },
    { title: "WATCH", img: "/assets/product_4.png", cols: "col-12 col-md-4" },
    { title: "AirPods", img: "/assets/product_5.png", cols: "col-12 col-md-4" },
  ];

  const goShop = () => navigate("/shop");

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const res = await fetch(DATA_URL, { signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setProducts(Array.isArray(data) ? data.slice(0, 8) : []);
      } catch (e) {
        if (e.name !== "AbortError") setErr("Không tải được dữ liệu sản phẩm.");
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  const openPopup = (p) => dispatch(SHOW_POPUP(p));

  const onSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you! We’ll keep you posted.");
  };

  return (
    <>
      {/* ===== a) Banner ===== */}
      <section className="home-hero">
        <div className="banner p-4 p-md-5">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-6">
              <p className="eyebrow mb-2">NEW INSPIRATION 2020</p>
              <h2 className="banner-title mb-4">
                20% OFF ON NEW
                <br />
                SEASON
              </h2>

              <button
                type="button"
                className="btn btn-dark px-4 py-2 rounded-0"
                onClick={goShop}
                aria-label="Browse collections"
              >
                Browse collections
              </button>
            </div>

            <div className="col-12 col-lg-6 text-center text-lg-end">
              <img
                className="img-fluid banner-img"
                src="/assets/banner1.jpg"
                alt="Minimal clock product"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== b) Categories ===== */}
      <section className="home-categories pt-4 pt-md-5">
        <div className="text-center mb-3">
          <p className="eyebrow small mb-1">CAREFULLY CREATED COLLECTIONS</p>
          <h3 className="section-title">BROWSE OUR CATEGORIES</h3>
        </div>

        <div className="row g-3 g-md-4">
          {categories.map((c, i) => (
            <div className={c.cols} key={i}>
              <div
                className="cat-card h-100"
                role="button"
                tabIndex={0}
                onClick={goShop}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") && goShop()
                }
                aria-label={`Browse ${c.title}`}
                title={`Browse ${c.title}`}
              >
                <div className="cat-media">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="cat-img img-fluid"
                  />
                </div>
                <div className="cat-title text-center">
                  <span className="apple-badge" aria-hidden="true">
                    
                  </span>{" "}
                  {c.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== c) Top Trending Products ===== */}
      <section className="home-trending pt-5">
        <p className="eyebrow mb-1">MADE THE HARD WAY</p>
        <h3 className="section-title mb-4">TOP TRENDING PRODUCTS</h3>

        {loading ? (
          <div className="text-center py-5">
            <div
              className="spinner-border"
              role="status"
              aria-label="Loading"
            />
          </div>
        ) : err ? (
          <div className="alert alert-warning">{err}</div>
        ) : (
          <div className="row g-4">
            {products.map((p) => (
              <div className="col-6 col-md-3" key={p._id}>
                <div className="product-card h-100">
                  {/* IMAGE AREA — hover animation + click to open popup */}
                  <div
                    className="product-media"
                    role="button"
                    tabIndex={0}
                    onClick={() => openPopup(p)}
                    onKeyDown={(e) =>
                      (e.key === "Enter" || e.key === " ") && openPopup(p)
                    }
                    aria-label={`Quick view ${p.name}`}
                    title="Quick view"
                  >
                    <img
                      src={p.img1}
                      alt={p.name}
                      className="img-fluid product-img"
                      loading="lazy"
                    />
                    <div className="product-overlay">
                      <span>Quick View</span>
                    </div>
                  </div>

                  <div className="product-body text-center">
                    <div className="product-title">{p.name}</div>
                    <div className="product-price">
                      {formatPrice(p.price)} VND
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ===== d1) Benefits strip ===== */}
      <section className="benefits mt-5">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-md-4">
            <div className="benefit text-center">
              <div className="benefit-title">FREE SHIPPING</div>
              <div className="benefit-sub">Free shipping worlwide</div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="benefit text-center">
              <div className="benefit-title">24 X 7 SERVICE</div>
              <div className="benefit-sub">Free shipping worlwide</div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="benefit text-center">
              <div className="benefit-title">FESTIVAL OFFER</div>
              <div className="benefit-sub">Free shipping worlwide</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== d2) Newsletter ===== */}
      <section className="newsletter mt-4">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-6">
            <h4 className="newsletter-title mb-1">LET'S BE FRIENDS!</h4>
            <p className="newsletter-sub m-0">
              Nisi nisi tempor consequat laboris nisi.
            </p>
          </div>
          <div className="col-12 col-lg-6">
            <form className="newsletter-form" onSubmit={onSubscribe}>
              <div className="input-group">
                <input
                  type="email"
                  className="form-control rounded-0"
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  required
                />
                <button type="submit" className="btn btn-dark rounded-0 px-4">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
