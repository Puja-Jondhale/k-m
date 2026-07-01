import React from "react";
import "./KidzeeAdvantages.css";
const KidzeeAdvantages = () => {
    return(
        <>
         <section className="kidzee-advantage-section">

          <img
            src="/bag_img.png"
            alt=""
            className="advantage-icon bag-icon"
          />

          <img
            src="/chocolate_img.png"
            alt=""
            className="advantage-icon candy-icon"
          />

          <div className="advantage-container">

            <h2 className="advantage-title">
              "Ranked amongst the top 100 franchise opportunities by Franchise India
              for 2022, we are the experts in Early Childhood Care and Education.
            </h2>

            <h3 className="advantage-subtitle">
              We encourage, educate, and equip today's children to be tomorrow's
              leaders.
            </h3>

            <h4 className="advantage-heading">
              The Golden Five-Point Kidzee Edges:
            </h4>

            <ul className="advantage-list">
              <li>Focus on What is Right for the Child.</li>
              <li>Safety and security is a priority.</li>
              <li>Integrated Pentemind Curriculum</li>
              <li>I Care and ECE trained facilitators</li>
              <li>
                An innovative pedagogy aligned to NEP 2020 designed to help nurture
                collaborative team player and breakthrough leaders
              </li>
              <li>Kidzee App</li>
            </ul>

          </div>

               </section>
        </>
    );
};
export default KidzeeAdvantages;
