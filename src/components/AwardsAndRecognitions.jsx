import React, { useState } from "react";
import "./AwardsAndRecognitions.css";

const AwardsAndRecognitions = () => {
  const [activeYear, setActiveYear] = useState("2025");

  const awardsData = {
    "2025": [
      "Indian Education Award 2025 – Best Pre-school Chain of the year 2025 - Kidzee",
      "Elets World Education Summit 2025 – Preschool Franchisor of the Year",
    ],
    "2024": [
      "Economic Times Best Brands 2024 - Kidzee",
      "Frost & Sullivan India Educational Excellence Award 2024",
    ],
    "2023": [
      "ASSOCHAM Education Excellence Awards 2023",
      "ABP News Brand Excellence Award 2023",
    ],
    "and Before": [
      "Multiple awards for excellence in early childhood education since inception.",
      "Most Trusted Brand by The Brand Trust Report.",
    ],
  };

  const galleryImages = [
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
          <h2 className="animate-fade-in">
            Awards and <br /> Recognitions
          </h2>

          <div className="awards-line anim-expand"></div>

          <h4>India's most recognised Pre-school Franchise</h4>

          <div className="year-tabs">
            {Object.keys(awardsData).map((year) => (
              <span
                key={year}
                className={activeYear === year ? "active" : ""}
                onClick={() => setActiveYear(year)}
              >
                {year}
              </span>
            ))}
          </div>

          <div className="award-text animate-slide-up" key={activeYear}>
            {awardsData[activeYear].map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="awards-image">
          <img src="/award.jpg" alt="Award Winner" className="floating" />
        </div>
      </div>

      {/* Bottom Awards */}
      <div className="awards-gallery">
        {galleryImages.map((img, index) => (
          <div className="award-card" key={index}>
            <img src={img} alt={`Award ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default AwardsAndRecognitions;