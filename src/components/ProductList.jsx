import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const DATA_URL =
  "https://firebasestorage.googleapis.com/v0/b/funix-subtitle.appspot.com/o/Boutique_products.json?alt=media&token=dc67a5ea-e3e0-479e-9eaf-5e01bcd09c74";

// 10999000 -> "10.999.000"
const formatPrice = (n) =>
  String(Number(n) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// Lấy id “an toàn” cho mọi sản phẩm (_id hoặc id)
const getPid = (p) => p?._id ?? p?.id;

export default function ProductList() {
  const navigate = useNavigate();

  const [category, setCategory] = useState("all");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const groups = [
    { header: "APPLE", items: [{ key: "all", label: "All" }] },
    {
      header: "IPHONE & MAC",
      items: [
        { key: "iphone", label: "iPhone" },
        { key: "ipad", label: "iPad" },
        { key: "macbook", label: "Macbook" },
      ],
    },
    {
      header: "WIRELESS",
      items: [
        { key: "airpod", label: "Airpod" },
        { key: "watch", label: "Watch" },
      ],
    },
    {
      header: "OTHER",
      items: [
        { key: "mouse", label: "Mouse" },
        { key: "keyboard", label: "Keyboard" },
        { key: "other", label: "Other" },
      ],
    },
  ];

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const res = await fetch(DATA_URL, { signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        if (e.name !== "AbortError")
          setErr("Không tải được danh sách sản phẩm.");
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  const filtered = useMemo(() => {
    if (category === "all") return items;
    return items.filter(
      (p) => String(p.category || "").toLowerCase() === category
    );
  }, [items, category]);

  // Điều hướng: vừa có id trên URL, vừa truyền product trong state
  const openDetail = (p) => {
    const id = getPid(p);
    if (!id) return;
    navigate(`/detail/${String(id)}`, { state: { product: p } });
  };

  return (
    <div className="container">
      <div className="row g-4">
        {/* Sidebar */}
        <aside className="col-12 col-lg-3">
          <div className="shop-side">
            {groups.map((g) => (
              <div key={g.header} className="mb-3">
                <div
                  className={
                    g.header === "APPLE"
                      ? "side-header side-header-dark"
                      : "side-header"
                  }
                >
                  {g.header}
                </div>
                <ul className="list-unstyled m-0">
                  {g.items.map((it) => {
                    const active = category === it.key;
                    return (
                      <li key={it.key}>
                        <button
                          type="button"
                          className={`side-link ${active ? "active" : ""}`}
                          onClick={() => setCategory(it.key)}
                        >
                          {it.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Grid */}
        <div className="col-12 col-lg-9">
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
              {filtered.map((p) => (
                <div className="col-6 col-md-4" key={String(getPid(p))}>
                  <div className="sp-card h-100">
                    <div
                      className="sp-media"
                      role="button"
                      tabIndex={0}
                      onClick={() => openDetail(p)}
                      onKeyDown={(e) =>
                        (e.key === "Enter" || e.key === " ") && openDetail(p)
                      }
                      title={p.name}
                      aria-label={`View ${p.name}`}
                    >
                      <img
                        src={p.img1}
                        alt={p.name}
                        className="img-fluid sp-img"
                        loading="lazy"
                      />
                      <div className="sp-price-badge">
                        {formatPrice(p.price)} VND
                      </div>
                    </div>

                    <div className="sp-body text-center">
                      <div className="sp-title">{p.name}</div>
                      <div className="sp-price text-muted fst-italic">
                        {formatPrice(p.price)} VND
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && !loading && (
                <div className="text-muted">Không có sản phẩm phù hợp.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
