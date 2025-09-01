import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ON_LOGOUT } from "../store";

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    dispatch(ON_LOGOUT());
    navigate("/login");
  };

  return (
    <header className="border-bottom bg-white">
      <nav className="container navbar navbar-expand-lg py-2">
        <div className="d-flex align-items-center gap-3">
          <NavLink className="nav-link fst-italic" to="/">
            Home
          </NavLink>
          <NavLink className="nav-link fst-italic" to="/shop">
            Shop
          </NavLink>
        </div>

        <Link to="/" className="mx-auto text-dark text-decoration-none">
          <h5 className="m-0 fst-italic letter-spacing-1">BOUTIQUE</h5>
        </Link>

        <div className="d-flex align-items-center gap-3">
          <Link className="nav-link" to="/cart">
            <i className="bi bi-cart"></i> Cart
          </Link>

          {!user ? (
            <NavLink className="nav-link" to="/login">
              <i className="bi bi-person"></i> Login
            </NavLink>
          ) : (
            <div className="dropdown">
              <button
                className="btn btn-sm btn-light dropdown-toggle"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-person-circle me-1"></i>
                {user.fullName || user.name || user.email}
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <button className="dropdown-item" onClick={logout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
