import React from "react";
import { Link } from "react-router-dom";

function NavBar({ data }) {
  return (
    <header className="nav-container">
      <nav className="navbar">

        <input type="checkbox" id="menu-toggle" hidden />

        <label htmlFor="menu-toggle" className="nav-menu">
          <div className="hamburger-btn">
            <span></span>
            <span></span>
            <span></span>
          </div>
          Menu
        </label>


        <div className="overlay">
          <aside className="side-menu">

            <label htmlFor="menu-toggle" className="close-btn"> &times; </label>

            <ul className="menu-highlight">
              <li> <Link to="/">Home</Link> </li>
              <li> <a href="#">Our Treatments</a> </li>
            </ul>

            <ul className="menu-list">
              <li> <Link to="/hairfall">Hair Fall Treatment</Link> <span> <img src={data.arrow} alt="arrow" /></span> </li>
              <li> <Link to="/bodycontouring">Body Contouring</Link> <span> <img src={data.arrow} alt="arrow" /></span> </li>
              <li> <Link to="/facesculpting">Face Sculpting</Link> <span> <img src={data.arrow} alt="arrow" /></span> </li>
              <li> <Link to="/menspecial">Men Special</Link> <span> <img src={data.arrow} alt="arrow" /></span> </li>
              <li> <Link to="/skintreatment">Skin Treatment</Link> <span> <img src={data.arrow} alt="arrow" /></span> </li>
              <li> <Link to="/laserhair">Laser Hair</Link> <span> <img src={data.arrow} alt="arrow" /></span> </li>
            </ul>

            <ul className="menu-highlight">
              <li> <a href="#">Careers</a> </li>
              <li> <a href="#">Our Team</a> </li>
              <li> <a href="#">Our Locations</a> </li>
              <li> <a href="#">Blog</a> </li>
            </ul>
          </aside>
        </div>

        <div className="logo-box">
          <Link to="/">
            <img src={data.logo} alt="Cutera Logo" />
          </Link>
        </div>

        <div className="contact-box">
          <a href="https://wa.me/923111113355" target="_blank" rel="noreferrer" aria-label="WhatsApp" >
            <img className="whatsapp-icon" src={data.icon} alt="WhatsApp Logo" />
          </a>
          <a className="phone-number" href={`tel:${data.number}`}>
            {data.number}
          </a>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
