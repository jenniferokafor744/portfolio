import React from 'react';
import '../styles/Experience.css';

const Experience = () => {
  return (
    <div className='experience-section' id='experience'>
      <h1 className='section-heading'>EDUCATION & EXPERIENCE</h1>
      
      {/* This main container triggers the side-by-side grid form */}
      <div className='education-experience-grid'>
        
        {/* ================= LEFT COLUMN: EDUCATION ================= */}
        <div className='experience-list-column'>
          <div className='column-header'>
            <div className='icon-box'>🎓</div>
            <h2>Education</h2>
          </div>
          
          <div className='experience-card'>
            <span className='duration'>September 2024</span>
            <span className='company'>Jenga Tech Institute</span>
            <span className='role-title'>Certificate in Software Engineering</span>
            <p>
              I earned a Certificate in Software Engineering from Jenga Tech Institute, 
              where I delved deep into the core of modern software development. The program 
              emphasized hands-on learning with tools such as JavaScript, React, Next.js, 
              Tailwind CSS, Python, Django, and Git/GitHub.
            </p>
          </div>
          <div className='experience-card'>
            <span className='duration'>Graduated 2024</span>
            <span className='company'>Polytechnic Institution</span>
            <span className='role-title'>Higher National Diploma in Public Administration</span>

            <div className='academic-badge'>Upper Credit</div>
            <p>
              Graduated with Upper Credit,specializing in organizational structure,governance, and strategic management.
              This academic background enhances my software career by equiping me sith ztrong analytical skills, professional clearance standards <br />
              and the administrative habits needed to manage large projects.
            </p>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: EXPERIENCE ================= */}
        <div className='experience-list-column'>
          <div className='column-header'>
            <div className='icon-box'>💼</div>
            <h2>Experience</h2>
          </div>
          
          <div className='experience-card'>
            <span className='duration'>Sept 2025 - April 2026</span>
            <span className='company'>Software Engineer & Javascript Instructor</span>
            <span className='role-title'>Jenga Tech Institute</span>
            <p>
              As a Software Engineer, I contributed immensely to the development of robust 
              web applications, joined various startup projects, and collaborated with 
              cross-functional teams to deliver high-quality software solutions. As a tutor, 
              I mentored and guided more than 80 aspiring developers globally.
            </p>
          </div>

          <div className='experience-card'>
            <span className='duration'>2020 - Present</span>
            <span className='company'>CEO & Founder</span>
            <span className='role-title'>Nifa's Collections</span>
            <p>
              Leading an apparel business, specializing in unisex clothing. Managing 
              operations, branding, and customer engagement while integrating digital 
              solutions for brand business growth.This includes coordinating our fashion inventory, overseeing the <br />
              the creative design process, and expanding our online store pressence to reach a wider market.

            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Experience;