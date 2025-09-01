import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

const emailOk = (s) => /\S+@\S+\.\S+/.test(String(s || "").trim());
const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem("userArr")) || [];
  } catch {
    return [];
  }
};
const writeUsers = (arr) =>
  localStorage.setItem("userArr", JSON.stringify(arr));

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
  });
  const [err, setErr] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setErr("");
    const { fullName, email, password, phone } = form;

    if (!fullName || !email || !password || !phone)
      return setErr("Please fill out all fields.");
    if (!emailOk(email)) return setErr("Email is invalid.");
    if (password.length < 8)
      return setErr("Password must be at least 8 characters.");

    const users = readUsers();
    if (
      users.some(
        (u) => String(u.email).toLowerCase() === String(email).toLowerCase()
      )
    ) {
      return setErr("This email is already registered.");
    }
    users.push({ id: Date.now(), fullName, email, password, phone });
    writeUsers(users);
    alert("Sign up successful! Please sign in.");
    navigate("/login");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        {/* KHÔNG đặt <img className="auth-side" /> ở đây nữa */}
        <div className="auth-inner">
          <h2 className="auth-title">Sign Up</h2>

          {err && <div className="alert alert-warning py-2">{err}</div>}

          <form className="auth-form" onSubmit={onSubmit}>
            <div className="mb-3">
              <input
                name="fullName"
                type="text"
                className="form-control"
                placeholder="Full Name"
                value={form.fullName}
                onChange={onChange}
              />
            </div>
            <div className="mb-3">
              <input
                name="email"
                type="email"
                className="form-control"
                placeholder="Email"
                value={form.email}
                onChange={onChange}
              />
            </div>
            <div className="mb-3">
              <input
                name="password"
                type="password"
                className="form-control"
                placeholder="Password"
                value={form.password}
                onChange={onChange}
              />
            </div>
            <div className="mb-4">
              <input
                name="phone"
                type="text"
                className="form-control"
                placeholder="Phone"
                value={form.phone}
                onChange={onChange}
              />
            </div>

            <button type="submit" className="btn btn-dark w-100 auth-submit">
              SIGN UP
            </button>
          </form>

          <p className="mt-3 auth-hint">
            Login? <Link to="/login">Click</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
