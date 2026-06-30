import React from "react";
import "./Legacy.css";

const Legacy = () => {
  return (
    <div className="legacy-page">

      {/* Hero Section */}

      <section className="legacy-hero">

        {/* Yellow Background */}

        <img
          src="/yellow_bg.png"
          alt="Background"
          className="legacy-yellow-bg"
        />

        {/* Right Image */}

        <img
          src="/kidzee2.jpg"
          alt="Kidzee"
          className="legacy-kids"
        />

        {/* Left Content */}

        <div className="legacy-content">

          <h1>Legacy</h1>

          <div className="breadcrumb">
            <span>Home</span>

            <span>|</span>

            <span>About Us</span>

            <span>|</span>

            <span className="active">Legacy</span>
          </div>

        </div>

      </section>

    </div>
  );
};

export default Legacy;