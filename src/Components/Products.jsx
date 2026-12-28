
import React from "react";
import "./Products.css";

function Products() {

  const products = [
    {
      image: "image/product1.jpg.png",
      category: "PRESSURE",
      name: "Pressure Transmitters"
    },
    {
      image: "image/product2.jpg.png",
      category: "PRESSURE",
      name: "Pressure Switches"
    },
    {
      image: "image/product3.jpg.png",
      category: "PRESSURE",
      name: "Differential Pressure Transmitters"
    },
    {
      image: "image/product4.jpg.png",
      category: "PRESSURE",
      name: "Pressure Transmitters"
    }
  ];

  return (
    <section className="products-section" id="products">

      <div className="products-container">

        {/* Heading */}

        <div className="products-heading">

          <div>
            <span className="section-label">
              ✧ PRODUCTS
            </span>

            <h2>Our Products</h2>
          </div>

          <a href="#all-products" className="view-all-btn">
            ↗ View All Products
          </a>

        </div>

        {/* Product Cards */}

        <div className="products-grid">

          {products.map((product, index) => (
            <div className="product-card" key={index}>

              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <div className="product-info">

                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <a href="#contact" className="product-link">
                  <span>↗</span>
                  View Product
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Products;
