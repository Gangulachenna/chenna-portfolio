import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import "../styles/About.css";

const getIcon = (iconName) => {
  const IconComponent = Icons[iconName];
  return IconComponent ? <IconComponent size={24} /> : <Icons.HelpCircle size={24} />;
};

export default function About() {
  const { bioSummary, careerObjective } = portfolioData.personalInfo;
  const highlights = portfolioData.aboutHighlights;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="section-title-container">
        <span className="section-subtitle">My Bio</span>
        <h2 className="section-title">About Me</h2>
      </div>

      <div className="about-grid section-container">
        {/* Left Side: Summary & Career Objective */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="about-left"
        >
          <div className="glass-card bio-card">
            <h3 className="about-subtitle">Professional Summary</h3>
            <p className="about-text">{bioSummary}</p>
            
            <div className="bio-divider"></div>
            
            <h3 className="about-subtitle">Career Objective</h3>
            <p className="about-text">{careerObjective}</p>
          </div>
        </motion.div>

        {/* Right Side: Highlight Features */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="about-right"
        >
          <div className="highlights-grid">
            {highlights.map((highlight, index) => (
              <motion.div 
                key={index} 
                variants={cardVariants}
                className="glass-card highlight-card"
              >
                <div className="highlight-icon-wrapper">
                  {getIcon(highlight.icon)}
                </div>
                <h4 className="highlight-card-title">{highlight.title}</h4>
                <p className="highlight-card-desc">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
