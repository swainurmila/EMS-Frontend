import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Close } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const location = useLocation();
  const { t } = useTranslation();

  // Function to check active link
  const isActive = (path) => (location.pathname === path ? "active" : "");

  // State for dropdowns and mobile menu
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // Tracks which dropdown is open

  // Close dropdowns when clicking outside
  useEffect(() => {
    const closeDropdowns = (e) => {
      if (!e.target.closest(".custom-dropdown, .dropdown-menu1")) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", closeDropdowns);
    return () => document.removeEventListener("click", closeDropdowns);
  }, []);

  // Check if a submenu item is active
  const isServiceActive = ["/service-decoration", "/service2"].includes(location.pathname);
  const isEventActive = ["/event1", "/event2"].includes(location.pathname);

  return (
    <div className="container2">
      <div className="topnav">
        <nav className="navbar">
          <div className="container">
            {/* Mobile Menu Toggle Button */}
            <button
              className="mobile-menu-icon"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <Close /> : <Menu />}
            </button>

            {/* Navigation Links */}
            <ul className={`${isMobileMenuOpen ? "mobile-nav" : "navbar-nav"}`}>
              <li className={`nav-item ${isActive("/")} ${isActive("/")}`}>
                <Link className="nav-link" to="/">{t('home_menu')}</Link>
              </li>

              {/* Service Dropdown */}
              <li
                className={`nav-item custom-dropdown ${isServiceActive ? "active" : ""}`}
                onMouseEnter={() => setActiveDropdown("service")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="nav-link dropdown-toggle"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(activeDropdown === "service" ? null : "service");
                  }}
                >
                  {t('serveces_menu')}
                </button>
                {activeDropdown === "service" && (
                  <ul className="dropdown-menu1" onMouseEnter={() => setActiveDropdown("service")} onMouseLeave={() => setActiveDropdown(null)}>
                    <li className={isActive("/service-decoration")}>
                      <Link to="/service-decoration">{t('serveces_decoration_menu')}</Link>
                    </li>
                    <li className={isActive("/service-decoration")}>
                      <Link to="/service-decoration">Food & Cartering</Link>
                    </li>
                    <li className={isActive("/service-decoration")}>
                      <Link to="/service-decoration">Marriage Band</Link>
                    </li>
                    <li className={isActive("/service-decoration")}>
                      <Link to="/service-decoration">Music DJ</Link>
                    </li>
                  </ul>
                )}
              </li>

              {/* Event Dropdown */}
              <li
                className={`nav-item custom-dropdown ${isEventActive ? "active" : ""}`}
                onMouseEnter={() => setActiveDropdown("event")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="nav-link dropdown-toggle"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(activeDropdown === "event" ? null : "event");
                  }}
                >
                  {t('event_menu')}
                </button>
                {activeDropdown === "event" && (
                  <ul className="dropdown-menu1" onMouseEnter={() => setActiveDropdown("event")} onMouseLeave={() => setActiveDropdown(null)}>
                    <li className={isActive("/event1")}>
                      <Link to="/event1">Event 1</Link>
                    </li>
                    <li className={isActive("/event2")}>
                      <Link to="/event2">Event 2</Link>
                    </li>
                  </ul>
                )}
              </li>

              <li className={`nav-item ${isActive("/gallery")}`}>
                <Link className="nav-link" to="/gallery">{t('gallery_menu')}</Link>
              </li>

              <li className={`nav-item ${isActive("/contact")}`}>
                <Link className="nav-link" to="/contact">{t('contact_menu')}</Link>
              </li>
            </ul>

            {/* Buttons */}
            <div className="nav-buttons">
              <Link to="/create-event" className="btn btn-outline-dark">Create Event</Link>
              <Link to="/add-service" className="btn btn-outline-dark">Add Service</Link>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
