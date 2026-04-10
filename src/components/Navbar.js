import React from 'react';
import './Navbar.css';

// navbar componenet for the geekfoods website
// has logo on left side and get started button + hamburger menu on right
function Navbar() {
  return (
    <nav className="navbar" id="navbar">
      <div className="navbar-container">
        {/* left side - logo icon and brand name */}
        <div className="navbar-brand">
          {/* using svg for the logo icon - its like a play button in a circle */}
          <div className="logo-icon">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="17" stroke="#4361ee" strokeWidth="2" fill="#4361ee" fillOpacity="0.15"/>
              <path d="M15 12L25 18L15 24V12Z" fill="#4361ee"/>
            </svg>
          </div>
          <span className="brand-name">GeekFoods</span>
        </div>

        {/* right side - button and hamburger */}
        <div className="navbar-right">
          <button className="get-started-btn" id="get-started-btn">
            Get started
          </button>
          {/* hamburger menu icon - just using spans for the 3 lines */}
          <div className="hamburger-menu" id="hamburger-menu">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
