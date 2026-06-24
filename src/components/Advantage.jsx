import React from "react";
import "./Advantage.css";

const advantages = [
  {
    icon: "/kad1.png",
    text: "India’s widely present pre-school chain",
  },
  {
    icon: "/kad2.png",
    text: "Proven Business Model",
  },
  {
    icon: "/kad3.png",
    text: "Market leader with a strong brand recall and brand lineage of 20+ years",
  },
  {
    icon: "/kad4.png",
    text: "Most awarded pre-school in the category",
  },
  {
    icon: "/kad5.png",
    text: "4 layers of support",
  },
  {
    icon: "/kad6.png",
    text: "Most advanced curriculum",
  },
  {
    icon: "/kad7.png",
    text: "Best-in-class pedagogy",
  },
  {
    icon: "/kad8.png",
    text: "Operational and Academic Support",
  },
  {
    icon: "/kad9.png",
    text: "Training",
  },
  {
    icon: "/kad10.png",
    text: "e-Kidzee",
  },
  {
    icon: "/kad11.png",
    text: "Layout Plan",
  },
  {
    icon: "/kad12.png",
    text: "Project Support",
  },
];

const Advantage = () => {
  return (
    <section className="advantage-section">
      <div className="container">

        <div className="section-title">
          <h2>The Kidzee Advantage</h2>
          <div className="title-divider"></div>
        </div>

        <div className="advantage-grid">
          {advantages.map((item, index) => (
            <div className="advantage-card" key={index}>
              <div className="icon-box">
                <img src={item.icon} alt="" />
              </div>

              <div className="card-text">
                {item.text}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Advantage;