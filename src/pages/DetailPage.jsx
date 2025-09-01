import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { ADD_CART } from "../store";
import "./DetailPage.css";

const DATA_URL =
  "https://firebasestorage.googleapis.com/v0/b/funix-subtitle.appspot.com/o/Boutique_products.json?alt=media&token=dc67a5ea-e3e0-479e-9eaf-5e01bcd09c74";

const formatPrice = (n) =>
  String(Number(n) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const getPid = (p) => p?._id ?? p?.id;

export default function DetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const preloaded = location.state?.product ?? null;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [qty, setQty] = useState(1);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const res = await fetch(DATA_URL, { signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        if (e.name !== "AbortError") setErr("Không tải được dữ liệu.");
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  const productFromId = useMemo(() => {
    const pid = String(productId ?? "");
    return items.find((p) => {
      const a = p?._id != null ? String(p._id) : null;
      const b = p?.id != null ? String(p.id) : null;
      return a === pid || b === pid;
    });
  }, [items, productId]);

  const product = preloaded || productFromId;

  const [activeImg, setActiveImg] = useState("");
  useEffect(() => {
    if (product) {
      setActiveImg(product.img1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.title = product.name;
    }
  }, [product]);

  const imgs = useMemo(() => {
    if (!product) return [];
    return [product.img1, product.img2, product.img3, product.img4].filter(
      Boolean
    );
  }, [product]);

  const related = useMemo(() => {
    if (!product) return [];
    const cat = String(product.category || "").toLowerCase();
    const selfId = getPid(product);
    return items
      .filter(
        (p) =>
          getPid(p) !== selfId && String(p.category || "").toLowerCase() === cat
      )
      .slice(0, 4);
  }, [items, product]);

  const inc = () => setQty((n) => Math.min(99, n + 1));
  const dec = () => setQty((n) => Math.max(1, n - 1));

  if (loading && !product) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status" aria-label="Loading" />
      </div>
    );
  }
  if (err && !product) return <div className="alert alert-warning">{err}</div>;
  if (!product)
    return <div className="alert alert-info">Không tìm thấy sản phẩm.</div>;

  /* ====== THÊM VÀO GIỎ ====== */
  const addToCart = (e) => {
    e.preventDefault();
    dispatch(ADD_CART({ product, qty }));
    alert(`Đã thêm ${qty} × "${product.name}" vào giỏ hàng!`);
    // Nếu muốn chuyển sang trang giỏ: navigate("/cart");
  };

  return (
    <div className="container detail-page">
      <div className="row g-4">
        {/* Gallery */}
        <div className="col-12 col-lg-6">
          <div className="row g-3">
            <div className="col-2 d-none d-md-block">
              <ul className="list-unstyled d-flex d-md-flex flex-md-column gap-2 m-0">
                {imgs.map((src, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      className={`thumb ${activeImg === src ? "active" : ""}`}
                      onClick={() => setActiveImg(src)}
                      aria-label={`Preview image ${i + 1}`}
                    >
                      <img src={src} alt={`thumb-${i + 1}`} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-12 col-md-10">
              <div className="mainimg">
                <img
                  src={activeImg || product.img1}
                  alt={product.name}
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="col-12 col-lg-6">
          <h3 className="dp-title">{product.name}</h3>
          <div className="dp-price">{formatPrice(product.price)} VND</div>
          <p className="text-secondary small">{product.short_desc}</p>

          <div className="dp-meta mb-3">
            <span className="text-muted">CATEGORY:</span>{" "}
            <span className="fst-italic">{product.category}</span>
          </div>

          <form className="dp-buy" onSubmit={addToCart}>
            <label className="form-label text-muted small">QUANTITY</label>
            <div className="input-group w-auto align-items-center mb-3">
              <button
                type="button"
                className="btn btn-outline-secondary rounded-0"
                onClick={dec}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <input
                type="text"
                className="form-control text-center rounded-0"
                value={qty}
                onChange={() => {}}
                style={{ width: 70 }}
                aria-label="Quantity"
                readOnly
              />
              <button
                type="button"
                className="btn btn-outline-secondary rounded-0"
                onClick={inc}
                aria-label="Increase quantity"
              >
                +
              </button>
              <button
                type="submit"
                className="btn btn-dark rounded-0 ms-3 px-4"
              >
                Add to cart
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Description & Related giữ nguyên như bạn đã có */}
      {/* ... */}
      <div className="dp-tabs mt-4">
        <button
          type="button"
          className="btn btn-dark rounded-0 px-3 py-2 me-2"
          disabled
        >
          DESCRIPTION
        </button>
      </div>

      <div className="row mt-3">
        <div className="col-12 col-lg-8">
          <h6 className="eyebrow mb-2">PRODUCT DESCRIPTION</h6>
          <div className="dp-desc">
            {String(product.long_desc || "")
              .split("\n")
              .map((line, i) => (
                <p key={i} className="mb-2">
                  {line.trim()}
                </p>
              ))}
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h6 className="eyebrow mb-2">RELATED PRODUCTS</h6>
        <div className="row g-4">
          {related.map((p) => (
            <div className="col-6 col-md-3" key={String(getPid(p))}>
              <div className="rel-card h-100">
                <div
                  className="rel-media"
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    navigate(`/detail/${String(getPid(p))}`, {
                      state: { product: p },
                    })
                  }
                  onKeyDown={(e) =>
                    (e.key === "Enter" || e.key === " ") &&
                    navigate(`/detail/${String(getPid(p))}`, {
                      state: { product: p },
                    })
                  }
                  title={p.name}
                >
                  <img
                    src={p.img1}
                    alt={p.name}
                    className="img-fluid"
                    loading="lazy"
                  />
                </div>
                <div className="text-center mt-2">
                  <div className="rel-title">{p.name}</div>
                  <div className="text-muted fst-italic">
                    {formatPrice(p.price)} VND
                  </div>
                </div>
              </div>
            </div>
          ))}
          {related.length === 0 && (
            <div className="text-muted">Không có sản phẩm liên quan.</div>
          )}
        </div>
      </div>
    </div>
  );
}
