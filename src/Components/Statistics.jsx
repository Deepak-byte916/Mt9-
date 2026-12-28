
import React from "react";
import "./Statistics.css";

function Statistics() {

  const stats = [
    {
      number: "35+",
      label: "Years of Experience"
    },
    {
      number: "20+",
      label: "Countries Served"
    },
    {
      number: "26K",
      label: "Global Principals"
    },
    {
      number: "1500",
      label: "Customers Served"
    }
  ];

  return (
    <section className="statistics-section" id="statistics">

      <div className="statistics-container">

        {stats.map((item, index) => (
          <div className="stat-card" key={index}>

            <h2>{item.number}</h2>

            <p>{item.label}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Statistics;
