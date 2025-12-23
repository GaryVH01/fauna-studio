import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-content">
          <p>Fauna Studio © 2025 — Tous Droits Réservés</p>
          <div className="footer-info">
            <span>
              Contact: <a href="tel:+33123456789">+33 1 23 45 67 89</a>
            </span>
            <span>
              Email:{" "}
              <a href="mailto:contact@faunastudio.fr">contact@faunastudio.fr</a>
            </span>
          </div>
          <p>🌱 Développement web éco-responsable inspiré par la nature</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
