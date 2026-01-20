import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

const Cart = ({ cartItems, onUpdateQty, onRemove, onBackToShop }) => {
  const [orderNote, setOrderNote] = useState('');
  const [showOffers, setShowOffers] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
const navigate = useNavigate();
  // Calculate Subtotal
  const subtotal = cartItems.reduce((acc, item) => {
    const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
    return acc + (priceNum * item.qty);
  }, 0);
  const handleCheckout = () => {
  navigate('/checkout', { 
    state: { 
      cartItems, 
      subtotal, 
      discountAmount, 
      finalTotal,
      appliedCode: discountAmount > 0 ? discountCode.toUpperCase() : null // Add this line
    } 
  });
};
// Updated handleApplyDiscount to support all codes
const handleApplyDiscount = () => {
  const code = discountCode.toUpperCase().trim();
  
  if (code === 'LEGEND10') {
    setDiscountAmount(subtotal * 0.10);
    alert("10% Discount Applied!");
  } else if (code === 'LUCKY5' || code === 'SAVE5') {
    setDiscountAmount(subtotal * 0.05);
    alert("5% Discount Applied!");
  } else if (code === 'FLAT200') {
    setDiscountAmount(200);
    alert("₹200 Discount Applied!");
  } else {
    setDiscountAmount(0);
    alert("Invalid Discount Code");
  }
};


  const finalTotal = subtotal - discountAmount;

  return (
    <div className="cart-page-container">
      <div className="cart-header-main">
        <h1>CART</h1>
      </div>

      <div className="cart-table-header">
        <span>PRODUCT</span>
        <span className="text-center">QUANTITY</span>
        <span className="text-right">TOTAL</span>
      </div>

      <div className="cart-items-list">
        {cartItems.length === 0 ? (
          <div className="empty-cart-container">
            <p className="empty-msg">Your cart is currently empty.</p>
            <button className="continue-shopping-btn" onClick={onBackToShop}>
              Continue shopping
            </button>
          </div>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} className="cart-item-row">
              <div className="cart-product">
                <img src={item.img} alt={item.title} className="cart-img" />
                <div className="cart-details">
                  <h3 className="cart-item-title">{item.title}</h3>
                  <p className="cart-item-price">{item.price}</p>
                  <p className="cart-item-meta">{item.color || 'BEIGE'}</p>
                  <p className="cart-item-meta">Personalize Tag Name: {item.personalization}</p>
                </div>
              </div>

              <div className="cart-qty-section">
                <div className="qty-selector-outline">
                  <button onClick={() => onUpdateQty(index, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => onUpdateQty(index, item.qty + 1)}>+</button>
                </div>
                <button className="remove-link" onClick={() => onRemove(index)}>Remove</button>
              </div>

              <div className="cart-total-column text-right">
                 {(parseFloat(item.price.replace(/[^0-9.-]+/g, "")) * item.qty).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>
      {cartItems.length > 0 && (
        <div className="cart-bottom-grid">
          <div className="cart-note-section">
            <label>Add order note</label>
            <textarea 
              placeholder="How can we help you?" 
              value={orderNote}
              onChange={(e) => setOrderNote(e.target.value)}
            />
          </div>

          <div className="cart-checkout-section">
            <div className="offers-dropdown">
              <div className="offers-header" onClick={() => setShowOffers(!showOffers)}>
                <span><span className="offer-tag-icon">🏷️</span> Show Offers</span>
                <span>{showOffers ? '▲' : '▼'}</span>
              </div>
              {showOffers && (
                <div className="offers-content">
      <div className="offer-item">
        <p><strong>LEGEND10</strong> - Get 10% Off on All Orders</p>
      </div>
      <div className="offer-item">
        <p><strong>LUCKY5</strong> - Get 5% off on selected products</p>
      </div>
      <div className="offer-item">
        <p><strong>SAVE5</strong> - Get 5% off on your first order</p>
      </div>
      <div className="offer-item">
        <p><strong>FLAT200</strong> - Get ₹200 off on your first order</p>
      </div>
                </div>
              )}
            </div>

            <div className="discount-input-container">
              <input 
                type="text" 
                placeholder="Discount code" 
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
              />
              <button className="apply-btn" onClick={handleApplyDiscount}>APPLY</button>
            </div>

            <div className="subtotal-display">
              {discountAmount > 0 && (
                <div className="subtotal-row discount-row">
                  <span>Discount:</span>
                  <span>- ₹ {discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="subtotal-row">
                <span>Total:</span>
                <span className="total-amount">₹ {finalTotal.toLocaleString()}</span>
              </div>
              <p className="shipping-note">Tax included and shipping calculated at checkout</p>
           <button className="checkout-btn-large" onClick={handleCheckout}>CHECKOUT</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;