import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="tm-footer">
      <div className="tm-footer-container">
        <div className="tm-footer-grid">

          {/* Column 1: Locations */}
          <div className="tm-footer-column">
            <h4 className="tm-column-title">OUR STORE LOCATIONS</h4>

            <p className="tm-country">INDIA</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=32nd+Avenue+Gurugram"
              target="_blank"
              rel="noopener noreferrer"
              className="tm-address-link"
            >
              Shop No.8, 32nd Avenue, NH 48, Sector 15 Part 2, Gurugram, Haryana 122001
            </a>

            <p className="tm-hours">
              Our Store is open from Wednesday to Monday,
              12:00 p.m to 08:00 p.m. (Closed on Tuesdays)
            </p>

            <p className="tm-country">UAE</p>
            <p className="tm-address-link">Wafi City, Dubai, United Arab Emirates</p>
            <p className="tm-address-link">Yas Mall, Abu Dhabi, united Arab Emirates</p>
          </div>

          {/* Column 2: Bags */}
          <div className="tm-footer-column">
            <h4 className="tm-column-title">BAGS</h4>
            <ul className="tm-footer-links">
              <li><a href="/laptop-bags">Laptop Bags</a></li>
              <li><a href="/backpacks">Backpacks</a></li>
              <li><a href="/crossbody-bags">Crossbody Bags</a></li>
              <li><a href="/tote">Tote</a></li>
            </ul>
          </div>

          {/* Column 3: Accessories */}
          <div className="tm-footer-column">
            <h4 className="tm-column-title">ACCESSORIES</h4>
            <ul className="tm-footer-links">
              <li><a href="/card-holders">Card Holders</a></li>
              <li><a href="/passport-holders">Passport Holders</a></li>
              <li><a href="/laptop-sleeves">Laptop Sleeves</a></li>
              <li><a href="/key-chains">Key Chains</a></li>
            </ul>
          </div>

          {/* Column 4: Information */}
          <div className="tm-footer-column">
            <h4 className="tm-column-title">INFORMATION</h4>
            <ul className="tm-footer-links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/bespoke">Bespoke</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/blogging">Blogging</a></li>
              <li><a href="/sitemap">Sitemap</a></li>
              <li><a href="/terms">Terms & Conditions</a></li>
              <li><a href="/shipping">Shipping & Delivery Policy</a></li>
              <li><a href="/return">Return Policy</a></li>
              <li><a href="/cancellations">Cancellations</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="tm-footer-bottom">
          <div className="tm-social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
          </div>

          <p className="tm-copyright">
            © 2026 - TIGER MARRÓN · POWERED BY SHOPIFY
          </p>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919999999999"
        className="tm-whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </footer>
  );
};

export default Footer;
