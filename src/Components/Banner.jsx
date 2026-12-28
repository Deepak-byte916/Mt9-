
import React from "react";
import "./Banner.css";

function Banner() {

  const articles = [
    {
      image: "image/blog1.jpg.png",
      title: "Experience the future of MT9 LLP.",
      description: "Power your life with smart, sustainable solutions."
    },
    {
      image: "image/blog2.jpg.png",
      title: "Innovating Solar Solutions for You",
      description: "Smart solar solutions for a sustainable future."
    },
    {
      image: "image/blog3.jpg.png",
      title: "Clean Energy for a Limitless Future.",
      description: "Power a sustainable future with green energy."
    }
  ];

  return (
    <section className="news-section" id="innovation">

      <div className="news-banner">

        {/* Background Image */}
        <img
          className="news-background"
          src="image/news-bg.jpg.png"
          alt="Industrial factory automation"
        />

        <div className="news-overlay"></div>

        {/* Banner Heading */}
        <div className="news-heading">

          <span>✧ BLOGS</span>

          <h2>Latest News & Articles</h2>

        </div>

        {/* Article Cards */}
        <div className="news-cards">

          {articles.map((article, index) => (
            <div className="news-card" key={index}>

              <img
                src={article.image}
                alt={article.title}
              />

              <div className="news-card-content">

                <h3>{article.title}</h3>

                <p>{article.description}</p>

                <a href="#contact">Read More ↗</a>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Banner;
