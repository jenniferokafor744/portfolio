import React from 'react'


const Hero = () => {
  return (
    <div className='hero-container'>
        <h1>Okafor Jennifer U.</h1>
        <p>Software Engineer | Full Stack Developer</p>
        <div className='button-group'>
          
          <button className='btn-port1'>
            <a href='#Projects-section' className='btn-primary'>
            📁 View Projects
            </a>
          </button>

          <button className='btn-port2'>
            <a href='mailto' className='btn-online'>
              👤 Contact Me
            </a>
          </button>

          <button className='btn-port3'>
            <a href="Jennifer_Okafor_CV.pdf" download="Jennifer_CV.pdf" className='btn-outline'>
              
              📁 Download CV
            </a>
            </button>
        
       </div>       
        
        </div>
    
  )
}

export default Hero;
