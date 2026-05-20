import React from 'react';
import '../styles/Recommendations.css';

const Recommendations = () => {
  const reviews = [
    {
      id: 1,
      name: "Uzoma Nwaiwu",
      role: "Senior Engineering Lead",
      text: "An exceptional developer who brings precision and strong administrative logic to every frontend architecture. Her work on e-commerce setups and user layouts is incredibly clean and reliable."
    },
    {
      id: 2,
      name: "Alex Johnson",
      role: "Full-Stack Instructor",
      text: "Demonstrated top-tier technical capability throughout our software engineering workflows. Her ability to master complex React hook states and build massive widescreen panels is outstanding."
    },
    {
      id: 3,
      name: "Sarah Amadi",
      role: "Project Coordinator",
      text: "Incredibly organized, dedicated, and sharp. She blends business strategic leadership perfectly with code execution, making her an invaluable asset to any technical engineering team."
    }
  ];

  return (
    <div className='recommendations-section' id='recommendations'>
      <h1 className='rec-heading'>RECOMMENDATIONS</h1>
      <h3 className='rec-subheading'>
        Feedback and endorsements from technical instructors, peers, and industry colleagues 
        I have collaborated with on engineering solutions.
      </h3>

      
      <div className='marquee-viewport'>
        <div className='marquee-track'>
          
          
          {reviews.map((rev) => (
            <div className='recommendation-card' key={`orig-${rev.id}`}>
              <div className='rec-quote-icon'>“</div>
              <p className='rec-text'>{rev.text}</p>
              <div className='rec-author-info'>
                <h4>{rev.name}</h4>
                <span>{rev.role}</span>
              </div>
            </div>
          ))}

          
          {reviews.map((rev) => (
            <div className='recommendation-card' key={`dup-${rev.id}`}>
              <div className='rec-quote-icon'>“</div>
              <p className='rec-text'>{rev.text}</p>
              <div className='rec-author-info'>
                <h4>{rev.name}</h4>
                <span>{rev.role}</span>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Recommendations;