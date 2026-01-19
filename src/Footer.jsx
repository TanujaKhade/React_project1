import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Left Section */}
        <div className="footer-brand">
          <h2 className="logo">Furnisy</h2>
          <p>
            Furnisy provides you with the essential pieces to build a stunning
            online store for your furniture business.
          </p>
        </div>

        {/* Columns */}
        <div className="footer-links">
          <div>
            <h4>Home Decor Solutions</h4>
            <ul>
              <li>Interior Designer</li>
              <li>Furniture Analytics</li>
              <li>Boutique Furniture Store</li>
            </ul>
          </div>

          <div>
            <h4>Furnisy</h4>
            <ul>
              <li>About Furnisy</li>
              <li>Join Our Team</li>
              <li>Get in Touch</li>
            </ul>
          </div>

          <div>
            <h4>Resources</h4>
            <ul>
              <li>Our Customers</li>
              <li>Smart Furniture Finance</li>
              <li>Guides on Furniture Design</li>
            </ul>
          </div>

          <div>
            <h4>Our Features</h4>
            <ul>
              <li>Interior Designer</li>
              <li>Furniture Analytics</li>
              <li>Boutique Furniture Store</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom text-center">
  <p className="mb-0">© 2025, All Rights Reserved by Furnisy Furniture</p>
</div>

    </footer>
  );
};

export default Footer;
