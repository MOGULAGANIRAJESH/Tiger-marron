import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/Checkout.css';
import '../styles/PaymentFlow.css';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
const handleSignIn = () => {
    navigate('/login'); // This will take the user to your login page
  };
  // 1. Data from state with defaults
  const { cartItems, subtotal, discountAmount, finalTotal, appliedCode } = location.state || {
    cartItems: [], subtotal: 0, discountAmount: 0, finalTotal: 0, appliedCode: null
  };
  const countries = ["India", "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Australia", "Austria", "Bangladesh", "Belgium", "Bhutan", "Brazil", "Canada", "Chile", "China", "Denmark", "Egypt", "Finland", "France", "Germany", "Greece", "Hong Kong SAR", "Iceland", "Indonesia", "Ireland", "Italy", "Japan", "Kenya", "Malaysia", "Maldives", "Mexico", "Nepal", "Netherlands", "New Zealand", "Norway", "Pakistan", "Philippines", "Poland", "Portugal", "Russia", "Saudi Arabia", "Singapore", "South Africa", "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland", "Taiwan", "Thailand", "Turkey", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Vietnam"];
  const indianStates = ["Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli", "Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"];

  // --- Billing Address States ---
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);

  // --- UI & Form States ---
  const [activePolicy, setActivePolicy] = useState(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [addressEntered, setAddressEntered] = useState(false);

  // --- Payment Overlay States ---
  const [isPaymentOverlayVisible, setIsPaymentOverlayVisible] = useState(false);
  const [paymentView, setPaymentView] = useState('selection'); 
  const [upiId, setUpiId] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [selectedBank, setSelectedBank] = useState(null);
  const [selectedWallet, setSelectedWallet] = useState(null);

  const banks = ["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Airtel Bank"];
  const wallets = ["Paytm", "PhonePe", "Amazon Pay"];

  // Lock background scroll when overlays are active
  useEffect(() => {
    document.body.style.overflow = (isPaymentOverlayVisible || activePolicy) ? 'hidden' : 'unset';
  }, [isPaymentOverlayVisible, activePolicy]);

  const handlePayNowClick = (e) => {
    e.preventDefault();
    setIsPaymentOverlayVisible(true);
    setPaymentView('selection');
  };
// 1. Initialize state (300 seconds = 5 minutes)
const [timeLeft, setTimeLeft] = useState(300);

// 2. The Timer Hook
useEffect(() => {
  // Only run timer if UPI view is active and time remains
  if (paymentView === 'upi' && isPaymentOverlayVisible && timeLeft > 0) {
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  } else if (timeLeft === 0) {
    alert("Payment session expired.");
    closePayment(); // Function to close the modal
  }
}, [paymentView, isPaymentOverlayVisible, timeLeft]);

// 3. Helper to format seconds into MM:SS
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};
  const closePayment = () => {
    setIsPaymentOverlayVisible(false);
    setPaymentView('selection');
    setShowQR(false);
  };

  // --- RENDER HELPERS ---

  const renderPaymentHeader = () => (
    <header className="pm-header">
      <button className="back-btn" onClick={() => paymentView === 'selection' ? closePayment() : setPaymentView('selection')}>
        ←
      </button>
      <div className="header-info">
        <h5>TIGER MARRÓN</h5>
        <span className="amount">₹{finalTotal?.toLocaleString()}</span>
      </div>
    </header>
  );

  return (
    <div className="checkout-container">
      {/* 1. PAYMENT OVERLAYS */}
      {isPaymentOverlayVisible && (
        <div className="full-screen-payment-layer">
          <div className="payment-modal-wrapper">
            
            {/* VIEW: SELECTION */}
            {paymentView === 'selection' && (
              <div className="pm-container">
                {renderPaymentHeader()}
                <div className="pm-body">
                  <p className="section-label">PAYMENT METHODS</p>
                  <div className="pm-row" onClick={() => setPaymentView("upi")}>
                    <span className="icon">⚡</span> UPI (Google Pay, PhonePe, QR)
                  </div>
                  <div className="pm-row" onClick={() => setPaymentView("card")}>
                    <span className="icon">💳</span> Card (Debit/Credit)
                  </div>
                  <div className="pm-row" onClick={() => setPaymentView("netbanking")}>
                    <span className="icon">🏦</span> Netbanking
                  </div>
                  <div className="pm-row" onClick={() => setPaymentView("wallet")}>
                    <span className="icon">👛</span> Wallet (Paytm, Amazon Pay)
                  </div>
                </div>
              </div>
            )}

            {/* VIEW: UPI */}
            {paymentView === 'upi' && (
              <div className="pm-container">
                {renderPaymentHeader()}
                <div className="pm-body">
                  <div className="qr-section">
                    <div className={`qr-box ${!showQR ? "blur" : ""}`}>
                      <div className="qr-placeholder">
                        {showQR ? <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=merchant@bank&am=${finalTotal}`} alt="QR" /> : "QR CODE"}
                      </div>
                      {!showQR && <button className="show-qr-btn" onClick={() => setShowQR(true)}>Show QR Code</button>}
                    </div>
                  </div>
                  <div className="input-group">
                    <label>Pay via UPI ID</label>
                    <input placeholder="vpa@bankname" value={upiId} onChange={(e) => setUpiId(e.target.value)} />
                    <button className="main-btn" disabled={!upiId.includes("@")}onClick={() => alert("Processing...")}>PAY NOW</button>
                    
                  </div>
                </div>
              </div>
            )}

            {/* VIEW: CARD */}
            {paymentView === 'card' && (
              <div className="pm-container">
                {renderPaymentHeader()}
                <div className="pm-body">
                  <p className="section-label">ENTER CARD DETAILS</p>
                  <div className="card-input-container">
                    <input className="full-input" placeholder="Card Number" type="text" maxLength="19" style={{marginBottom: '10px', padding: '12px', width: '100%', border: '1px solid #ddd'}} />
                    <div className="row-inputs" style={{display: 'flex', gap: '10px', marginBottom: '10px'}}>
                      <input placeholder="MM / YY" type="text" maxLength="5" style={{flex: 1, padding: '12px', border: '1px solid #ddd'}} />
                      <input placeholder="CVV" type="password" maxLength="3" style={{flex: 1, padding: '12px', border: '1px solid #ddd'}} />
                    </div>
                    <input className="full-input" placeholder="Card Holder Name" style={{padding: '12px', width: '100%', border: '1px solid #ddd'}} />
                  </div>
                  <div className="secure-info" style={{fontSize: '11px', color: '#666', marginTop: '15px', textAlign: 'center'}}>🔒 Secured via 128-bit encryption</div>
                  <button className="main-btn" onClick={() => alert("Processing...")}>PAY NOW</button>
                </div>
              </div>
            )}

            {/* VIEW: NETBANKING */}
            {paymentView === 'netbanking' && (
              <div className="pm-container">
                {renderPaymentHeader()}
                <div className="pm-body">
                  <p className="section-label">SELECT BANK</p>
                  <div className="list-container">
                    {banks.map((b) => (
                      <div key={b} className={`list-item ${selectedBank === b ? "active" : ""}`} onClick={() => setSelectedBank(b)}>
                        {b} {selectedBank === b && "✓"}
                      </div>
                    ))}
                  </div>
                  {selectedBank && <button className="main-btn" onClick={() => alert("Processing...")}>PROCEED TO BANK</button>}
                </div>
              </div>
            )}

            {/* VIEW: WALLET */}
            {paymentView === 'wallet' && (
              <div className="pm-container">
                {renderPaymentHeader()}
                <div className="pm-body">
                  <p className="section-label">SELECT WALLET</p>
                  <div className="list-container">
                    {wallets.map((w) => (
                      <div key={w} className={`list-item ${selectedWallet === w ? "active" : ""}`} onClick={() => setSelectedWallet(w)}>
                        {w} {selectedWallet === w && "✓"}
                      </div>
                    ))}
                  </div>
                  {selectedWallet && <button className="main-btn">PAY WITH {selectedWallet.toUpperCase()}</button>}
                </div>
              </div>
            )}
            <div style={{ 
  backgroundColor: '#fff9e6', 
  padding: '12px', 
  textAlign: 'center', 
  borderRadius: '8px', 
  marginBottom: '20px',
  fontSize: '14px',
  color: '#856404',
  border: '1px solid #ffeeba',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  fontWeight: '500'
}}>
  <span style={{ fontSize: '18px' }}>⏱️</span>
  <span>Approve payment within <strong>{formatTime(timeLeft)}</strong></span>
</div>
            {/* VIEW: URGENCY */}
            {paymentView === 'urgency' && (
              <div className="urgency-overlay">
                <div className="urgency-modal">
                  <h2 className="user-name">Rajesh</h2>
                  <p className="urgency-sub">Your cart items are selling fast!</p>
                  <div className="stock-alert-box">
                    <div className="box-icon">📦</div>
                    <h3>Few items left</h3>
                    <p>Hurry now and continue shopping</p>
                  </div>
                  <button className="stay-page-btn" onClick={() => setPaymentView('selection')}>STAY ON PAGE</button>
                  <button className="cancel-order-link" onClick={closePayment}>Cancel purchase</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <header className="checkout-header">
        <h1>Tiger Marrón</h1>
      </header>

      <div className="checkout-main">
        <div className="form-section">
          {/* Contact */}
          <div className="section-title">
            Contact
            {/* <button className="signin-link">Sign in</button> */}
            <button className="signin-link" onClick={handleSignIn}>Sign in</button>
          </div>
          <div className="input-group">
            <input type="email" placeholder="Email" className="input-field" />
            <label className="checkbox-label">
              <input type="checkbox" defaultChecked style={{marginRight: '8px'}} />
              Email me with news and offers
            </label>
          </div>

          {/* Delivery */}
          <div className="section-title">Delivery</div>
          <div className="input-group">
            <select className="input-field" defaultValue="">
              <option value="" disabled hidden>India</option>
              {countries.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="row-inputs">
              <input type="text" placeholder="First name (optional)" className="input-field" />
              <input type="text" placeholder="Last name" className="input-field" />
            </div>
            <input type="text" placeholder="Address" className="input-field" />
            <input type="text" placeholder="Apartment, suite, etc. (optional)" className="input-field" />
            <div className="row-inputs">
              <input type="text" placeholder="City" className="input-field" />
              <select className="input-field" defaultValue="">
                <option value="" disabled hidden>State</option>
                {indianStates.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
            </div>
            <input type="text" placeholder="Phone" className="input-field" onChange={(e) => setAddressEntered(e.target.value.length > 9)} />
            <input type="text" placeholder="Pincode" className="input-field" onChange={(e) => setAddressEntered(e.target.value.length > 5)} />
          </div>

          {/* Shipping Method */}
          <div className="section-title">Shipping method</div>
          {!addressEntered ? (
            <div className="info-box">Enter your shipping address to view available shipping methods.</div>
          ) : (
            <div className="shipping-method-box">
              <div className="method-left">● Standard Shipping</div>
              <span className="free-tag">Free</span>
            </div>
          )}

          {/* Payment Section (Redirect Info) */}
          <div className="section-title" style={{marginTop: '30px', marginBottom: '0'}}>Payment</div>
          <p style={{fontSize: '13px', color: '#707070', marginBottom: '15px'}}>All transactions are secure and encrypted.</p>
          
          <div className="payment-container">
            <div className="payment-header">
              <div className="payment-header-left">
                <span>UPI, Cards, Wallets, Netbanking & more - Breeze by Juspay</span>
              </div>
              <div className="payment-icons">
                <img src="https://images.icon-icons.com/2699/PNG/512/upi_logo_icon_169316.png" alt="UPI" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d1/RuPay.svg" alt="RuPay" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GooglePay" />
              </div>
            </div>
            <div className="payment-body">
              <div className="redirect-icon-container">
                <div className="browser-mockup">
                  <div className="dots"><span></span><span></span><span></span></div>
                  <div className="arrow-icon">↗</div>
                </div>
              </div>
              <p>After clicking "Pay now", you will be redirected to complete your purchase securely.</p>
            </div>
          </div>

          {/* Billing Address Toggle */}
          <div className="section-title" style={{marginTop: '30px'}}>Billing address</div>
          <div className="billing-toggle-container" style={{border: '1px solid #d9d9d9', borderRadius: '5px', overflow: 'hidden', marginBottom: '30px'}}>
            <label className={`radio-option ${billingSameAsShipping ? 'active' : ''}`} style={{display: 'flex', padding: '15px', borderBottom: '1px solid #d9d9d9', cursor: 'pointer'}}>
              <input type="radio" name="billing" checked={billingSameAsShipping} onChange={() => setBillingSameAsShipping(true)} />
              <span style={{marginLeft: '10px', fontSize: '14px'}}>Same as shipping address</span>
            </label>
            <label className={`radio-option ${!billingSameAsShipping ? 'active' : ''}`} style={{display: 'flex', padding: '15px', cursor: 'pointer'}}>
              <input type="radio" name="billing" checked={!billingSameAsShipping} onChange={() => setBillingSameAsShipping(false)} />
              <span style={{marginLeft: '10px', fontSize: '14px'}}>Use a different billing address</span>
            </label>
            {!billingSameAsShipping && (
              <div className="different-billing-form" style={{padding: '20px', backgroundColor: '#f9f9f9', borderTop: '1px solid #d9d9d9'}}>
                <select className="input-field" defaultValue=""><option disabled hidden value="">Country</option>{countries.map(c => <option key={c}>{c}</option>)}</select>
                <div className="row-inputs">
                  <input type="text" placeholder="First name" className="input-field" />
                  <input type="text" placeholder="Last name" className="input-field" />
                </div>
                <input type="text" placeholder="Address" className="input-field" />
                <input type="text" placeholder="PIN code" className="input-field" />
              </div>
            )}
          </div>

          {/* Final Actions */}
          <div className="terms-consent-box">
            <label className="checkbox-label" style={{display: 'flex', alignItems: 'center'}}>
              <input type="checkbox" checked={agreedToTerms} onChange={(e) => setAgreedToTerms(e.target.checked)} style={{ marginRight: '10px' }} />
              <span>I have read and agree to the <button type="button" className="inline-link" onClick={() => setActivePolicy('refund')}>Refund Policy</button> and <button type="button" className="inline-link" onClick={() => setActivePolicy('terms')}>Terms of Service</button>.</span>
            </label>
          </div>

          <button className={`pay-now-btn ${!agreedToTerms ? 'btn-disabled' : ''}`} disabled={!agreedToTerms} onClick={handlePayNowClick}>
            Pay now
          </button>

          <footer className="checkout-footer-links">
            <button type="button" className="policy-link" onClick={() => setActivePolicy('refund')}>Refund policy</button>
            <button type="button" className="policy-link" onClick={() => setActivePolicy('terms')}>Terms of service</button>
          </footer>
        </div>

        {/* SUMMARY SECTION */}
        <div className="summary-section">
          <div className="summary-sticky">
            {cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <div className="img-wrapper"><img src={item.img} alt={item.title} /><span className="badge">{item.qty}</span></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '500' }}>{item.title}</div>
                  <div style={{ fontSize: '12px', color: '#707070' }}>{item.color} / {item.personalization}</div>
                </div>
                <div style={{ fontSize: '14px' }}>₹{(parseFloat(item.price.toString().replace(/[^0-9.-]+/g, "")) * item.qty).toLocaleString()}</div>
              </div>
            ))}
            <div className="totals-area">
              <div className="totals-row"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
              <div className="totals-row"><span>Shipping</span><span>{addressEntered ? 'Free' : 'Calculated at next step'}</span></div>
              {appliedCode && <div className="totals-row discount-row"><span>🏷️ {appliedCode}</span><span>- ₹{discountAmount.toLocaleString()}</span></div>}
              <div className="totals-row grand-total"><span>Total</span><span>₹{finalTotal.toLocaleString()}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* POLICY MODALS */}
      {activePolicy && (
        <div className="modal-overlay" onClick={() => setActivePolicy(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{activePolicy === 'refund' ? 'Refund Policy' : 'Terms of Service'}</h3>
              <button className="close-btn" onClick={() => setActivePolicy(null)}>×</button>
            </div>
            <div className="modal-body">
              {activePolicy === 'refund' ? (
                <div className="policy-text">
                  <div className="policy-summary-box">
                    <strong>Quick Summary:</strong>
                    <ul><li>7-day return window.</li><li>Items must be unworn.</li><li>Personalized items non-returnable.</li></ul>
                  </div>
                  <p>Contact <strong>support@tigermarron.com</strong> for return requests.</p>
                </div>
              ) : (
                <div className="policy-text">
                  <p>Governing Terms: These Terms and Conditions govern the customer(s) use of this website.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;