import { useState } from "react";
import "../styles/Sidebar.css";

export default function Sidebar({ inStock, setInStock, price, setPrice, sortBy, setSortBy }) {
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isSortOpen, setIsSortOpen] = useState(true);

  return (
    <aside className="sidebar">
      {/* --- SORT BY SECTION --- */}
      <div className="filter-section">
        <button className="filter-dropdown-head" onClick={() => setIsSortOpen(!isSortOpen)}>
          <span>SORT BY</span>
          <span className={`arrow ${isSortOpen ? "up" : "down"}`}>▼</span>
        </button>
        {isSortOpen && (
          <div className="filter-content">
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="a-z">Alphabetically, A-Z</option>
              <option value="z-a">Alphabetically, Z-A</option>
              <option value="low-high">Price, Low to High</option>
              <option value="high-low">Price, High to Low</option>
            </select>
          </div>
        )}
      </div>

      <hr className="divider" />

      {/* --- AVAILABILITY SECTION --- */}
      <div className="filter-section">
        <button className="filter-dropdown-head" onClick={() => setIsAvailabilityOpen(!isAvailabilityOpen)}>
          <span>AVAILABILITY</span>
          <span className={`arrow ${isAvailabilityOpen ? "up" : "down"}`}>▼</span>
        </button>

        {isAvailabilityOpen && (
          <div className="filter-content animate-slide">
            <button className="switch-container" onClick={() => setInStock(!inStock)} type="button">
              <div className="toggle" style={{ backgroundColor: inStock ? "#a32a1d" : "#dfdfdf" }}>
                <div className="toggle-knob" style={{ transform: inStock ? "translateX(18px)" : "translateX(0)" }}></div>
              </div>
              <span className="label-text">In stock only</span>
            </button>
          </div>
        )}
      </div>

      <hr className="divider" />

      {/* --- PRICE SECTION --- */}
      <div className="filter-section">
        <button className="filter-dropdown-head" onClick={() => setIsPriceOpen(!isPriceOpen)}>
          <span>PRICE</span>
          <span className={`arrow ${isPriceOpen ? "up" : "down"}`}>▼</span>
        </button>

        {isPriceOpen && (
          <div className="filter-content animate-slide">
            <input
              type="range"
              min="0"
              max="16000"
              step="100"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="price-slider"
            />
            <div className="price-inputs">
              <div className="price-box">₹ 0</div>
              <span className="separator">to</span>
              <div className="price-box">₹ {price.toLocaleString("en-IN")}</div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}