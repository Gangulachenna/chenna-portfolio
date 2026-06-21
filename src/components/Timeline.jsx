import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import * as Icons from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import "../styles/Timeline.css";

const getRespIcon = (iconName) => {
  // Check if icon exists, fallback to CheckCircle if not
  const IconComponent = Icons[iconName];
  return IconComponent ? <IconComponent className="resp-item-icon" /> : <Icons.Check className="resp-item-icon" />;
};

export default function Timeline() {
  const experienceData = portfolioData.experience;
  const educationData = portfolioData.education;

  return (
    <section id="experience" className="timeline-section">
      <div className="section-title-container">
        <span className="section-subtitle">My Journey</span>
        <h2 className="section-title">Experience & Education</h2>
      </div>

      <div className="timeline-grid section-container">
        {/* Experience Timeline */}
        <div className="timeline-column">
          <div className="column-header">
            <Briefcase size={24} className="column-header-icon" />
            <h3 className="column-title">Work Experience</h3>
          </div>

          <div className="timeline-container">
            <div className="timeline-line"></div>
            
            {experienceData.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="timeline-card-wrapper"
              >
                <div className="timeline-node">
                  <Briefcase size={14} />
                </div>
                <div className="glass-card timeline-card">
                  <div className="card-header">
                    <span className="timeline-period">
                      <Calendar size={13} />
                      {item.period}
                    </span>
                    <h4 className="timeline-role">{item.role}</h4>
                    <span className="timeline-org-location">
                      <span className="timeline-org">{item.company}</span>
                      <span className="timeline-dot">•</span>
                      <span className="timeline-location">
                        <MapPin size={12} />
                        {item.location}
                      </span>
                    </span>
                  </div>
                  <p className="timeline-desc">{item.description}</p>
                  
                  <div className="timeline-responsibilities">
                    {item.responsibilities.map((resp, rIdx) => (
                      <div key={rIdx} className="resp-item">
                        <div className="resp-icon-holder">
                          {getRespIcon(resp.icon)}
                        </div>
                        <p className="resp-text">{resp.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="timeline-column">
          <div className="column-header">
            <GraduationCap size={26} className="column-header-icon" />
            <h3 className="column-title">Education</h3>
          </div>

          <div className="timeline-container">
            <div className="timeline-line"></div>

            {educationData.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="timeline-card-wrapper"
              >
                <div className="timeline-node education-node">
                  <GraduationCap size={14} />
                </div>
                <div className="glass-card timeline-card">
                  <div className="card-header">
                    <span className="timeline-period">
                      <Calendar size={13} />
                      {item.period}
                    </span>
                    <h4 className="timeline-role">{item.degree}</h4>
                    <span className="timeline-org-location">
                      <span className="timeline-org">{item.institution}</span>
                    </span>
                  </div>
                  {item.specialization && (
                    <div className="education-specialization">
                      <strong>Specialization:</strong> {item.specialization}
                    </div>
                  )}
                  <p className="timeline-desc">{item.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
