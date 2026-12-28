
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <span className="hero-tag">
            INDUSTRIAL AUTOMATION SOLUTIONS
          </span>

          <h1>
            Precision Instruments
            <br />
            for every <span>process.</span>
          </h1>

          <p>
            Delivering reliable and innovative automation
            solutions for industries. We help businesses
            achieve precision, efficiency and better performance.
          </p>

          <div className="hero-buttons">
            <a href="#products" className="hero-btn primary-btn">
              Explore Products ↗
            </a>

            <a href="#about" className="hero-btn secondary-btn">
              Know More
            </a>
          </div>

          <div className="hero-note">
            <span className="hero-dot"></span>
            HIGH ON FEATURES - LOW ON COST
          </div>

        </div>

        {/* Right Image */}
        <div className="hero-image">

          <div className="hero-image-bg"></div>

          <img
            src="image/hero-instruments.jpg.png"
            alt="Industrial automation equipment"
          />

          

        </div>

      </div>
    </section>
  );
}

export default Hero;
