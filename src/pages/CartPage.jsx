import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { UPDATE_CART, DELETE_CART, selectCartTotal } from "../store";
import "./CartPage.css";

const formatPrice = (n) =>
  String(Number(n) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export default function CartPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const items = useSelector((s) => s.cart.listCart);
  const subtotal = useSelector(selectCartTotal);

  const inc = (id, qty) => dispatch(UPDATE_CART({ id, qty: qty + 1 }));
  const dec = (id, qty) =>
    dispatch(UPDATE_CART({ id, qty: Math.max(1, qty - 1) }));
  const removeItem = (id) => dispatch(DELETE_CART(id));

  if (!items.length) {
    return (
      <div className="container py-5">
        <div className="cart-hero mb-4">
          <h2 className="display-6 fw-semibold fst-italic m-0">CART</h2>
        </div>
        <div className="text-center py-5">
          <p className="mb-3 text-muted">Your cart is empty.</p>
          <button
            className="btn btn-dark rounded-0 px-4"
            onClick={() => navigate("/shop")}
          >
            Continue shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="cart-hero mb-4">
        <h2 className="display-6 fw-semibold fst-italic m-0">CART</h2>
      </div>

      <div className="row g-4">
        {/* LEFT: table */}
        <div className="col-12 col-lg-8">
          <h6 className="eyebrow mb-3">SHOPPING CART</h6>

          <div className="table-responsive">
            <table className="table align-middle">
              <thead className="small text-uppercase text-muted">
                <tr>
                  <th style={{ width: 90 }}>Image</th>
                  <th>Product</th>
                  <th className="text-end">Price</th>
                  <th className="text-center" style={{ width: 140 }}>
                    Quantity
                  </th>
                  <th className="text-end">Total</th>
                  <th className="text-center" style={{ width: 80 }}>
                    Remove
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((it) => {
                  const id = it.id;
                  const p = it.product;
                  const qty = it.qty;
                  const unit = Number(p?.price) || 0;
                  const total = unit * qty;
                  return (
                    <tr key={String(id)}>
                      <td>
                        <img
                          src={p?.img1}
                          alt={p?.name}
                          className="img-fluid rounded"
                          style={{ width: 64 }}
                        />
                      </td>
                      <td>
                        <Link
                          to={`/detail/${String(id)}`}
                          state={{ product: p }}
                          className="text-decoration-none"
                        >
                          <div className="fw-medium">{p?.name}</div>
                        </Link>
                        <div className="small text-muted">{p?.category}</div>
                      </td>
                      <td className="text-end">{formatPrice(unit)} VND</td>
                      <td className="text-center">
                        <div className="d-inline-flex align-items-center gap-2">
                          <button
                            className="btn btn-sm btn-outline-secondary rounded-0"
                            onClick={() => dec(id, qty)}
                            aria-label="Decrease"
                          >
                            −
                          </button>
                          <div style={{ minWidth: 20 }}>{qty}</div>
                          <button
                            className="btn btn-sm btn-outline-secondary rounded-0"
                            onClick={() => inc(id, qty)}
                            aria-label="Increase"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="text-end">{formatPrice(total)} VND</td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-outline-danger rounded-0"
                          onClick={() => removeItem(id)}
                          aria-label="Remove"
                          title="Remove"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between pt-3">
            <button
              className="btn btn-link text-decoration-none ps-0"
              onClick={() => navigate("/shop")}
            >
              ← Continue shopping
            </button>
            <button
              className="btn btn-outline-dark rounded-0"
              onClick={() => navigate("/checkout")}
            >
              Proceed to checkout →
            </button>
          </div>
        </div>

        {/* RIGHT: total box */}
        <div className="col-12 col-lg-4">
          <div className="card rounded-0">
            <div className="card-body">
              <h5 className="card-title mb-3 fst-italic">Cart Total</h5>

              <div className="d-flex justify-content-between border-bottom py-2">
                <span className="text-muted">SUBTOTAL</span>
                <span>{formatPrice(subtotal)} VND</span>
              </div>

              <div className="d-flex justify-content-between border-bottom py-2">
                <span className="text-muted">TOTAL</span>
                <span className="fw-semibold">{formatPrice(subtotal)} VND</span>
              </div>

              <div className="mt-3">
                <input
                  className="form-control rounded-0 mb-2"
                  placeholder="Enter your coupon"
                />
                <button className="btn btn-dark w-100 rounded-0" type="button">
                  Apply coupon
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
