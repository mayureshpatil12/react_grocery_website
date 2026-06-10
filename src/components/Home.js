import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  let features = [
    { icon: "🚚", title: "Free Delivery", desc: "On orders above ₹499" },
    { icon: "✅", title: "Fresh & Quality", desc: "Sourced daily from farms" },
    { icon: "💰", title: "Best Prices", desc: "Guaranteed lowest rates" },
    { icon: "🕗", title: "Open Daily", desc: "8:00 AM – 10:00 PM" },
  ]

  return (
    <div>
      <div className="container-fluid px-0">
        <div className="row g-0 align-items-center"
          style={{ minHeight: "88vh", background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%)" }}>

          <div className="col-lg-6 px-5 py-5">
            <span className="badge mb-3 px-3 py-2 rounded-pill fw-semibold"
              style={{ background: "#d1fae5", color: "#065f46", fontSize: "0.85rem" }}>
              🌿 Fresh Groceries, Delivered Fast
            </span>
            <h1 className="fw-bold mb-3" style={{ fontSize: "3.2rem", color: "#14532d", lineHeight: 1.15 }}>
              Your Neighbourhood<br />
              <span style={{ color: "#16a34a" }}>Grocery Store</span>
            </h1>
            <p className="text-muted mb-4" style={{ fontSize: "1.1rem", maxWidth: "440px" }}>
              Buy anything, everything at the lowest cost — fresh fruits, daily essentials, snacks & more.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <Link to="/products"
                className="btn btn-success fw-semibold px-5 py-2"
                style={{ borderRadius: "30px", fontSize: "1rem" }}>
                Shop Now →
              </Link>
              <Link to="/contactus"
                className="btn btn-outline-success fw-semibold px-5 py-2"
                style={{ borderRadius: "30px", fontSize: "1rem" }}>
                Contact Us
              </Link>
            </div>
          </div>

          <div className="col-lg-6 text-center p-4">
            <img
              src="https://cdn.pixabay.com/photo/2022/08/01/07/59/vegetables-7357585_1280.png"
              alt="Fresh Vegetables"
              className="img-fluid"
              style={{ maxHeight: "500px", filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.12))" }}
            />
          </div>

        </div>
      </div>

      <div className="container my-5">
        <div className="row g-3 text-center">
          {features.map((f, i) => (
            <div className="col-6 col-md-3" key={i}>
              <div className="card border-0 shadow-sm h-100 py-3"
                style={{ borderRadius: "16px" }}>
                <div className="card-body">
                  <div style={{ fontSize: "2rem" }}>{f.icon}</div>
                  <h6 className="fw-bold mt-2 mb-1">{f.title}</h6>
                  <small className="text-muted">{f.desc}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="container mb-5">
        <div className="p-4 p-md-5 rounded-4 text-white text-center"
          style={{ background: "linear-gradient(90deg, #16a34a, #4ade80)" }}>
          <h3 className="fw-bold mb-2">🎉 Grand Opening Offer</h3>
          <p className="mb-3">Get 10% off your first order! Use code <strong>KALWA10</strong> at checkout.</p>
          <Link to="/products" className="btn btn-light fw-bold px-5" style={{ borderRadius: "30px" }}>
            Explore Products
          </Link>
        </div>
      </div>
    </div>
  )
}