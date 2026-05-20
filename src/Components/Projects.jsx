import React from 'react';
import '../styles/Projects.css';


const Projects = () => {
  const projectData = [
    {
      id: 1,
      title: "E-Commerce Marketplace Web App",
      category: "React & Vite Project",
      description: "A complete frontend web application featuring an interactive product catalog grid, dynamic filtering options, and a functional sliding shopping cart drawer layout built entirely using React hooks.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop", 
      liveLink: "https://google.com", // Replace with your live assignment link
      githubLink: "https://github.com"
    },
    {
      id: 2,
      title: "Interactive Developer Portfolio",
      category: "Frontend Engineering",
      description: "A high-performance personal landing page engineered with advanced CSS grid alignments, custom animation tracks, and multi-device fluid layout structures to showcase technical capabilities.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop", 
      liveLink: "https://google.com",
      githubLink: "https://github.com"
    },
    {
      id: 3,
      title: "Task Management Assignment App",
      category: "JavaScript & CSS Build",
      description: "A functional state-driven application built as a core engineering assessment. Features CRUD data tracking pipelines, localized storage persistence, and neat status display updates.",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop", 
      liveLink: "https://google.com",
      githubLink: "https://github.com"
    }
  ];

  return (
    <div className='projects-section' id='projects'>
      <h1 className='projects-heading'>PROJECTS</h1>
      <h3 className='projects-subheading'>
        A showcase of web applications, technical engineering assignments, and responsive 
        interfaces built using modern development frameworks.
      </h3>

      <div className='projects-grid-container'>
        {projectData.map((project) => (
          <div className='project-card' key={project.id}>
            
      
            <div className='project-image-wrapper'>
              <img src={project.image} alt={project.title} />
              <div className='project-category-badge'>{project.category}</div>
            </div>

          
            <div className='project-info-content'>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              
          
              <div className='project-action-buttons'>
                <a href={project.liveLink} target="_blank" rel="noreferrer" className='btn-live'>
                  View Live 🔗
                </a>
                <a href={project.githubLink} target="_blank" rel="noreferrer" className='btn-code'>
                  Source Code
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;