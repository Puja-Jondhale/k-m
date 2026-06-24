import React from "react";
import "./DayCare.css";

const DayCare = () => {
  return (
    <section className="daycare-section">

      <div className="daycare-wave">

        <div className="daycare-container">

          {/* Left Content */}
          <div className="daycare-content">

            <h1>DayCare</h1>

            <h3>
              Kidzee Daycare -
              <br />
              A home away from home for your child !
            </h3>

            <div className="schedule-box">
              <p>Duration – Choose Suitable Hours Schedule.</p>
              <p>Flexible Hours – Post School Schedule.</p>
            </div>

            <p className="daycare-text">
              We understand that the early years in the child's life are
              important for the overall development. The primary role of
              parents in these years is to provide their children with an
              environment that is loving, caring, fun-filled and one which
              provides happy experiences.
            </p>

            <p className="daycare-text">
              As these aspects play a very important role in fostering
              developmental areas like cognitive development, physical
              development, socio-emotional development and more, our objective
              is to create a home away from home for them to feel safe,
              secure and happy.
            </p>

            <button className="know-more-btn">
              Know More →
            </button>

          </div>

          {/* Right Image */}
          <div className="daycare-image">
            <img src="/daycare.jpg" alt="Daycare" />
          </div>

        </div>

      </div>

    </section>
  );
};

export default DayCare;