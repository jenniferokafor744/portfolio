import React from 'react';
import '../styles/Skills.css';
import { FaCode, FaTerminal, FaDatabase } from 'react-icons/fa6';

const Skills = () => {
  return (
    <div className='skills-section' id='skills'>
      <h1 className='skills-heading'>SKILLS</h1>
      <h3 className='skills-subheading'>
        A comprehensive breakdown of my technical capabilities, engineering tools, 
        and core proficiencies built across modern software development stacks.
      </h3>

      <div className='skills-grid-container'>
        
        {/* CATEGORY 1: FRONTEND DEVELOPMENT */}
        <div className='skill-domain-card'>
          <div className='skill-card-header'>
            <div className='skill-icon-glow'>
              <FaCode />
            </div>
            <h2>Frontend Engineering</h2>
          </div>
          <p>Designing highly interactive, semantic, and pixel-perfect responsive user interfaces.</p>
          <div className='skill-pills-wrapper'>
            <span>React.js</span>
            <span>Vite</span>
            <span>JavaScript (ES6+)</span>
            <span>HTML5</span>
            <span>CSS3 / Modules</span>
            <span>Tailwind CSS</span>
          </div>
        </div>

        {/* CATEGORY 2: BACKEND & DEVELOPMENT TOOLS */}
        <div className='skill-domain-card'>
          <div className='skill-card-header'>
            <div className='skill-icon-glow'>
              <FaTerminal />
            </div>
            <h2>Backend & Tools</h2>
          </div>
          <p>Building functional application logic, managing version control pipelines, and scripts.</p>
          <div className='skill-pills-wrapper'>
            <span>Python</span>
            <span>Node.js</span>
            <span>RESTful APIs</span>
            <span>Git / GitHub</span>
            <span>Command Line</span>
            <span>Package Managers</span>
          </div>
        </div>

        {/* CATEGORY 3: ARCHITECTURE & PARADIGMS */}
        <div className='skill-domain-card'>
          <div className='skill-card-header'>
            <div className='skill-icon-glow'>
              <FaDatabase />
            </div>
            <h2>Systems & Concepts</h2>
          </div>
          <p>Structuring clean application architectures, query data logic, and database management.</p>
          <div className='skill-pills-wrapper'>
            <span>SQL / Database Design</span>
            <span>Data Structures</span>
            <span>Component Architecture</span>
            <span>State Management</span>
            <span>Object-Oriented Programming</span>
            <span>Agile Workflows</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Skills;