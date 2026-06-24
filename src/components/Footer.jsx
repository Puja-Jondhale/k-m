import React from "react";
import "./Footer.css";
import {
  Phone,
  Mail,
  Clock3,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">

      

      {/* Main Footer */}
      <div className="footer-main">

        {/* Column 1 */}
        <div className="footer-col">
          <img
            src="/kidzee_logo (1).svg"
            alt="Kidzee"
            className="footer-logo"
          />

          <h3>Zee Learn Limited</h3>

          <p>
            135, Continental Building,
            <br />
            B wing, Worli,
            <br />
            Mumbai, Maharashtra 400018.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <ul>
            <li>PlayGroup</li>
            <li>Nursery</li>
            <li>Kindergarten</li>
            <li>Teacher Training Programme</li>
            <li>Privacy Policy</li>
            <li>Elementary School</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <ul>
            <li>DayCare</li>
            <li>Péntemind</li>
            <li>Blog</li>
            <li>In News</li>
            <li>Locate Us</li>
            <li>Our Presence</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-video">
          <img
            src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
            alt="Video"
          />
        </div>

        {/* Column 5 */}
        <div className="footer-contact">
          <h4>Contact US</h4>

          <p>
            <Phone size={18} />
            +91 93200 63100
          </p>

          <p>
            <Mail size={18} />
            care@kidzee.com
          </p>

          <p>
            <Clock3 size={18} />
            10:00 a.m. to 06:00 p.m., Mon–Fri
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="copyright">
        Copyright © Zee Learn Ltd. All rights reserved.
      </div>

      

    </footer>
  );
};

export default Footer;