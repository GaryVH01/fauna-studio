import React from "react";
import "./Projects.css";

const Projects = () => {
  const projects = [
    {
      title: "Site Vitrine E-commerce Bio",
      description:
        "Plateforme e-commerce complète pour une marque de produits bio locaux, avec système de paiement intégré et gestion des stocks en temps réel.",
      tech: ["React", "Node.js", "Stripe", "MongoDB"],
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDQwMCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjUwIiBmaWxsPSIjNGQ5ZWZmIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5FLWNvbW1lcmNlIEJpbzwvdGV4dD4KPC9zdmc+",
    },
    {
      title: "Application Mobile Éco-Tourisme",
      description:
        "App mobile pour la découverte de sites naturels préservés, avec cartes interactives, guides audio et réservation de visites écologiques.",
      tech: ["React Native", "Firebase", "Mapbox", "Expo"],
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDQwMCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjUwIiBmaWxsPSIjM2Q4ZWVmIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj7DqWNvLVRvdXJpc21lPC90ZXh0Pgo8L3N2Zz4=",
    },
    {
      title: "Dashboard Analytics Environnemental",
      description:
        "Tableau de bord interactif pour le suivi des indicateurs environnementaux d'une entreprise, avec visualisations avancées et rapports automatisés.",
      tech: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDQwMCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjUwIiBmaWxsPSIjMmQ3ZWRmIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5BbmFseXRpcXMgRW52aXJvbm5lbWVudGFsZXM8L3RleHQ+Cjwvc3ZnPg==",
    },
  ];

  return (
    <section id="projects">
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
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
