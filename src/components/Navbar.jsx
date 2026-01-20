import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import tigerLogo from "../assets/logo.png";

const Navbar = ({ cartCount, onCartClick, onLogoClick }) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // State for Search
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const menu = {
    BAGS: ["Totes", "Handbags", "Crossbody", "Mini Bags", "Laptop Bags", "Backpacks", "Duffle Bags", "Luggage Bags"],
    ACCESSORIES: ["Jewellery", "Wallets", "Card Holder", "Passport Holder", "Diaries", "Belts", "Charms", "Laptop Sleeve", "Keychains"]
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  // Close search on scroll or click outside
  useEffect(() => {
    const handleScroll = () => setIsSearchOpen(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => setActiveMenu(null);
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
      <nav className="navbar">
        {/* 1. TOP PROMO BAR */}
        <div className="promo-bar">USE LEGEND10 CODE TO GET 10% OFF</div>
        
        {/* 2. MAIN TOP SECTION (Logo & Icons) */}
        <div className="nav-top">
          {/* Hamburger Icon for Mobile */}
          <div 
            className={`menu-toggle ${isMobileMenuOpen ? 'active' : ''}`} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>

          {/* BRAND LOGO */}
          <div className="brand-container" onClick={onLogoClick} style={{cursor: 'pointer'}}>
            <h1 className="brand">
              TIGER
              <img
                src={tigerLogo}
                alt="Tiger Marrón"
                className="brand-logo-img"
              />
              MARRÓN
            </h1>
          </div>

          {/* ICONS */}
          <div className="navbar-icons">
            <span 
              onClick={() => {
                onLogoClick(); 
                navigate("/login");
              }} 
              style={{ cursor: 'pointer' }}
              title="Login / Account"
            >
              👤
            </span>
            {/* SEARCH ICON TOGGLE */}
            <span onClick={() => setIsSearchOpen(!isSearchOpen)} title="Search" style={{ cursor: 'pointer' }}>
              {isSearchOpen ? "✕" : "🔍"}
            </span>
            <span onClick={onCartClick} className="cart-icon-wrapper" style={{cursor: 'pointer'}}>
              🛒
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </span>
          </div>
        </div> {/* End of nav-top */}

        {/* EXPANDABLE SEARCH BAR */}
        <div className={`search-overlay ${isSearchOpen ? "open" : ""}`}>
          <form onSubmit={handleSearch} className="search-form">
            <input 
              type="text" 
              placeholder="Search for bags, wallets, accessories..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus={isSearchOpen}
            />
            <button type="submit">SEARCH</button>
          </form>
        </div>

        {/* 3. MENU BAR - Visibility controlled by isMobileMenuOpen */}
        <div className={`menu-bar ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
          <ul className={`menu-list`}>
            <li 
              className="sale" 
              onClick={() => {
                onLogoClick(); 
                navigate("/"); 
                setIsMobileMenuOpen(false); // Closes menu on click
              }} 
              style={{ cursor: 'pointer' }}
            >
              SALE
            </li>
            <li>MARTINGALE COLLECTION</li>
            <li>FESTIVE</li>

            {/* BAGS DROPDOWN */}
            <li
              className="menu-item"
              onMouseEnter={() => setActiveMenu("BAGS")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              BAGS
              {activeMenu === "BAGS" && (
                <div className="dropdown-vertical">
                  <div className="dropdown-content">
                    <ul>
                      {menu.BAGS.map((item) => (
                        <li key={item} onClick={() => { navigate(`/category/${item.toLowerCase()}`); setIsMobileMenuOpen(false); }}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>

            {/* ACCESSORIES DROPDOWN */}
            <li
              className="menu-item"
              onMouseEnter={() => setActiveMenu("ACCESSORIES")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              ACCESSORIES
              {activeMenu === "ACCESSORIES" && (
                <div className="dropdown-vertical">
                   <div className="dropdown-content">
                    <ul>
                      {menu.ACCESSORIES.map((item) => (
                        <li key={item} onClick={() => { navigate(`/category/${item.toLowerCase()}`); setIsMobileMenuOpen(false); }}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>

            <li>CORPORATE GIFTS</li>
            <li onClick={() => { navigate("/"); setIsMobileMenuOpen(false); }}>HOME</li>
          </ul>
        </div> {/* End of menu-bar */}
      </nav>
    </>
  );
};

export default Navbar;