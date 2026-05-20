import React from 'react';



const Navbar = () => {
  
  
  return (
    <nav className='navbar'>
      <div  className='navbar-container'>
        <h1 className='logo'>Okafor J.</h1>

        <ul className='nav-links'>
          <li><a href="#home">Home</a></li>
          <li><a href="#aboutme">About</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>     
          <li><a href="#skills">Skills</a></li>
         </ul> {/* Closes your nav links list */}

      {/* Hamburger Button (If you have one for mobile) */}
      {/* <button className="hamburger" id="hamburgerBtn">
        <span className="hmr"></span>
        <span className="hmr"></span>
        <span className="hmr"></span>
      </button> */}
      

    </div> 
  </nav>
);
};

export default Navbar;
