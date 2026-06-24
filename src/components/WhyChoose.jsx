import React from "react";
import "./WhyChoose.css";

const features = [
  {
    image: "/kidzee5.jpg",
    title: "Holistic Learning",
    text: "Fostering all-round development through a balanced blend of academics, play, and life skills.",
  },
  {
    image: "/kidzee6.jpg",
    title: "Expert Educators",
    text: "Skilled teachers dedicated to nurturing every child's unique potential.",
  },
  {
    image: "/kidzee7.jpg",
    title: "Safe and Secure",
    text: "A protected, child-friendly environment ensuring safety and peace of mind.",
  },
  {
    image: "/kidzee8.jpg",
    title: "Innovative Learning",
    text: "Engaging, modern teaching methods that make learning fun and impactful.",
  },
];

const WhyChoose = () => {
  return (
    <section className="why-section">

      <div className="why-container">

        <h2 className="why-title">
          Why Choose Kidzee Preschool?
        </h2>

        <p className="why-subtitle">
          Kidzee Preschool is your experienced trusted partner in providing
          exceptional early education for your child. Here's why Kidzee stands
          out as the preferred choice for parents seeking the best for their
          little ones.
        </p>

        <div className="why-cards">

          {features.map((item, index) => (
            <div className="why-card" key={index}>

              <div className="image-wrapper">
                <img src={item.image} alt={item.title} />
              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyChoose;