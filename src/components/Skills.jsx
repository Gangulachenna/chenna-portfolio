import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import "../styles/Skills.css";

const categories = [
  { id: "frontend", label: "Frontend Development" },
  { id: "backendAndIntegration", label: "Backend & Integration" },
  { id: "tools", label: "Tools & Methods" }
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");
  const skillsList = portfolioData.skills[activeTab] || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="section-title-container">
        <span className="section-subtitle">Proficiencies</span>
        <h2 className="section-title">My Skills</h2>
      </div>

      <div className="skills-container section-container">
        {/* Tab Selectors */}
        <div className="skills-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`skills-tab-btn ${activeTab === cat.id ? "active" : ""}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
              {activeTab === cat.id && (
                <motion.div 
                  layoutId="activeTabIndicator"
                  className="active-indicator"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="skills-grid"
        >
          <AnimatePresence mode="popLayout">
            {skillsList.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                layout
                className="glass-card skill-card"
              >
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-bar-bg">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
