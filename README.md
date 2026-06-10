# 🛒 Kalwa Mart — Grocery Store Web App

A beginner-friendly React grocery store web application built with React and Bootstrap. Browse products, search and filter by category, sort by price, and manage a shopping cart — all powered by the DummyJSON API.

---

## 📌 Project Description

Kalwa Mart is a neighbourhood grocery store web app where users can explore a wide range of products, search for what they need, filter by category, sort by price, and add items to their cart. The cart lets users adjust quantities, remove items, and see the total price before placing an order.

The project is built keeping beginner-level React concepts in mind — simple `useState`, `useEffect`, props, and component-based structure with no complex state management libraries.

---

## 🚀 Features

- **Home Page** — Hero section with store branding, feature highlights (free delivery, fresh quality, best prices, working hours), and a promotional banner
- **Products Page** — Fetches 100+ products from DummyJSON API with:
  - 🔍 Live search by product name
  - 🗂️ Filter by category (categories fetched from API)
  - 📊 Sort by price (Low to High / High to Low)
- **Cart Page** — Fully working cart with:
  - Add products from the Products page
  - Increase / decrease quantity per item
  - Remove items
  - Live total price calculation
  - Cart item count badge on the navbar
- **Services Page** — Coming soon page showing upcoming features
- **Contact Us Page** — Contact info and a working message form with success feedback

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React | UI library |
| React Router DOM | Page routing and navigation |
| Bootstrap 5 | Styling and layout |
| DummyJSON API | Product and category data |

---

## 📁 Project Structure

```
src/
├── App.js            # Root component — holds cart state, passes via Outlet context
├── Navbar.js         # Sticky navbar with active link highlight and cart badge
├── Home.js           # Landing page with hero, features, and promo banner
├── Products.js       # Products grid with search, filter, and sort
├── Cart.js           # Cart page with quantity controls and total
├── Services.js       # Services coming soon page
├── ContactUs.js      # Contact info and message form
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/kalwa-mart.git
cd kalwa-mart
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm start
```

The app will open at `http://localhost:3000`

---

## 🔗 API Used

All product data is fetched from [DummyJSON](https://dummyjson.com/):

| Endpoint | Purpose |
|---|---|
| `/products?limit=100` | Fetch all products |
| `/products/search?q={query}` | Search products by name |
| `/products/category/{name}` | Filter by category |
| `/products/category-list` | Fetch all category names |
| `/products?sortBy=price&order={asc/desc}` | Sort by price |

---

## 🗺️ Routes

| Path | Component | Description |
|---|---|---|
| `/` | Home | Landing page |
| `/products` | Products | Browse, search, filter, sort |
| `/cart` | Cart | View and manage cart items |
| `/services` | Services | Coming soon page |
| `/contactus` | ContactUs | Contact form and info |

---

## 💡 How the Cart Works

Cart state lives in `App.js` and is shared with all pages using React Router's `useOutletContext`. When a user clicks **+ Cart** on any product:

1. If the product is already in the cart, its quantity increases by 1
2. If it's a new product, it gets added with `qty: 1`
3. The navbar badge updates automatically to show the total item count
4. On the Cart page, users can increase/decrease quantity or remove items entirely

---

## 🙌 Acknowledgements

- [DummyJSON](https://dummyjson.com/) for the free product API
- [Bootstrap 5](https://getbootstrap.com/) for styling
- [Pixabay](https://pixabay.com/) for the hero image

---

## 👨‍💻 Author

**Kalwa Mart Project**  
Built as a beginner React learning project.