import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductDetail = ({ product, onBack, onAddToCart }) => {
  const navigate = useNavigate();
  
  // --- STATE MANAGEMENT ---
  const [qty, setQty] = useState(1);
  const [personalization, setPersonalization] = useState('No');
  const [activeTab, setActiveTab] = useState('description');
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  
  // Gallery State: Uses product.image or product.img as fallback
  const [activeImage, setActiveImage] = useState(product?.image || product?.img);
  
  const fileInputRef = useRef(null);

  // Sync active image if the product object changes
  useEffect(() => {
    if (product) {
      setActiveImage(product.image || product.img);
    }
  }, [product]);

  const tabs = [
    { id: 'description', title: 'Description' },
    { id: 'shipping', title: 'Shipping & Delivery' },
    { id: 'returns', title: 'Returns' }
  ];

  // --- HANDLERS ---
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    return parseFloat(priceStr.toString().replace(/[^0-9.-]+/g, ""));
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    const newFiles = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      url: URL.createObjectURL(file),
      type: file.type
    }));
    setUploadedFiles([...uploadedFiles, ...newFiles]);
  };

  const removeFile = (id) => {
    setUploadedFiles(uploadedFiles.filter(f => f.id !== id));
  };

  const handleAddToCart = () => {
    const cartItem = {
      id: product.id || Date.now(),
      title: product.title,
      price: product.price,
      img: product.img,
      qty: qty,
      personalization: personalization,
      color: product.color || 'Beige'
    };
    onAddToCart(cartItem);
  };

  const handleBuyItNow = () => {
    const itemPrice = parsePrice(product.price);
    const total = itemPrice * qty;

    navigate('/checkout', {
      state: {
        cartItems: [{
          title: product.title,
          price: product.price,
          qty: qty,
          img: product.img,
          personalization: personalization,
          color: product.color || 'Beige'
        }],
        subtotal: total,
        discountAmount: 0,
        finalTotal: total
      }
    });
  };

  if (!product) return null;

  return (
    <div className="product-detail-view">
      <button className="back-to-shop" onClick={onBack}>← BACK TO COLLECTION</button>

      <div className="details-page">
        {/* LEFT IMAGE SECTION */}
        <div className="details-image">
          <div className="main-image-container">
            <img src={activeImage} alt={product.title} className="main-img" />
          </div>

          <div className="thumbnail-row">
            {[product.image || product.img, ...(product.images || [])].map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`View ${index}`}
                className={`thumb ${activeImage === img ? "active" : ""}`}
                onClick={() => setActiveImage(img)}
              />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: INFO */}
        <div className="detail-info">
          <span className="save-label">SAVE {product.discount}%</span>
          <h1 className="detail-title"><b>{product.title}</b></h1>

          <div className="detail-prices">
            <span className="old-price">MRP {product.mrp}</span>
            <span className="new-price">{product.price}</span>
          </div>
          <p className="tax-text">(Inclusive of all taxes)</p>

          <div className="offer-box">
            <p><strong>Best Price ₹ 5,130</strong></p>
            <p>Flat ₹200 Discount on Selected Products <span className="code-tag">FLAT200</span></p>
            <p>Get 5% off on your first order. <span className="code-tag">SAVE5</span></p>
            <p className="offer-instruction">Scroll Down and Add to Cart to Avail Above Offers</p>
          </div>

          <div className="color-section">
            <p>Color: <strong>{product.color || 'Beige'}</strong></p>
            <div className="color-swatch-container">
              <div className="color-swatch beige active"></div>
            </div>
          </div>

          <div className="qty-section-detail">
            <p className="section-subtitle">QUANTITY</p>
            <div className="qty-picker">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>

          <div className="personalization-description">
            <p>
              Personalise your favourite Tiger Marrón products with your initials. 
              Our customisation services ensure what's yours feels like you.
            </p>
            <button className="share-btn" onClick={() => {
              if (navigator.share) {
                navigator.share({ title: product.title, url: window.location.href });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert("Link copied!");
              }
            }}>
              <span className="share-icon">SHARE 🔗</span>
            </button>
          </div>

          <div className="personalization-box">
            <p className="section-subtitle">PERSONALIZE TAG NAME</p>
            <div className="radio-group">
              {['Gold ₹ 300', 'Silver ₹ 300', 'Plain ₹ 300', 'No'].map((option) => (
                <label key={option} className={`radio-label ${personalization === option ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    name="personalize" 
                    value={option} 
                    checked={personalization === option}
                    onChange={(e) => setPersonalization(e.target.value)}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>

          <button className="add-cart-btn" onClick={handleAddToCart}>ADD TO CART</button>
          <div className="purchase-actions">
            <button className="buy-now-btn" onClick={handleBuyItNow}>BUY IT NOW</button>
          </div>

          <div className="detail-accordions">
            {tabs.map((tab) => (
              <div key={tab.id} className="accordion-item">
                <button 
                  className={`accordion-header ${activeTab === tab.id ? 'open' : ''}`}
                  onClick={() => setActiveTab(activeTab === tab.id ? '' : tab.id)}
                >
                  {tab.title} <span>{activeTab === tab.id ? '-' : '+'}</span>
                </button>
                {activeTab === tab.id && (
                  <div className="accordion-content">
                    {tab.id === 'description' && (
                      <div className="desc-text">
                        <p><strong>Dimension:</strong> 19cm x 17cm x 4cm</p>
                        <p>Inspired by the elegance of the magnolia flower, this bag is the epitome of sophistication...</p>
                        <p><strong>Country of Origin:</strong> India</p>
                      </div>
                    )}
                    {tab.id === 'shipping' && <p>Shipping / delivery time starts from receipt of payment...</p>}
                    {tab.id === 'returns' && <p>Products can be returned or exchanged within two days of receipt...</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REVIEWS SECTION */}
      <div className="review-container">
        <h2 className="review-main-title">Customer Reviews</h2>
        <div className="review-header">
          <div className="stars-summary">
            <div className="stars-row">
              {[1, 2, 3, 4, 5].map((s) => <span key={s} className="star-icon empty">☆</span>)}
            </div>
            <p>Be the first to write a review</p>
          </div>
          <button className={showForm ? "btn-cancel-top" : "btn-write-review"} onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel review" : "Write a review"}
          </button>
        </div>

        {showForm && (
          <div className="review-form-box">
            <h3>Write a review</h3>
            <div className="form-group center">
              <label>Rating</label>
              <div className="stars-input">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className={`star-clickable ${rating >= s ? 'filled' : ''}`} onClick={() => setRating(s)}>
                    {rating >= s ? '★' : '☆'}
                  </span>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Review Title</label>
              <input type="text" placeholder="Give your review a title" />
            </div>
            <div className="form-group">
              <label>Review content</label>
              <textarea rows="4" placeholder="Start writing here..."></textarea>
            </div>
            <div className="form-group center">
              <label>Picture/Video (optional)</label>
              <div className="upload-flex-container">
                <div className="upload-box" onClick={() => fileInputRef.current.click()}>
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple hidden accept="image/*,video/*" />
                  <span className="upload-icon">↑</span>
                </div>
                {uploadedFiles.map((fileObj) => (
                  <div key={fileObj.id} className="preview-item">
                    {fileObj.type.startsWith('video') ? <video src={fileObj.url} /> : <img src={fileObj.url} alt="preview" />}
                    <button className="remove-file-btn" onClick={() => removeFile(fileObj.id)}>✕</button>
                  </div>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Display name</label>
              <input type="text" placeholder="John Smith" />
            </div>
            <div className="form-group">
              <label>Email address</label>
              <input type="email" placeholder="email@example.com" />
            </div>
            <div className="form-actions">
              <button className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn-primary">Submit Review</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;