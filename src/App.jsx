import React, { useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";
import "./index.css";

// Import components
import Nav from "./components/Navbar"; 
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProductPage from "./components/ProductPage";
import ProductDetail from "./components/ProductDetail";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Success from "./components/Success";

// Assuming this is defined or imported
const ALL_PRODUCTS_DATA = [
  /* Your products array should be here or imported */
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [view, setView] = useState('grid'); 
  const navigate = useNavigate();
  const location = useLocation();
  const [products, setProducts] = useState(ALL_PRODUCTS_DATA); 
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(16000);
  const [sortBy, setSortBy] = useState("featured");

  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  // Navigation Helpers
  const goToCart = () => navigate('/cart');
  const goToShop = () => {
    setSelectedProduct(null);
    navigate('/');
  };

  // --- CART FUNCTIONS ---
  const updateCartQty = (index, newQty) => {
    if (newQty < 1) return;
    const updatedCart = [...cart];
    updatedCart[index].qty = newQty;
    setCart(updatedCart);
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  const clearCart = () => setCart([]);

  const addToCart = (newItem) => {
    const existingItemIndex = cart.findIndex(item => item.title === newItem.title);
    
    if (existingItemIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].qty += 1;
      setCart(updatedCart);
    } else {
      setCart((prevCart) => [...prevCart, { ...newItem, qty: 1 }]);
    }
    goToCart();
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    navigate('/');
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="App">
      {!isAuthPage && (
        <Nav 
          cartCount={cart.reduce((acc, item) => acc + item.qty, 0)} 
          onCartClick={goToCart} 
          onLogoClick={goToShop}
        />
      )}

      {/* Header logic */}
      {!isAuthPage && location.pathname === "/" && !selectedProduct && (
        <Header currentView={view} onViewChange={(v) => setView(v)} />
      )}
      
      <main className={`store-layout ${selectedProduct ? "detail-mode" : ""} ${isAuthPage ? "auth-mode" : ""}`}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="/" element={
            !selectedProduct ? (
              <>
                {!isAuthPage && (
                  <Sidebar 
                    inStock={inStockOnly} 
                    setInStock={setInStockOnly}
                    price={maxPrice} 
                    setPrice={setMaxPrice}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                  />
                )}
                <ProductPage 
                  products={products}
                  filters={{ inStockOnly, maxPrice, sortBy }}
                  onProductClick={handleSelectProduct} 
                  viewMode={view} 
                />
              </>
            ) : (
              <ProductDetail 
                product={selectedProduct} 
                onBack={() => setSelectedProduct(null)} 
                onAddToCart={addToCart} 
              />
            )
          } />

          <Route path="/cart" element={
            <Cart 
              cartItems={cart} 
              onUpdateQty={updateCartQty} 
              onRemove={removeFromCart} 
              onBackToShop={goToShop} 
            />
          } />

          <Route path="/checkout" element={<Checkout onPaymentSuccess={clearCart} />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </main>

      {!isAuthPage && <Footer />}
    </div>
  );
}

export default App;