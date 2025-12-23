import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <nav>
      <div className="nav-container">
        <div className="logo">
          <img src="/logo.svg" alt="" />
        </div>
        <ul>
          <li>
            <a href="#home">Accueil</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#projects">Projets</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
