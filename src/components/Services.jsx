import React from "react";
import "./Services.css";

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2>Nos Services</h2>
        <div className="services-grid">
          <div className="glass-card">
            <div className="service-icon">⚛️</div>
            <h3>Solutions Web Sur Mesure</h3>
            <p>
              Applications web personnalisées avec React et technologies
              modernes. Interfaces utilisateur interactives, APIs, bases de
              données. Solutions adaptées à vos besoins spécifiques.
            </p>
          </div>
          <div className="glass-card">
            <div className="service-icon">�</div>
            <h3>Sites Vitrine</h3>
            <p>
              Création de sites web professionnels pour indépendants et PME.
              Solutions WordPress, HTML/CSS/JS personnalisées. Design moderne et
              responsive pour valoriser votre activité.
            </p>
          </div>
          <div className="glass-card">
            <div className="service-icon">🛒</div>
            <h3>E-commerce</h3>
            <p>
              Boutiques en ligne performantes avec PrestaShop. Catalogue
              produits, paiement sécurisé, gestion des stocks. Solutions
              complètes pour vendre vos produits en ligne.
            </p>
          </div>

          {/* <div className="glass-card">
            <div className="service-icon">⚡</div>
            <h3>Développement Rapide</h3>
            <p>
              Délais courts pour les petits projets et sites MVP. Efficacité
              sans compromis sur la qualité.
            </p>
          </div>
          <div className="glass-card">
            <div className="service-icon">🤝</div>
            <h3>Accompagnement PME</h3>
            <p>
              Solutions adaptées aux entreprises en phase de démarrage et en
              croissance. Tarification flexible et conseils stratégiques.
            </p>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Services;
