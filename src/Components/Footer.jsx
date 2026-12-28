
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        {/* Top navigation */}
        <div className="footer-top">
          <div className="footer-logo">
            <span>MT9</span>
            <small>Automation</small>
          </div>

          <nav className="footer-nav">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#product">Product</a>
            <a href="#principles">Our Principles</a>
            <a href="#blogs">Blogs</a>
          </nav>
        </div>

        <div className="footer-divider" />

        {/* Footer content */}
        <div className="footer-content">

          <div className="footer-company">
            <h2>MT9 Automation LLP</h2>

            <p>
              Mach Tech Engineering Company is a
              <br />
              representative of reputed global manufacturers
              <br />
              in field of Fluidic measuring instruments.
            </p>

            <div className="social-links">
              <a href="#facebook">f</a>
              <a href="#linkedin">in</a>
              <a href="#twitter">X</a>
              
              
            </div>

            <span className="copyright">
              ©2026 MT9 - Copyright
            </span>
          </div>

          <div className="footer-details">
            <div className="detail-item">
              <span className="detail-heading">LOCATION</span>
              <p>
                4140 Parker Rd, Allentown,
                <br />
                New Mexico 31134
              </p>
            </div>

            <div className="detail-item">
              <span className="detail-heading">CONTACT US</span>
              <p>+088 1846 5655</p>
            </div>

            <div className="detail-item">
              <span className="detail-heading">CONTACT</span>
              <p>+001 2456 5689</p>
            </div>

            <div className="detail-item">
              <span className="detail-heading">EMAIL</span>
              <p>hello@owen.com</p>
            </div>
          </div>

        </div>

        <div className="footer-divider bottom-divider" />

        {/* Back to top */}
        <a
          href="#footer"
          className="back-to-top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({
              top: 0,
              behavior: "smooth"
            });
          }}
        >
          <span>/ Back to top</span>
          <span>↑</span>
        </a>

      </div>
    </footer>
  );
};

export default Footer;
