import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ title, desc, tag, tech, index, githubLink, demoLink }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="glass project-card"
        style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}
    >
        <div style={{ padding: '2rem', flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '0.25rem 0.75rem',
                    borderRadius: '2rem',
                    backgroundColor: 'hsl(var(--primary) / 0.1)',
                    color: 'hsl(var(--primary))',
                    textTransform: 'uppercase'
                }}>
                    {tag}
                </span>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'hsl(var(--muted))', marginBottom: '1.5rem', fontSize: '0.95rem' }}>{desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {tech.map((t) => (
                    <span key={t} style={{ fontSize: '0.8rem', color: 'hsl(var(--muted))' }}>#{t}</span>
                ))}
            </div>
        </div>
        <div style={{ padding: '1.25rem 2rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '1rem' }}>
            {githubLink && (
                <a href={githubLink} target="_blank" rel="noopener noreferrer" className="btn-pro">
                    <Github size={16} /> <span style={{ fontWeight: 600 }}>Code</span>
                </a>
            )}
            {demoLink && (
                <a href={demoLink} target="_blank" rel="noopener noreferrer" className="btn-pro btn-pro-primary">
                    <ExternalLink size={16} /> <span style={{ fontWeight: 600 }}>Demo</span>
                </a>
            )}
        </div>
        <style>{`
      .project-card { transition: all 0.3s ease; }
      .project-card:hover { 
          transform: translateY(-5px); 
          border-color: hsl(var(--primary) / 0.5);
          box-shadow: 0 10px 30px -10px hsl(var(--primary) / 0.15);
      }
      
      .btn-pro {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          border-radius: 0.5rem;
          text-decoration: none;
          transition: all 0.2s ease;
          background-color: rgba(255, 255, 255, 0.03);
          color: hsl(var(--muted));
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
      }
      
      .btn-pro:hover {
          background-color: hsl(var(--primary) / 0.1);
          color: hsl(var(--primary));
          border-color: hsl(var(--primary) / 0.3);
          transform: translateY(-2px);
      }

      .btn-pro-primary {
          background-color: hsl(var(--primary) / 0.1);
          color: hsl(var(--primary));
          border-color: hsl(var(--primary) / 0.3);
      }
      
      .btn-pro-primary:hover {
          background-color: hsl(var(--primary));
          color: hsl(var(--background));
          transform: translateY(-2px);
          box-shadow: 0 4px 15px hsl(var(--primary) / 0.3);
      }
    `}</style>
    </motion.div>
);

const Projects = () => {
    const projects = [
        {
            title: "SunVoyage",
            desc: "Une plateforme de réservation de voyages complète avec paiement sécurisé et gestion des destinations.",
            tag: "Flagship",
            tech: ["React", "Laravel", "MySQL", "Tailwind"],
            githubLink: "https://github.com/mohamadramdani580-design/SunVoyage"
        },
        {
            title: "MusicExplorer",
            desc: "Explorateur de musique interactif permettant de découvrir de nouveaux artistes et albums via une API externe.",
            tag: "Frontend",
            tech: ["Angular", "RxJS", "Sass"],
            githubLink: "https://github.com/mohamadramdani580-design/music-explorer-angular"
        },
        {
            title: "Gestion des Achats",
            desc: "Système de procurement pour entreprises permettant de gérer les demandes d'achat et les fournisseurs.",
            tag: "Enterprise",
            tech: ["Laravel", "Symfony", "PostgreSQL"],
            githubLink: "https://github.com/mohamadramdani580-design/mini-projet-symfony"
        },
        {
            title: "App Météo",
            desc: "Application météo précise avec prévisions sur 7 jours et géolocalisation en temps réel.",
            tag: "Mini",
            tech: ["React", "OpenWeather API"],
            githubLink: "https://github.com/mohamadramdani580-design/skypulse-weather-app"
        },
        {
            title: "Book Explorer",
            desc: "Application de recherche de livres utilisant l'API Google Books avec système de favoris.",
            tag: "Mini",
            tech: ["Vue.js", "Vuex"],
            githubLink: "https://github.com/mohamadramdani580-design/vue-book-explorer"
        },
        {
            title: "To-Do List",
            desc: "Interface de gestion de tâches minimaliste et performante avec stockage local.",
            tag: "Mini",
            tech: ["JavaScript", "LocalStorage", "CSS3"],
            githubLink: "https://github.com/mohamadramdani580-design/Modern-To-Do-App"
        }
    ];

    return (
        <section id="projects">
            <div className="container">
                <h2 className="section-title">Mes <span className="gradient-text">Projets</span></h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '2rem'
                }}>
                    {projects.map((project, index) => (
                        <ProjectCard key={project.title} {...project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
