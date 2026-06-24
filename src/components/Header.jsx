import React, { useState } from "react";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">

      {/* Mobile Header */}
      <div className="mobile-header">

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <div className="mobile-logo">
          <img src="/kidzee_logo (1).svg" alt="Kidzee" />
        </div>

      </div>

      {/* Desktop Header */}
      <div className="header-container">

        <div className="logo-section">
          <img src="/kidzee_logo (1).svg" alt="Kidzee" />
        </div>

        <div className="menu-box">
          <nav className="navbar">
            <ul>
              <li className="nav-item">Home</li>

              <li className="nav-item dropdown-parent">
                About Us <span className="dropdown-icon">▼</span>

                <ul className="dropdown-menu">
                  <li>Legacy</li>
                  <li>Kidzee Advantage</li>
                  <li>Vision & Mission</li>
                  <li>Awards and Recognition</li>
                </ul>
              </li>

              <li className="nav-item dropdown-parent">
                Programmes <span className="dropdown-icon">▼</span>

                <ul className="dropdown-menu">
                  <li>Playgroup</li>
                  <li>Nursery</li>
                  <li>Kindergarten</li>
                  <li>Teacher Training Programme</li>
                  <li>Daycare</li>
                </ul>
              </li>

              <li className="nav-item">Péntemind</li>
              <li className="nav-item">Admissions</li>
              <li className="nav-item">Franchise Opportunity</li>
              <li className="nav-item">Locate Us</li>
            </ul>
          </nav>
        </div>

      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <ul>
          <li>Home</li>
          <li className="nav-item dropdown-parent">
                About Us <span className="dropdown-icon">▼</span>

                <ul className="dropdown-menu">
                  <li>Legacy</li>
                  <li>Kidzee Advantage</li>
                  <li>Vision & Mission</li>
                  <li>Awards and Recognition</li>
                </ul>
            </li>
          <li className="nav-item dropdown-parent">
                Programmes <span className="dropdown-icon">▼</span>

                <ul className="dropdown-menu">
                  <li>Playgroup</li>
                  <li>Nursery</li>
                  <li>Kindergarten</li>
                  <li>Teacher Training Programme</li>
                  <li>Daycare</li>
                </ul>
              </li>
          <li>Péntemind</li>
          <li>Admissions</li>
          <li>Franchise Opportunity</li>
          <li>Locate Us</li>
        </ul>
      </div>

    </header>
  );
};

export default Header;