
import React from "react";
import "./Principles.css";
import Products from "./Products";

function Principles() {

  const brands = [
    { name: "Orion", image: "image/logo1.png.png" },
    { name: "Setra", image: "image/logo2.png.jpg" },
    { name: "West", image: "image/logo3.png.jpg" },
    { name: "Bacards", image: "image/logo4.png.png" },
    { name: "Gems", image: "image/logo5.png.png" },
    { name: "E+E", image: "image/logo6.png.jpg" },
    { name: "Orion", image: "image/logo7.png.png" },
    { name: "Setra", image: "image/logo8.png.jpg" }
  ];

  return (
    <section className="showcase-section" id="principles">

      {/* PRINCIPLES */}

      <div className="principles-container">

        <div className="brand-curve">

          {brands.map((brand, index) => (
            <div className="brand-circle" key={index}>
              <img
                src={brand.image}
                alt={brand.name}
              />
            </div>
          ))}

        </div>

        <div className="principles-title">

          <span className="section-label">
            ✧ PRINCIPLES
          </span>

          <h2>Meet Our Principles</h2>

        </div>

      </div>

      {/* PRODUCTS */}

      <Products />

    </section>
  );
}

export default Principles;
