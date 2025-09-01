import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ON_LOGIN } from "../store";
import "./Auth.css";

const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem("userArr")) || [];
  } catch {
    return [];
  }
};

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    setErr("");

    if (!email || !password) {
      setErr("Please enter both Email and Password.");
      return;
    }

    const users = readUsers();
    const user = users.find(
      (u) =>
        String(u.email).toLowerCase() === String(email).toLowerCase() &&
        String(u.password) === String(password)
    );

    if (!user) {
      setErr("Email or password is incorrect.");
      setPassword("");
      return;
    }

    // success
    dispatch(ON_LOGIN(user));
    alert("Signed in successfully!");
    navigate("/");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <img src="/assets/banner1.jpg" alt="" className="auth-side" />
        <div className="auth-inner">
          <h2 className="auth-title">Sign In</h2>

          {err && <div className="alert alert-warning py-2">{err}</div>}

          <form className="auth-form" onSubmit={onSubmit}>
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-dark w-100 auth-submit">
              SIGN IN
            </button>
          </form>

          <p className="mt-3 auth-hint">
            Create an account? <Link to="/register">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
