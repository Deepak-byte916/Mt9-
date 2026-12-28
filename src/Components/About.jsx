
import React from "react";
import "./About.css";


const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* Left Side */}
        <div className="about-left">
          <div className="about-label">
            <span>✳</span> ABOUT 
          </div>

          <div className="about-image">
            <img
              src="image/about-engineer.jpg.png"
              alt="Industrial automation engineer"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="about-right">

          <h1 className="about-heading">
            <span>MT9 Automation LLP: Your Premier</span>
            <span className="gray-text">
              Distributor for Fluidic Parameters
              Measuring Instruments in Mumbai.
            </span>
          </h1>

          <div className="about-title">
            <h3>About MT9</h3>
            <a href="#about" className="about-arrow">
              ↗
            </a>
          </div>

          <div className="about-cards">

            {/* Mission Card */}
            <div className="about-card">
              <div className="card-icon">✳</div>
              <h3>Mission</h3>
              <p>
                Renewable energy produces little or no
                carbon emissions, helping to reduce global
                warming and air pollution.
              </p>
            </div>

            {/* Vision Card */}
            <div className="about-card">
              <div className="card-icon">✳</div>
              <h3>Vision</h3>
              <p>
                Investments in renewable energy spur the
                development of more efficient and cheaper
                technologies.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
