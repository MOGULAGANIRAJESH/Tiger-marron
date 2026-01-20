import React, { useState, useEffect } from "react";
import "../styles/PaymentFlow.css";

export default function PaymentFlow() {
  const [view, setView] = useState("selection");
  const [showQR, setShowQR] = useState(false);
  const [upiId, setUpiId] = useState("");
  const [timer, setTimer] = useState(596);
  const [selectedBank, setSelectedBank] = useState(null);
  const [selectedWallet, setSelectedWallet] = useState(null);

  const banks = ["Airtel Payments Bank", "HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Canara Bank"];
  const wallets = ["Paytm", "PhonePe", "Amazon Pay", "Mobikwik"];

  useEffect(() => {
    let interval;
    if (view === "upi" && showQR && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [view, showQR, timer]);

  useEffect(() => {
    if (view !== "upi") {
      setShowQR(false);
      setTimer(596);
      setUpiId("");
    }
  }, [view]);

  const formatTime = (s) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="pm-container">
      <header className="pm-header">
        <button className="back-btn" onClick={() => setView("selection")}>
          {view !== "selection" ? "←" : ""}
        </button>
        <div className="header-info">
          <span className="brand">TIGER MARRÓN</span>
          <span className="amount">₹5,400</span>
          {view === "card" && (
         <button className="main-btn">PAY ₹{totalAmount?.toLocaleString()}</button>
      )}
        </div>
      </header>

      {/* --- METHOD SELECTION --- */}
      {view === "selection" && (
        <div className="pm-body">
          <p className="section-label">PAYMENT METHODS</p>
          <div className="pm-row" onClick={() => setView("upi")}>
            <span className="icon">⚡</span> UPI (Google Pay, PhonePe, QR)
          </div>
          <div className="pm-row" onClick={() => setView("card")}>
            <span className="icon">💳</span> Card (Debit/Credit)
          </div>
          <div className="pm-row" onClick={() => setView("netbanking")}>
            <span className="icon">🏦</span> Netbanking
          </div>
          <div className="pm-row" onClick={() => setView("wallet")}>
            <span className="icon">👛</span> Wallet (Paytm, Amazon Pay)
          </div>
        </div>
      )}

      {/* --- UPI VIEW --- */}
      {view === "upi" && (
        <div className="pm-body">
          <div className="qr-section">
            <div className={`qr-box ${!showQR ? "blur" : ""}`}>
               {/* Replace with your QR logic/image */}
               <div className="qr-placeholder">QR CODE</div>
              {!showQR && (
                <button className="show-qr-btn" onClick={() => setShowQR(true)}>
                  Show QR Code
                </button>
              )}
            </div>
            {showQR && <p className="timer">Expires in {formatTime(timer)}</p>}
          </div>

          <div className="input-group">
            <label>Pay via UPI ID</label>
            <input
              placeholder="vpa@bankname"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
            <button className="main-btn" disabled={!upiId.includes("@")} onClick={() => alert("Processing Payment...")}>
            PAY NOW
          </button>
          </div>
        </div>
      )}

      {/* --- CARD VIEW --- */}
      {view === "card" && (
        <div className="pm-body">
          <p className="section-label">ENTER CARD DETAILS</p>
          <div className="card-input-container">
            <input className="full-input" placeholder="Card Number" type="text" maxLength="19" />
            <div className="row-inputs">
              <input placeholder="MM / YY" type="text" maxLength="5" />
              <input placeholder="CVV" type="password" maxLength="3" />
            </div>
            <input className="full-input" placeholder="Card Holder Name" />
          </div>
          
          <div className="secure-info">🔒 Your card details are secured via 128-bit encryption</div>
          
          <button className="main-btn" onClick={() => alert("Processing Payment...")}>
            PAY ₹{totalAmount?.toLocaleString()}
          </button>
        </div>
      )}

      {/* --- NETBANKING VIEW --- */}
      {view === "netbanking" && (
        <div className="pm-body">
          <p className="section-label">Select Bank</p>
          <div className="list-container">
            {banks.map((b) => (
              <div
                key={b}
                className={`list-item ${selectedBank === b ? "active" : ""}`}
                onClick={() => setSelectedBank(b)}
              >
                {b} {selectedBank === b && "✓"}
              </div>
            ))}
          </div>
          {selectedBank && <button className="main-btn">PROCEED TO BANK</button>}
        </div>
      )}

      {/* --- WALLET VIEW --- */}
      {view === "wallet" && (
        <div className="pm-body">
          <p className="section-label">Select Wallet</p>
          <div className="list-container">
            {wallets.map((w) => (
              <div
                key={w}
                className={`list-item ${selectedWallet === w ? "active" : ""}`}
                onClick={() => setSelectedWallet(w)}
              >
                {w} {selectedWallet === w && "✓"}
              </div>
            ))}
          </div>
          {selectedWallet && <button className="main-btn">PAY WITH {selectedWallet.toUpperCase()}</button>}
        </div>
      )}
    </div>
  );
}