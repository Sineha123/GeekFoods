import React from 'react';
import './Hero.css';
import heroBg from '../assets/hero-bg.png';

// hero section - the big banner with background image and text overlay
// this is the first thing users see after the navbar
function Hero() {
  return (
    <section className="hero" id="hero-section">
      {/* background image with dark overlay on top of it */}
      <div className="hero-background">
        <img src={heroBg} alt="restaurant background" className="hero-bg-img" />
        <div className="hero-overlay"></div>
      </div>

      {/* the text content that sits on top of the bg image */}
      <div className="hero-content">
        <h1 className="hero-title">
          Let us find your
          <br />
          <span className="highlight-text">Forever Food.</span>
        </h1>
        <p className="hero-subtitle">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nesciunt illo
          tenetur fuga ducimus numquam ea!
        </p>

        {/* two buttons - search now (filled) and know more (outlined) */}
        <div className="hero-buttons">
          <button className="search-btn" id="search-now-btn">Search Now</button>
          <button className="know-more-btn" id="know-more-btn">Know more</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
