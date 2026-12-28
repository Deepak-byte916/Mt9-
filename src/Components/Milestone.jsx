
import React from "react";
import "./Milestone.css";

function Milestone() {

  const milestones = [
    {
      year: "1999",
      title: "The Beginning",
      description: "The journey of innovation and industrial excellence begins."
    },
    {
      year: "2003",
      title: "Expanding Horizons",
      description: "Expanding our solutions to serve more industrial applications."
    },
    {
      year: "2012",
      title: "Growing Stronger",
      description: "Introducing advanced technology and reliable automation solutions."
    },
    {
      year: "2020",
      title: "Moving Forward",
      description: "Strengthening our presence with innovative product solutions."
    },
    {
      year: "2025",
      title: "Future Vision",
      description: "Continuing our journey towards smarter industrial automation."
    }
  ];

  return (
    <section className="milestone-section" id="milestones">

      <div className="milestone-container">

        {/* LEFT CONTENT */}

        <div className="milestone-content">

          <span className="milestone-label">
            ✧ MILESTONE
          </span>

          <h2>
            Journey So <span>Far</span>
          </h2>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor magna aliqua.
          </p>

        </div>

        {/* RIGHT TIMELINE */}

        <div className="timeline">

          <div className="timeline-line"></div>

          {milestones.map((item, index) => (
            <div
              className={`timeline-item timeline-item-${index + 1}`}
              key={item.year}
            >

              <div className="timeline-year">
                {item.year}
              </div>

              <div className="timeline-card">

                <h3>{item.year}</h3>

                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Milestone;
