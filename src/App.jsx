import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Home from './components/Home';
import Aboutme from './components/Aboutme';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contactus from './components/Contactus';
import Recommendations from './components/Recommendations';
import Footer from './components/Footer';

import './styles/Navbar.css';
import './styles/Hero.css';
import './styles/Aboutme.css';
import './styles/Contactus.css';
import './styles/Experience.css';
import './styles/skills.css';
import './index.css';

const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <Hero />
      <Aboutme />
      <Experience />
      <Projects />
      <Skills />
      <Recommendations />
      <Contactus />
      <Footer />
    </div>
  );
};

export default App;