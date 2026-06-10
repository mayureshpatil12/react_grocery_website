import React from 'react'
import { Link } from 'react-router-dom'

export default function Services() {
  const upcoming = [
    { icon: "🚚", title: "Home Delivery", desc: "Get groceries delivered to your doorstep within 2 hours." },
    { icon: "📦", title: "Bulk Orders", desc: "Special pricing on large orders for events and businesses." },
    { icon: "🔁", title: "Subscriptions", desc: "Auto-order your daily essentials every week or month." },
  ]

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <div className="py-5 text-center text-white"
        style={{ background: "linear-gradient(90deg, #1a7f37, #2ecc71)" }}>
        <h2 className="fw-bold">Our Services</h2>
        <p className="mb-0 opacity-75">We're building something great for you</p>
      </div>

      <div className="container py-5">
        <div className="text-center mb-5">
          <span style={{ fontSize: "3rem" }}>🛠️</span>
          <h4 className="fw-bold mt-3">Services Coming Soon!</h4>
          <p className="text-muted">We're working hard to bring you these exciting features.</p>
        </div>

        <div className="row g-4 justify-content-center">
          {upcoming.map((s, i) => (
            <div className="col-md-4" key={i}>
              <div className="card border-0 shadow-sm text-center p-4 h-100"
                style={{ borderRadius: "16px" }}>
                <div style={{ fontSize: "2.5rem" }}>{s.icon}</div>
                <h6 className="fw-bold mt-3 mb-2">{s.title}</h6>
                <p className="text-muted small mb-0">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/contactus" className="btn btn-success px-5" style={{ borderRadius: "30px" }}>
            Get Notified
          </Link>
        </div>
      </div>
    </div>
  )
}