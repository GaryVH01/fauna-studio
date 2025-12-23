import React from "react";
import "./Projects.css";

const Projects = () => {
  const projects = [
    {
      title: "ANTiO",
      description: "Outil de gestion administrative.",
      tech: ["Vite.js", "MaterialUI", "Supabase", "PostgreSQL"],
      image: "ant1.png",
    },
    {
      title: "Site Vitrine E-commerce Bio",
      description:
        "Plateforme e-commerce complète pour une marque de produits bio locaux, avec système de paiement intégré et gestion des stocks en temps réel.",
      tech: ["React", "Node.js", "Stripe", "MongoDB"],
      image: "cb1.png",
    },
    {
      title: "Application Mobile Éco-Tourisme",
      description:
        "App mobile pour la découverte de sites naturels préservés, avec cartes interactives, guides audio et réservation de visites écologiques.",
      tech: ["React Native", "Firebase", "Mapbox", "Expo"],
      image: "gr1.png ",
    },
    {
      title: "Dashboard Analytics Environnemental",
      description:
        "Tableau de bord interactif pour le suivi des indicateurs environnementaux d'une entreprise, avec visualisations avancées et rapports automatisés.",
      tech: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      image: "mv1.png",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2>Nos Projets Réalisés</h2>
        <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.image} alt={project.title} />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default Projects;
