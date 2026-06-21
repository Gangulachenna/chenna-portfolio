import React, { useState, useEffect } from "react";
import { Mail, FileText, Send } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../data/portfolioData";
import "../styles/Hero.css";

const roles = ["Frontend Developer", "React.js Developer", "Web Creator"];

export default function Hero() {
  const { name, bioSummary } = portfolioData.personalInfo;
  
  // Custom typing effect logic
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const fullText = roles[roleIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Decorative Glow Blobs */}
      <div className="glow-blob blob-1"></div>
      <div className="glow-blob glow-blob-cyan blob-2"></div>
      <div className="grid-overlay"></div>

      <div className="hero-container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <span className="hero-greeting">Welcome to my portfolio</span>
          
          <h1 className="hero-title">
            Hi, I'm <span className="hero-name-gradient">{name}</span>
          </h1>

          <div className="hero-role-wrapper">
            <span className="hero-role-prefix">I am a </span>
            <span className="hero-role-typed">{currentText}</span>
            <span className="typing-cursor">|</span>
          </div>

          <p className="hero-description">
            {bioSummary}
          </p>

          <div className="hero-cta-group">
            {/* The resume file should ideally be placed in the public folder as resume.pdf or referenced correctly */}
            <a 
              href="/resume.pdf" 
              download="Chennakesavulu_Gangula_Resume.pdf"
              className="btn btn-primary"
            >
              <FileText size={18} />
              <span>Download Resume</span>
            </a>
            <a 
              href="#contact" 
              onClick={handleScrollToContact}
              className="btn btn-secondary"
            >
              <Send size={18} />
              <span>Hire Me</span>
            </a>
          </div>

          <div className="hero-socials">
            <a 
              href="https://github.com/chennagangula" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hero-social-link"
              aria-label="GitHub Profile"
            >
              <Github size={22} />
            </a>
            <a 
              href="https://www.linkedin.com/in/chennagangula" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hero-social-link"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={22} />
            </a>
            <a 
              href="mailto:chennagangula.work@gmail.com" 
              className="hero-social-link"
              aria-label="Send Email"
            >
              <Mail size={22} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
