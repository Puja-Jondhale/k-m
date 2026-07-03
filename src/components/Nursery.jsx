import React from "react";
import "./Nursery.css";

const Nursery = () => {
  return (
  <>
    <section className="Nursery-hero">

      <div className="Nursery-left">

        <h1>Nursery</h1>

        <div className="breadcrumb">
          Home
          <span>|</span>
          Programmes
          <span>|</span>
          Nursery
        </div>

      </div>

      <div className="Nursery-right">
        <img
          src="/kidz1.jpg"
          alt="Nursery"
          className="hero-image"
        />
      </div>

    </section>
     <section className="keyarea-section">
      {/* Age Group Card */}

      <div className="age-card">

        <div className="age-box">
          <h5>Age Group</h5>
          <h2>3 - 4 Years</h2>
        </div>

        <div className="divider"></div>

        <div className="age-box">
          <h5>Duration</h5>
          <h2>3 Hours/Day</h2>
        </div>

      </div>
      <div className="keyarea-container">

        <h2 className="keyarea-title">
          Key Areas in Playgroup Curriculum
        </h2>

        <div className="keyarea-grid">
          <ul>
            <li>'Panchkosha' Integrated</li>
            <li>Developing Oral Communication Skills</li>
            <li>Math Development (Number Value)</li>
            <li>Advanced Fine & Gross Motor Development</li>
            <li>Facilitating Cognitive Development</li>
          </ul>

          <ul>
            <li>Learning to Express Through Art & Drama</li>
            <li>Language Development (Phonics)</li>
          </ul>
        </div>

        <div className="divider"></div>

        <h2 className="section-title">
          Kidzee Sessions
        </h2>

        <div className="three-column">

          <ul>
            <li>Circle Time</li>
            <li>Free Play</li>
            <li>Knowledge Time</li>
            <li>Language Time</li>
            <li>English Readiness Programme</li>
            <li>Artsy</li>
            <li>Library</li>
            <li>Talk Time</li>
          </ul>

          <ul>
            <li>Personality Development</li>
            <li>Showstopper</li>
            <li>Mental Might</li>
            <li>Eco-conscious</li>
            <li>Numeracy Time</li>
            <li>Tell-a-Tale</li>
            <li>Sciencify</li>
            <li>Outdoor</li>
          </ul>

          <ul>
            <li>Indoor</li>
            <li>Whirl & Twirl</li>
            <li>Sensorium</li>
            <li>Critical Thinking</li>
            <li>Celebration of Festivals</li>
            <li>Field Trips</li>
            <li>Puppet Shows & Skits</li>
          </ul>

        </div>

        <div className="divider"></div>

        <h2 className="section-title">
          Kidzee Special
        </h2>

        <div className="three-column">

          <ul>
            <li>English Readiness Programme</li>
            <li>Introduction to Phonics</li>
            <li>Artsy</li>
            <li>Personality Development</li>
            <li>Showstopper</li>
          </ul>

          <ul>
            <li>Mental Might</li>
            <li>Eco-conscious</li>
            <li>Tell-a-Tale</li>
            <li>Library</li>
            <li>Sciencify</li>
          </ul>

          <ul>
            <li>Whirl & Twirl</li>
            <li>Sensorium</li>
            <li>Critical Thinking – Problem Solving</li>
            <li>Integrated Sanskar</li>
            <li>Augmented Reality – Fantasy Box</li>
          </ul>

        </div>

      </div>
    </section>
  </>
  );
};
export default Nursery