import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'



function SearchProduct({ onSearch }) {
  function handleChange(e) {
    onSearch(e.target.value)
  }
  return (
    <input
      type="text"
      className="form-control"
      placeholder="Search products..."
      onChange={handleChange}
    />
  )
}

function FilterProducts({ onFilter }) {
  let [categories, setCategories] = useState(null)

  useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
      .then(res => res.json())
      .then(data => setCategories(data))
  }, [])

  function handleChange(e) {
    onFilter(e.target.value)
  }

  if (categories === null) return <p>Loading...</p>

  return (
    <select className="form-select" onChange={handleChange}>
      <option value="all">Filter By Category</option>
      <option value="all">All</option>
      {categories.map(cat => (
        <option value={cat} key={cat}>{cat}</option>
      ))}
    </select>
  )
}

function SortProduct({ onSort }) {
  function handleChange(e) {
    onSort(e.target.value)
  }
  return (
    <select className="form-select" onChange={handleChange}>
      <option value="">Sort By Price</option>
      <option value="desc">High to Low</option>
      <option value="asc">Low to High</option>
      <option value="reset">Reset</option>
    </select>
  )
}

// ----- Main Products component -----

export default function Products() {
  const { addToCart } = useOutletContext()

  let [products, setProducts] = useState(null)
  let [category, setCategory] = useState("all")
  let [sortOrder, setSortOrder] = useState("")
  let [search, setSearch] = useState("")

  useEffect(() => {
    let url = "https://dummyjson.com/products?limit=100"

    if (search) {
      url = `https://dummyjson.com/products/search?q=${search}`
    } else if (category !== "all") {
      url = `https://dummyjson.com/products/category/${category}`
      if (sortOrder && sortOrder !== "reset") {
        url += `?sortBy=price&order=${sortOrder}`
      }
    } else if (sortOrder && sortOrder !== "reset") {
      url = `https://dummyjson.com/products?sortBy=price&order=${sortOrder}&limit=100`
    }

    setProducts(null)
    fetch(url)
      .then(res => res.json())
      .then(data => setProducts(data.products))
  }, [category, sortOrder, search])

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>

      {/* Header */}
      <div className="py-4 text-center text-white"
        style={{ background: "linear-gradient(90deg, #1a7f37, #2ecc71)" }}>
        <h2 className="fw-bold mb-0">🛍️ Our Products</h2>
        <p className="mb-0 opacity-75 small">Explore our wide range of products</p>
      </div>

      {/* Controls */}
      <div className="container mt-4">
        <div className="row bg-warning text-center p-3 rounded-4 g-2">
          <div className="col-md-4">
            <FilterProducts onFilter={setCategory} />
          </div>
          <div className="col-md-4">
            <SortProduct onSort={setSortOrder} />
          </div>
          <div className="col-md-4">
            <SearchProduct onSearch={setSearch} />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container my-4">
        {products === null ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
            <p className="mt-3 text-muted">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-5">
            <h5 className="text-muted">No products found</h5>
          </div>
        ) : (
          <div className="row g-3">
            {products.map(product => (
              <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
                <div className="card h-100 border-0 shadow-sm"
                  style={{ borderRadius: "14px", overflow: "hidden", transition: "transform 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>

                  <div style={{ height: "200px", background: "#f9fafb", position: "relative" }}>
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <span className="badge position-absolute top-0 end-0 m-2"
                      style={{ background: "rgba(255,255,255,0.85)", color: "#333", fontSize: "0.72rem" }}>
                      {product.category}
                    </span>
                  </div>

                  <div className="card-body d-flex flex-column p-3">
                    <h6 className="fw-bold mb-1 text-truncate">{product.title}</h6>
                    <p className="text-muted small mb-2"
                      style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {product.description}
                    </p>

                    <div className="d-flex justify-content-between align-items-center mt-auto mb-2">
                      <span className="fw-bold text-success">₹{product.price}</span>
                      <span className="small text-muted">★ {product.rating}</span>
                    </div>

                    <div className="d-flex gap-2">
                      <button className="btn btn-outline-success btn-sm flex-fill" style={{ borderRadius: "8px" }}>
                        View
                      </button>
                      <button className="btn btn-success btn-sm flex-fill" style={{ borderRadius: "8px" }}
                        onClick={addToCart}>
                        + Cart
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}