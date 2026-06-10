import React, { useState } from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

export default function App() {
  let [cartItems, setCartItems] = useState([])

  function addToCart(product) {
    let existing = cartItems.find(item => item.id === product.id)

    if (existing) {
      let updatedCart = cartItems.map(item => {
        if (item.id === product.id) {
          return { ...item, qty: item.qty + 1 }
        }
        return item
      })
      setCartItems(updatedCart)
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }])
    }
  }

  function removeFromCart(id) {
    let updatedCart = cartItems.filter(item => item.id !== id)
    setCartItems(updatedCart)
  }

  function increaseQty(id) {
    let updatedCart = cartItems.map(item => {
      if (item.id === id) {
        return { ...item, qty: item.qty + 1 }
      }
      return item
    })
    setCartItems(updatedCart)
  }

  function decreaseQty(id) {
    let updatedCart = cartItems.map(item => {
      if (item.id === id) {
        return { ...item, qty: item.qty - 1 }
      }
      return item
    }).filter(item => item.qty > 0)
    setCartItems(updatedCart)
  }

  let cartCount = 0
  for (let item of cartItems) {
    cartCount = cartCount + item.qty
  }

  return (
    <div>
      <Navbar cartCount={cartCount} />
      <Outlet context={{ addToCart, cartItems, removeFromCart, increaseQty, decreaseQty }} />
    </div>
  )
}