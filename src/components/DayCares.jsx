import React from "react";
import "./DayCares.css";

const DayCares = () => {
  return (
  <>
    <section className="DayCares-hero">

      <div className="DayCares-left">

        <h1>DayCare</h1>

        <div className="breadcrumb">
          Home
          <span>|</span>
          Programmes
          <span>|</span>
          DayCare
        </div>

      </div>

      <div className="DayCares-right">
        <img
          src="/kidz1.jpg"
          alt="DayCares"
          className="hero-image"
        />
      </div>
      </section>
      <section className="child-section">

      <div className="child-container">

        <h2 className="child-title">
          A home away from home for your child!
        </h2>

        <p className="child-text">
          We understand that the early years in the child's life are important
          for the overall development. The primary role of parents in these
          years is to provide their children with a loving, caring and
          fun-filled environment that creates happy experiences. These aspects
          foster cognitive, physical, socio-emotional, creative and language
          development while making children feel safe, secure and happy.
        </p>

        <h3 className="walk-title">
          Take a walkthrough of a day at Kidzee Daycare Facility:
        </h3>

        <div className="activity-list">

          <ul>
            <li>Freshen up</li>
            <li>Lunch</li>
            <li>Nap time</li>
            <li>Academics & Academic Assistance (Homework)</li>
            <li>Inter–Intra Personal Skills</li>
          </ul>

          <ul>
            <li>Indoor Activities</li>
            <li>Snacks</li>
            <li>Outdoor Activities</li>
            <li>Edutainment</li>
          </ul>

        </div>

      </div>

      <div className="roadmap-section">

        <h2>
          Take a walkthrough of a day at Kidzee DayCare Facility
        </h2>

        <img
          src="/walk-img.png"
          alt="Daycare Roadmap"
        />

      </div>

    </section>
      </>
  );
};
export default DayCares;