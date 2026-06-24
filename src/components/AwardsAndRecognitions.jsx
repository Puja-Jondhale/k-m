import React from "react";
import "./AwardsAndRecognitions.css";

const AwardsAndRecognitions = () => {
  const awards = [
    "/aw1.png",
    "/aw2.png",
    "/aw3.png",
    "/aw4.png",
    "/aw5.png",
    "/aw6.png",
    "/aw7.png",
    "/aw8.png",
    "/aw9.png",
  ];

  return (
    <section className="awards-section">
      <div className="awards-container">

        {/* Left Content */}
        <div className="awards-content">
          <h2>
            Awards and <br /> Recognitions
          </h2>

          <div className="awards-line"></div>

          <h4>India's most recognised Pre-school Franchise</h4>

          <div className="year-tabs">
            <span className="active">2025</span>
            <span>2024</span>
            <span>2023</span>
            <span>and Before</span>
          </div>

          <div className="award-text">
            <p>
              Indian Education Award 2025 – Best Pre-school Chain of the year
              2025 - Kidzee
            </p>

            <p>
              Elets World Education Summit 2025 – Preschool Franchisor of the
              Year
            </p>
          </div>
        </div>

        {/* Right Image */}
        <div className="awards-image">
          <img src="/award.jpg" alt="Award Winner" />
        </div>
      </div>

      {/* Bottom Awards */}
      <div className="awards-gallery">
        {awards.map((img, index) => (
          <div className="award-card" key={index}>
            <img src={img} alt={`Award ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default AwardsAndRecognitions;