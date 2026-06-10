import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ cartCount }) {
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar navbar-expand-lg sticky-top shadow"
      style={{ background: "linear-gradient(90deg, #1a7f37, #2ecc71)" }}>
      <div className="container-fluid px-4">

        <Link className="navbar-brand fw-bold fs-4 text-white d-flex align-items-center gap-2" to="/">
          🛒 Kalwa Mart
        </Link>

        <button className="navbar-toggler bg-light border-0" type="button"
          data-bs-toggle="collapse" data-bs-target="#navbarMain">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav me-auto ms-4 gap-2">
            {[
              { path: "/", label: "Home" },
              { path: "/products", label: "Products" },
              { path: "/services", label: "Services" },
              { path: "/contactus", label: "Contact Us" },
            ].map(({ path, label }) => (
              <li className="nav-item" key={path}>
                <Link className="nav-link fw-semibold px-3 py-1 rounded-pill" to={path}
                  style={{
                    color: "#fff",
                    background: isActive(path) ? "rgba(255,255,255,0.25)" : "transparent"
                  }}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Cart Icon */}
          <Link to="/cart" className="text-decoration-none position-relative me-2">
            <span className="fs-4">🛍️</span>
            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                style={{ background: "#e74c3c", fontSize: "0.65rem" }}>
                {cartCount}
              </span>
            )}
          </Link>
        </div>

      </div>
    </nav>
  )
}