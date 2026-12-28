import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          <span>MT9</span>
          <small>AUTOMATION</small>
        </a>

        {/* Navigation */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About  </a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#principles" onClick={closeMenu}>Milestones</a>
          <a href="#innovation" onClick={closeMenu}>Blogs</a>

          <a
            href="#contact"
            className="mobile-contact"
            onClick={closeMenu}
          >
            Contact Us ↗
          </a>

        </nav>

        {/* Desktop Contact Button */}
        <a href="#contact" className="nav-button">
          Contact Us ↗
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
