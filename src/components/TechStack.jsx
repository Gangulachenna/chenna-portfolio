import React from "react";
import { motion } from "framer-motion";
import { 
  Code2, 
  Terminal, 
  Database, 
  GitBranch, 
  Globe, 
  Cpu, 
  Laptop 
} from "lucide-react";
import { Figma } from "./BrandIcons";
import { portfolioData } from "../data/portfolioData";
import "../styles/TechStack.css";

// Helper to assign icons to specific technology names
const getTechIcon = (techName) => {
  switch (techName.toLowerCase()) {
    case "html5":
    case "css3":
    case "bootstrap":
      return <Globe size={24} className="tech-icon-svg" />;
    case "javascript":
    case "react.js":
      return <Code2 size={24} className="tech-icon-svg" />;
    case "python":
      return <Terminal size={24} className="tech-icon-svg" />;
    case "sqlite":
      return <Database size={24} className="tech-icon-svg" />;
    case "git":
    case "github":
      return <GitBranch size={24} className="tech-icon-svg" />;
    case "figma":
      return <Figma size={24} className="tech-icon-svg" />;
    case "vs code":
      return <Laptop size={24} className="tech-icon-svg" />;
    default:
      return <Cpu size={24} className="tech-icon-svg" />;
  }
};

// Helper to get glowing border colors based on category
const getTechColorClass = (category) => {
  switch (category) {
    case "frontend":
      return "glow-cyan";
    case "backend":
      return "glow-yellow";
    case "tools":
      return "glow-indigo";
    case "design":
      return "glow-pink";
    default:
      return "glow-primary";
  }
};

export default function TechStack() {
  const techStackList = portfolioData.techStack;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };

  return (
    <section className="techstack-section">
      {/* Glow blobs to maintain background richness */}
      <div className="glow-blob blob-3"></div>

      <div className="section-title-container">
        <span className="section-subtitle">Developer Arsenal</span>
        <h2 className="section-title">Tech Stack</h2>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="techstack-grid section-container"
      >
        {techStackList.map((tech, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.05 }}
            className={`glass-card techstack-card ${getTechColorClass(tech.category)}`}
          >
            <div className="techstack-icon-container">
              {getTechIcon(tech.name)}
            </div>
            <span className="techstack-name">{tech.name}</span>
            <span className="techstack-category-label">{tech.category}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
