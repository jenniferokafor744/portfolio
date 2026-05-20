import React from 'react';
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { FaArrowUp } from "react-icons/fa";
import '../styles/Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        
        
        <p className="footer-text">
          &copy; {currentYear} Okafor Jennifer. All rights reserved.
        </p>

      
        <div className="footer-socials">

          <a href="https://github.com/your-username" target="_blank" rel="noreferrer" aria-label="Github">
          <FaGithub />
          </a>
          <a href="https://linkedin.com/in/your-username" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
          </a>
          
          <a href="mailto:your.email@example.com" aria-label="Email">
            <BiLogoGmail />
          </a>
        </div>

        
        <button onClick={scrollToTop} className="scroll-up-btn" aria-label="Scroll to top">
          <FaArrowUp />
        </button>

      </div>
    </footer>
  );
};

export default Footer;