import React from 'react';
import '../styles/Contactus.css';

const Contactus = () => {
  return (
    <div className='contact-section' id='contact'>
      <h1>CONTACT</h1>
      <h3>
        Reach out for collaborations, frontend development, full-stack projects, 
        freelance work, or software engineering opportunities.
      </h3>

      <div className='contact-container'>
        
        {/* ================= LEFT CARD: THE FORM ================= */}
        <div className='conctact-form'>
          <div className='input-group'>
            <label>Your Name</label>
            <input type="text" placeholder='Enter your name' />
          </div>
          
          <div className='input-group'>
            <label>Your Email</label>
            <input type="email" placeholder='Enter your email' />
          </div>

          <div className='input-group'>
            <label>Message</label>
            <textarea placeholder='Tell me about your project...'></textarea>
          </div>

          <button className="submit-btn">Send Message</button>
        </div>

        {/* ================= RIGHT CARD: CONTACT DETAILS ================= */}
        <div className='contact-info-card'>
          <h2>Contact Details</h2>
          <p className='info-subtitle'>
            You can contact me directly through email or connect with me on LinkedIn and GitHub.
          </p>

          <div className='info-row-item'>
            <div className='info-icon-box'>
              ✉️
            </div>
            <div className='info-text-box'>
              <span>Email</span>
              <a href="mailto:hello@jennifer.com">jenniferokafor744@gmail.com</a>
            </div>
          </div>
          <div className='info-row-item'>
           <div className='info-icon-box'>💻</div>
           <div className='info-text-box'>
             <span>GitHub</span>
             <a href="https://github.com/jenniferokafor744" target="_blank" rel="noreferrer">
              github.com/jenniferokafor744
             </a>
           </div>
          </div>
          <div className='info-row-item'>
           <div className='info-icon-box'>📥</div>
           <div className='info-text-box'>
             <span>LinkedIn</span>
             <a href="https://linkedin.com/in/jennifer-okafor-546bb13a3" target="_blank" rel="noreferrer">
              linkedin.com/in/jennifer-okafor
             </a>
           </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contactus;