import React from "react";
import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import "../styles/Certifications.css";

export default function Certifications() {
  const certificationsData = portfolioData.certifications;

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
    <section id="certifications" className="certifications-section">
      <div className="section-title-container">
        <span className="section-subtitle">Credentials</span>
        <h2 className="section-title">Certifications</h2>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="certifications-grid section-container"
      >
        {certificationsData.map((cert, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="glass-card cert-card"
          >
            <div className="cert-badge-wrapper">
              <Award size={32} className="cert-badge-icon" />
            </div>
            
            <div className="cert-content">
              <span className="cert-issuer">{cert.issuer}</span>
              <h3 className="cert-title">{cert.title}</h3>
              
              <div className="cert-meta">
                <span className="cert-date">
                  <Calendar size={13} />
                  <span>Issued: {cert.date}</span>
                </span>
                
                <a 
                  href={cert.credentialUrl} 
                  className="cert-verify-link"
                  aria-label={`Verify certificate for ${cert.title}`}
                >
                  <span>Verify</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
