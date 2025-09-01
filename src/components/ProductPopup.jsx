import { useDispatch, useSelector } from "react-redux";
import { HIDE_POPUP } from "../store";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductPopup.css";

// 10999000 -> "10.999.000"
const formatPrice = (n) =>
  String(Number(n) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// Lấy id “an toàn”
const getPid = (p) => p?._id ?? p?.id;

export default function ProductPopup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { visible, product } = useSelector((s) => s.popup);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => e.key === "Escape" && dispatch(HIDE_POPUP());
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, dispatch]);

  if (!visible || !product) return null;

  const goDetail = () => {
    const pid = getPid(product);
    if (!pid) return;
    dispatch(HIDE_POPUP());
    navigate(`/detail/${String(pid)}`, { state: { product } });
  };

  return (
    <>
      <div
        className="pp-backdrop"
        onClick={() => dispatch(HIDE_POPUP())}
        aria-hidden="true"
      />
      <div role="dialog" aria-modal="true" className="pp-dialog">
        <button
          type="button"
          className="pp-close btn btn-light btn-sm rounded-circle"
          onClick={() => dispatch(HIDE_POPUP())}
          aria-label="Close"
          title="Close"
        >
          ×
        </button>

        <div className="row g-0">
          <div className="col-12 col-md-5 pp-media">
            <img
              src={product.img1}
              alt={product.name}
              className="img-fluid"
              loading="lazy"
            />
          </div>
          <div className="col-12 col-md-7 p-4 p-md-5">
            <h5 className="mb-2">{product.name}</h5>
            <div className="text-muted fst-italic mb-2">
              Category: {product.category}
            </div>
            <div className="h5 mb-3">{formatPrice(product.price)} VND</div>

            <p className="text-secondary small mb-4">{product.short_desc}</p>

            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-dark rounded-0 px-4"
                onClick={goDetail}
              >
                View detail
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary rounded-0"
                onClick={() => dispatch(HIDE_POPUP())}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
