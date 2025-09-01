import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CLEAR_CART, selectCartTotal } from "../store";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";

const formatPrice = (n) =>
  String(Number(n) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const emailOk = (s) => /\S+@\S+\.\S+/.test(String(s || "").trim());

// Lưu orders vào localStorage (đơn giản cho FE)
const readOrders = () => {
  try {
    return JSON.parse(localStorage.getItem("orders")) || [];
  } catch {
    return [];
  }
};
const writeOrders = (arr) =>
  localStorage.setItem("orders", JSON.stringify(arr));

export default function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((s) => s.cart.listCart);
  const total = useSelector(selectCartTotal);
  const user = useSelector((s) => s.auth.user);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [err, setErr] = useState("");

  // Prefill nếu có user đăng nhập
  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        fullName: user.fullName || user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      }));
    }
  }, [user]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const canPlace = useMemo(() => cartItems.length > 0, [cartItems]);

  const placeOrder = (e) => {
    e.preventDefault();
    setErr("");

    if (!canPlace) {
      alert("Giỏ hàng rỗng, vui lòng thêm sản phẩm.");
      navigate("/cart");
      return;
    }

    const { fullName, email, phone, address } = form;
    if (!fullName || !email || !phone || !address) {
      setErr("Vui lòng nhập đầy đủ thông tin giao hàng.");
      return;
    }
    if (!emailOk(email)) {
      setErr("Email không hợp lệ.");
      return;
    }

    const order = {
      id: Date.now(),
      customer: { fullName, email, phone, address },
      items: cartItems.map((it) => ({
        id: it.id,
        name: it.product?.name,
        price: Number(it.product?.price) || 0,
        qty: it.qty,
        img: it.product?.img1,
      })),
      total,
      createdAt: new Date().toISOString(),
    };

    const orders = readOrders();
    orders.push(order);
    writeOrders(orders);

    dispatch(CLEAR_CART());
    alert("Đặt hàng thành công! Cảm ơn bạn.");
    navigate("/");
  };

  return (
    <div className="container py-5">
      {/* Hero */}
      <div className="ck-hero mb-4 d-flex align-items-center">
        <h2 className="display-6 fw-semibold fst-italic m-0">CHECKOUT</h2>
        <div className="ms-auto small text-muted fst-italic d-none d-md-block">
          HOME / CART / <span className="text-dark">CHECKOUT</span>
        </div>
      </div>

      <div className="row g-4">
        {/* LEFT: Billing form */}
        <div className="col-12 col-lg-8">
          <h6 className="eyebrow mb-3">BILLING DETAILS</h6>

          {err && <div className="alert alert-warning py-2">{err}</div>}

          <form onSubmit={placeOrder}>
            <div className="mb-3">
              <label className="form-label ck-label">FULL NAME:</label>
              <input
                name="fullName"
                className="form-control rounded-0"
                placeholder="Enter Your Full Name Here!"
                value={form.fullName}
                onChange={onChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label ck-label">EMAIL:</label>
              <input
                name="email"
                type="email"
                className="form-control rounded-0"
                placeholder="Enter Your Email Here!"
                value={form.email}
                onChange={onChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label ck-label">PHONE NUMBER:</label>
              <input
                name="phone"
                className="form-control rounded-0"
                placeholder="Enter Your Phone Number Here!"
                value={form.phone}
                onChange={onChange}
              />
            </div>

            <div className="mb-4">
              <label className="form-label ck-label">ADDRESS:</label>
              <input
                name="address"
                className="form-control rounded-0"
                placeholder="Enter Your Address Here!"
                value={form.address}
                onChange={onChange}
              />
            </div>

            <button
              type="submit"
              className="btn btn-dark rounded-0 px-4"
              disabled={!canPlace}
            >
              Place order
            </button>
          </form>
        </div>

        {/* RIGHT: Order summary */}
        <div className="col-12 col-lg-4">
          <div className="card rounded-0">
            <div className="card-body">
              <h5 className="card-title mb-3 fst-italic">YOUR ORDER</h5>

              <ul className="list-unstyled m-0">
                {cartItems.map((it) => {
                  const p = it.product;
                  return (
                    <li
                      key={String(it.id)}
                      className="d-flex justify-content-between py-2 border-bottom"
                    >
                      <span className="text-truncate me-2">
                        {p?.name}{" "}
                        <span className="text-muted"> x {it.qty}</span>
                      </span>
                      <span className="ms-2">
                        {formatPrice((Number(p?.price) || 0) * it.qty)} VND
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="d-flex justify-content-between pt-3">
                <span className="text-muted">TOTAL</span>
                <span className="fw-semibold">{formatPrice(total)} VND</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
