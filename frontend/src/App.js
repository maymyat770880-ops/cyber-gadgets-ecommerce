import React, { useState } from 'react';
import { Routes, Route, NavLink, Link, useNavigate } from 'react-router-dom';
import Home from './Home';
import Admin from './Admin';
import Login from './Login';
import Contact from './Contact';
import { useCart } from './CartContext'; // Context ကို သုံးထားတာ တွေ့ပါတယ်
import CartPage from './CartPage';
import Checkout from './Checkout';
import Shop from './Shop';
import ProductDetail from './ProductDetail';
import ServiceDetail from './ServiceDetail';

function App() {
  // ၁။ useCart() ထဲကနေ addToCart function ကိုပါ ဆွဲထုတ်လိုက်ပါ
  const { cartItems, addToCart } = useCart(); 
  const navigate = useNavigate();

  // Authentication စစ်ဆေးတဲ့ logic
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  // Logout လုပ်တဲ့ function
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login'); 
  };

  return (
    <div className="App d-flex flex-column min-vh-100">
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top py-3 shadow-sm border-bottom">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-3" to="/">
            <span style={{ color: '#0062ff' }}>CYBER</span> GADGETS
          </Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto align-items-center">
              <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
                Home
              </NavLink>

              <NavLink to="/shop" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
                Shop
              </NavLink>

              <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
                Contact Us
              </NavLink>

              {/* Cart Badge အလုပ်လုပ်အောင် cartItems.length ကို သုံးထားပါတယ် */}
              <NavLink to="/cart" className={({ isActive }) => isActive ? "nav-link active-link position-relative ms-2 me-3" : "nav-link position-relative ms-2 me-3"}>
                Cart 🛒
                {cartItems.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '10px' }}>
                    {cartItems.length}
                  </span>
                )}
              </NavLink>

              {isAuthenticated ? (
                <button className="btn btn-outline-danger px-4 py-2 ms-2 fw-bold" style={{ borderRadius: '10px' }} onClick={handleLogout}>
                  Logout
                </button>
              ) : (
                <Link className="btn btn-dark px-4 py-2 ms-2 fw-bold" style={{ borderRadius: '10px' }} to="/login">
                  Admin Panel
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* လမ်းကြောင်းများ (Routes) */}
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* ၂။ Shop နဲ့ ProductDetail ဆီကို addToCart ပို့ပေးလိုက်ပါ */}
          <Route path="/shop" element={<Shop addToCart={addToCart} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path='/product/:id' element={<ProductDetail addToCart={addToCart} />} />
          <Route path='/service/:id' element={<ServiceDetail/>}/>
        </Routes>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white-50 py-5 mt-auto border-top border-secondary">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-4 mb-3 mb-md-0 text-center text-md-start">
              <h5 className="text-white fw-bold mb-1">CYBER GADGETS</h5>
              <small>Premium Tech Store</small>
            </div>
            <div className="col-md-4 mb-3 mb-md-0 text-center">
              <Link className="text-white-50 mx-2 text-decoration-none small" to="/">Home</Link>
              <Link className="text-white-50 mx-2 text-decoration-none small" to="/shop">Shop</Link>
              <Link className="text-white-50 mx-2 text-decoration-none small" to="/contact">Contact</Link>
              <Link className="text-white-50 mx-2 text-decoration-none small" to="/admin">Admin</Link>
            </div>
            <div className="col-md-4 text-center text-md-end">
              <p className="small mb-0">&copy; 2026 May Myat Noe. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;