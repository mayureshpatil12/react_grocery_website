import React from 'react'
import { useOutletContext, Link } from 'react-router-dom'

export default function Cart() {
  let { cartItems, removeFromCart, increaseQty, decreaseQty } = useOutletContext()

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-5">
        <h3>🛒 Your cart is empty!</h3>
        <p className="text-muted">Go add some products first.</p>
        <Link to="/products" className="btn btn-success">Shop Now</Link>
      </div>
    )
  }

  let total = 0
  for (let item of cartItems) {
    total = total + item.price * item.qty
  }

  return (
    <div className="container my-4">
      <h3 className="fw-bold mb-4 text-success">🛒 Your Cart</h3>

      {cartItems.map(item => (
        <div key={item.id} className="card shadow-sm border-0 mb-3">
          <div className="card-body d-flex align-items-center gap-3">

            <img src={item.thumbnail} alt={item.title}
              style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "10px" }} />

            <div className="flex-grow-1">
              <h6 className="fw-bold mb-0">{item.title}</h6>
              <small className="text-muted">{item.category}</small>
              <div className="text-success fw-bold">₹{item.price}</div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button className="btn btn-outline-secondary btn-sm" onClick={() => decreaseQty(item.id)}>−</button>
              <span className="fw-bold">{item.qty}</span>
              <button className="btn btn-outline-secondary btn-sm" onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <div className="fw-bold" style={{ minWidth: "70px", textAlign: "right" }}>
              ₹{(item.price * item.qty).toFixed(2)}
            </div>

            <button className="btn btn-outline-danger btn-sm" onClick={() => removeFromCart(item.id)}>
              Remove
            </button>

          </div>
        </div>
      ))}

      <div className="text-end mt-3">
        <h5 className="fw-bold">Total : <span className="text-success">₹{total.toFixed(2)}</span></h5>
        <button className="btn btn-success px-5 mt-2">Place Order</button>
      </div>
    </div>
  )
}