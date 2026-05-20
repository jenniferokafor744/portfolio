import React from 'react'
import Aboutimage from '../assets/Aboutimage.png'

const Aboutme = () => {
  return (
    <div className='about-container' id="aboutme">
      
      
      <div className='about-text'>
        <h2>About Me</h2>
        <p className="about-heading">I build with clarity, precision, and purpose.</p>
        <p>
          I am a passionate Software Engineer focused on building responsive, 
          user-friendly, and efficient web applications. I enjoy turning ideas 
          into real, functional products using modern technologies like React and JavaScript.
        </p>
        <p>
          I am continuously learning and improving my skills to stay updated with 
          industry trends and best practices. My goal is to build impactful digital 
          solutions that make life easier and more connected for users.
        </p>
      </div>

       
      <div className='about-image-wrapper'>
        <img src={Aboutimage} alt='Okafor Jennifer' />
      </div>

    </div>
  )
}

export default Aboutme;