import React from "react";
import "./Services.css";

const Services = () => {
  return (
    <section id="services">
      <h2>Nos Services</h2>
      <div className="services-grid">
        <div className="glass-card">
          <div className="service-icon">🌱</div>
          <h3>Développement Éco-Responsable</h3>
          <p>
            Sites web modernes et performants avec une approche respectueuse de l'environnement.
            Optimisation énergétique et choix de technologies durables.
          </p>
        </div>
        <div className="glass-card">
          <div className="service-icon">📱</div>
          <h3>Applications Mobiles</h3>
          <p>
            Développement d'applications natives et hybrides pour iOS et Android.
            Expérience utilisateur optimale sur tous les appareils.
          </p>
        </div>
        <div className="glass-card">
          <div className="service-icon">🚀</div>
          <h3>Performance & SEO</h3>
          <p>
            Amélioration des temps de chargement, SEO technique et optimisation pour les moteurs de recherche.
            Performance web de pointe pour une meilleure visibilité.
          </p>
        </div>
        <div className="glass-card">
          <div className="service-icon">🔧</div>
          <h3>Maintenance & Support</h3>
          <p>
            Support technique continu, mises à jour de sécurité et évolution de vos applications.
            Service après-vente complet et réactif.
          </p>
        </div>
        <div className="glass-card">
          <div className="service-icon">⚡</div>
          <h3>Développement Rapide</h3>
          <p>
            Délais courts pour les petits projets et sites MVP. Efficacité sans compromis sur la qualité.
          </p>
        </div>
        <div className="glass-card">
          <div className="service-icon">🤝</div>
          <h3>Accompagnement PME</h3>
          <p>
            Solutions adaptées aux entreprises en phase de démarrage et en croissance.
            Tarification flexible et conseils stratégiques.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
