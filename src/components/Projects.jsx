import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code, Check } from "lucide-react";
import { Github } from "./BrandIcons";
import { portfolioData } from "../data/portfolioData";
import "../styles/Projects.css";

export default function Projects() {
  const projectsData = portfolioData.projects;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="section-title-container">
        <span className="section-subtitle">Portfolio Showcase</span>
        <h2 className="section-title">Featured Projects</h2>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="projects-grid section-container"
      >
        {projectsData.map((project) => (
          <motion.div 
            key={project.id}
            variants={cardVariants}
            className="glass-card project-card"
          >
            {/* Mock Browser Header Bar */}
            <div className="project-card-header">
              <div className="mock-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="mock-tab">
                <Code size={12} className="mock-tab-icon" />
                <span>{project.title.toLowerCase()}.js</span>
              </div>
            </div>

            {/* Project Content Area */}
            <div className="project-card-body">
              <span className="project-subtitle">{project.subtitle}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-features">
                <h4 className="features-heading">Key Features:</h4>
                <ul className="features-list">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="feature-item">
                      <Check size={14} className="feature-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Badges */}
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links and CTA buttons */}
              <div className="project-links">
                <a 
                  href={project.demoLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </a>
                <a 
                  href={project.codeLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-secondary btn-sm"
                >
                  <Github size={16} />
                  <span>Code Link</span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
