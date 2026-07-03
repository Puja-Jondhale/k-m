import React from "react";
import "./Playgroup.css";

const Playgroup = () => {
  return (
  <>
    <section className="playgroup-hero">

      <div className="playgroup-left">

        <h1>Playgroup</h1>

        <div className="breadcrumb">
          Home
          <span>|</span>
          Programmes
          <span>|</span>
          Playgroup
        </div>

      </div>

      <div className="playgroup-right">
        <img
          src="/kidz1.jpg"
          alt="Playgroup"
          className="hero-image"
        />
      </div>

    </section>

    <section className="playgroup-info">

      {/* Age Group Card */}

      <div className="age-card">

        <div className="age-box">
          <h5>Age Group</h5>
          <h2>2 – 3 Years</h2>
        </div>

        <div className="divider"></div>

        <div className="age-box">
          <h5>Duration</h5>
          <h2>3 Hours/Day</h2>
        </div>

      </div>

      <p className="note">
        *As per RTE- Right to Education and NEP- National Education Policy from
        state to state.
      </p>

      <p>
        Children in this age group as identified as <b>Toddlers.</b> Kidzee's
        playgroup age appropriate curriculum plays an important role in helping
        children continue their exploration.
      </p>

      <p>
        At Kidzee, the Playgroup programme prepares a child for developmental
        and academic progress.
      </p>

      <p>
        Playgroup curriculum provides a safe and stimulating environment for
        child to learn and improve in all developmental domains.
      </p>

      <h2 className="section-title">
        Key Areas in Playgroup Curriculum
      </h2>

      <div className="three-column">

        <ul>
          <li>Promoting positive peer social interaction</li>
          <li>Opportunities for basic motor development</li>
        </ul>

        <ul>
          <li>Math Readiness (Number Recognition)</li>
          <li>Language Readiness (Letter Recognition)</li>
        </ul>

        <ul>
          <li>Exploration based learning</li>
        </ul>

      </div>

      <h2 className="section-title">
        Kidzee Special
      </h2>

      <div className="three-column">

        <ul>
          <li>Artsy</li>
          <li>Personality Development</li>
          <li>Showstopper</li>
          <li>Mental Might</li>
          <li>Augmented Reality – Fantasy Box</li>
        </ul>

        <ul>
          <li>Eco-conscious</li>
          <li>Tell-a-Tale</li>
          <li>Library</li>
          <li>Sciencify</li>
        </ul>

        <ul>
          <li>Whirl & Twirl</li>
          <li>Sensorium</li>
          <li>Critical Thinking – Problem solving</li>
          <li>Integrated Sanskar</li>
        </ul>

      </div>

      <h2 className="section-title">
        Kidzee Sessions
      </h2>

      <div className="three-column">

        <ul>
          <li>Circle Time</li>
          <li>Free Play</li>
          <li>Knowledge Time</li>
          <li>Language Time</li>
        </ul>

        <ul>
          <li>Numeracy Time</li>
          <li>Talk Time</li>
          <li>Outdoor</li>
          <li>Indoor</li>
        </ul>

        <ul>
          <li>Celebration of festivals and special days</li>
          <li>Field Trips</li>
          <li>Puppet shows and skits</li>
        </ul>

      </div>

    </section>
    
  </>
);
};

export default Playgroup;