import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import "../styles/Success.css";


const Success = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderData } = location.state || { orderData: { id: "TM-" + Math.floor(Math.random() * 100000), total: 0 } };

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">
          <div className="check-mark">L</div>
        </div>
        
        <h1 className="success-title">Order Placed!</h1>
        <p className="success-subtitle">Thank you for shopping with Tiger Marrón.</p>
        
        <div className="order-info-box">
          <div className="info-row">
            <span>Order Number:</span>
            <strong>{orderData.id}</strong>
          </div>
          <div className="info-row">
            <span>Amount Paid:</span>
            <strong>₹{orderData.total.toLocaleString()}</strong>
          </div>
          <div className="info-row">
            <span>Status:</span>
            <span className="status-pill">Processing</span>
          </div>
        </div>

        <p className="confirmation-msg">
          A confirmation email has been sent to your inbox with the tracking details.
        </p>

        <div className="success-actions">
          <button className="continue-btn" onClick={() => navigate('/')}>
            CONTINUE SHOPPING
          </button>
          <button className="track-btn" onClick={() => alert("Tracking will be available in 24 hours.")}>
            TRACK ORDER
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;