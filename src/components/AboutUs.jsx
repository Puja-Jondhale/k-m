import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <section className="about-us">
      <div className="about-container">

        {/* Left Image */}
        <div className="about-image">
          <img src="/kidzee_school_img.png" alt="Kidzee Preschool" />
        </div>

        {/* Right Content */}
        <div className="about-content">
          <h2>About Us</h2>

          <div className="title-line">
            <span></span>
          </div>

          <h4>Kidzee – India’s widely present Pre-school chain</h4>

          <p>
            Kidzee is India’s widely present pre-school chain, with a strong
            presence across Nepal as well, backed by Zee Learn Limited. With
            over 20+ years of expertise in early childhood education, Kidzee
            has nurtured 1.5 million+ children and set industry benchmarks in
            pre-school education.
          </p>

          <p>
            Our Kidzee franchise partners benefit from our unique PÉNTEMiND
            pedagogy, structured curriculum, and expertly designed teaching
            methodologies. From selecting prescribed books and play-based
            learning activities to structured teacher training programs, we
            ensure a seamless and enriching educational experience.
          </p>
        </div>
      </div>

      {/* Decorative Icons */}
      <div className="shape ruler">📏</div>
      <div className="shape bag">🎒</div>
      <div className="shape apple">🍎</div>
    </section>
  );
};

export default AboutUs;