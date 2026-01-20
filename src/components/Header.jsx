import React, { useState } from 'react';
import '../styles/Header.css';

const Header = ({ onSortChange, onViewChange }) => {
  // Local state to handle the "active" button look
  const [currentView, setCurrentView] = useState('grid');

  const handleViewToggle = (view) => {
    setCurrentView(view);
    onViewChange(view); // Sends 'grid' or 'list' to the parent component
  };

  return (
    <header className="hero-header">
      <div className="hero-banner">
        <div className="breadcrumb">HOME / SHOP / UPTO 40% OFF</div>
        <h2 className="hero-title">UPTO 40% OFF</h2>
      </div>

      <div className="controls-container">
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${currentView === 'list' ? 'active' : ''}`} 
            onClick={() => handleViewToggle('list')}
            aria-label="List View"
          >
            ▤
          </button>
          <button 
            className={`toggle-btn ${currentView === 'grid' ? 'active' : ''}`} 
            onClick={() => handleViewToggle('grid')}
            aria-label="Grid View"
          >
            ▦
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;