import React, { useState } from 'react'

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    e.target.reset()
  }

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>

      <div className="py-4 text-center text-white"
        style={{ background: "linear-gradient(90deg, #1a7f37, #2ecc71)" }}>
        <h2 className="fw-bold mb-0">📬 Contact Us</h2>
        <p className="mb-0 opacity-75 small">We're here to help with orders, deliveries & support</p>
      </div>

      <div className="container my-5">
        <div className="row g-4">

          {/* Info Card */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "16px" }}>
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4 text-success">📍 Get in Touch</h5>
                <p className="text-muted small mb-4">Have a question or feedback? We'd love to hear from you.</p>

                {[
                  { icon: "🏪", label: "Store Address", value: "Kalwa Mart, Kalwa West,\nThane, Maharashtra – 400605" },
                  { icon: "📞", label: "Phone", value: "+91 98765 43210" },
                  { icon: "📧", label: "Email", value: "support@kalwamart.com" },
                  { icon: "⏰", label: "Working Hours", value: "Mon – Sun: 8:00 AM – 10:00 PM" },
                ].map(({ icon, label, value }) => (
                  <div className="d-flex gap-3 mb-3" key={label}>
                    <div style={{ fontSize: "1.4rem", lineHeight: 1.3 }}>{icon}</div>
                    <div>
                      <div className="fw-semibold small">{label}</div>
                      <div className="text-muted small" style={{ whiteSpace: "pre-line" }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm" style={{ borderRadius: "16px" }}>
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4 text-success">✉️ Send Us a Message</h5>

                {submitted && (
                  <div className="alert alert-success d-flex align-items-center gap-2 py-2 mb-3" role="alert">
                    ✅ Message sent! We'll get back to you shortly.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold small">Full Name</label>
                      <input type="text" className="form-control" placeholder="Your name" required />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold small">Email Address</label>
                      <input type="email" className="form-control" placeholder="you@email.com" required />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Subject</label>
                    <input type="text" className="form-control" placeholder="e.g. Order issue, Feedback..." required />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold small">Message</label>
                    <textarea className="form-control" rows="4" placeholder="Write your message here..." required></textarea>
                  </div>

                  <button type="submit" className="btn btn-success px-5 py-2 fw-semibold"
                    style={{ borderRadius: "30px" }}>
                    Send Message →
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}