import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Fauna Studio</h1>
        <p>
          Développement Web Sur Mesure - Créons ensemble des expériences
          digitales exceptionnelles qui captivent vos utilisateurs et boostent
          votre business. Spécialisés dans les technologies modernes et
          l'approche éco-responsable.
        </p>
        <div className="cta-buttons">
          <a href="#contact" className="btn btn-primary">
            Commencer un Projet
          </a>
          <a href="#services" className="btn btn-secondary">
            Voir Nos Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
