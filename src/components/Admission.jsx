import React from "react";
import "./Admission.css";

const Admission = () => {
  return (
   <div className="admission-section">

  <div className="breadcrumb">
    <span>Home</span>
    <span>|</span>
    <span>Admissions</span>
    <span>|</span>
  </div>

  <div className="stats-container">

    <div className="stat-card">
      <h2>100%</h2>
      <p>SUPPORT</p>
    </div>

    <div className="stat-card">
      <h2>2500+</h2>
      <p>SCHOOLS</p>
    </div>

    <div className="stat-card">
      <h2>600+</h2>
      <p>CITIES</p>
    </div>

    <div className="stat-card">
      <h2>750+</h2>
      <p>ELEMENTS IN<br />STARTER KIT</p>
    </div>

  </div>

</div>
  );
};
export default Admission;