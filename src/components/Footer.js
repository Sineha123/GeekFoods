import React from 'react';
import './Footer.css';

// footer componenet - bottom of the page
// has a text box with some info and then the actual footer links/copyright
function Footer() {
  return (
    <footer className="footer" id="footer">
      {/* info box - the text section above the dark footer bar */}
      <div className="info-box" id="info-box">
        <p className="info-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime minima
          dicta amet, molestiae aliquam incidunt suscipit recusandae labore ratione
          doloremque, architecto et illo minus quo tenetur ducimus, voluptatibus
          repellendus fuga aperiam vel ab! Ipsam corrupti blanditiis dolorum! Officia
          assumenda rem nam, eveniet enim ad inventore laudantium est illum
          voluptatem quis.
        </p>
      </div>

      {/* the dark bottom bar with copyright and links */}
      <div className="footer-bottom" id="footer-bottom">
        <div className="footer-container">
          <div className="footer-brand">
            {/* same logo as navbar */}
            <div className="footer-logo-icon">
              <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="17" stroke="#4361ee" strokeWidth="2" fill="#4361ee" fillOpacity="0.15"/>
                <path d="M15 12L25 18L15 24V12Z" fill="#4361ee"/>
              </svg>
            </div>
            <span className="footer-brand-name">GeekFoods</span>
          </div>

          {/* some footer links - kept it simple */}
          <div className="footer-links">
            <a href="#home" className="footer-link">Home</a>
            <a href="#about" className="footer-link">About</a>
            <a href="#services" className="footer-link">Services</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>

          <p className="copyright-text">
            © 2024 GeekFoods. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
