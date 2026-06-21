import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import "../styles/Footer.css";

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetSection = document.querySelector(href);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo">
            <span className="logo-accent">Chenna</span>
            <span>.dev</span>
          </div>
          
          <nav className="footer-nav">
            <a href="#about" onClick={(e) => handleLinkClick(e, "#about")}>About</a>
            <a href="#experience" onClick={(e) => handleLinkClick(e, "#experience")}>Experience</a>
            <a href="#skills" onClick={(e) => handleLinkClick(e, "#skills")}>Skills</a>
            <a href="#projects" onClick={(e) => handleLinkClick(e, "#projects")}>Projects</a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")}>Contact</a>
          </nav>
          
          <div className="footer-socials">
            <a 
              href="https://github.com/chennagangula" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="GitHub"
              className="social-icon-footer"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/chennagangula" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="LinkedIn"
              className="social-icon-footer"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="mailto:chennagangula.work@gmail.com" 
              aria-label="Email"
              className="social-icon-footer"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Chennakesavulu Gangula. All Rights Reserved.
          </p>
          <div className="watermark">
            <span>Designed & Built with </span>
            <span className="heart">❤️</span>
            <span> by Chennakesavulu</span>
          </div>
          <a href="#" className="footer-scroll-top" onClick={handleScrollToTop}>
            <span>Back to top</span>
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
