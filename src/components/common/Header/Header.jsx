import React, { useState } from "react";
import "./Header.css";
import { NavLink } from "react-router";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-wrapper">
          <a href="#home" className="logo-text">
            Velora
          </a>
        </div>

        <nav className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
          <ul className="nav-list">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => {
                  return isActive ? "nav-link active" : "nav-link";
                }}
                end
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="explore"
                className={({ isActive }) => {
                  return isActive ? "nav-link active" : "nav-link";
                }}
                end
              >
                Explore
              </NavLink>
            </li>
            <li>
              <NavLink
                to="services"
                className={({ isActive }) => {
                  return isActive ? "nav-link active" : "nav-link";
                }}
                end
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                to="about-us"
                className={({ isActive }) => {
                  return isActive ? "nav-link active" : "nav-link";
                }}
                end
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="contact-us"
                className={({ isActive }) => {
                  return isActive ? "nav-link active" : "nav-link";
                }}
                end
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <a href="#get-started" className="cta-button">
            Get Started
          </a>

          <button
            className={`menu-toggle ${isMobileMenuOpen ? "open" : ""}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
