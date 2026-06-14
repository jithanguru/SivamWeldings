import React from 'react';

export default function Gallery() {
  const projects = [
    { title: "Industrial Pipe Work", category: "Structural", image: "/gallery-1.png" },
    { title: "Custom Metal Gate", category: "Fabrication", image: "/gallery-2.png" },
    { title: "Heavy Machinery Repair", category: "Repair", image: "/gallery-3.png" },
    { title: "Steel Framework", category: "Structural", image: "/gallery-1.png" },
    { title: "Mobile Welding Service", category: "On-site", image: "/gallery-2.png" },
    { title: "Decorative Handrails", category: "Fabrication", image: "/gallery-3.png" }
  ];

  return (
    <section id="gallery" className="section-padding">
      <div className="container">
        <h2 className="section-title">
          Recent <span>Projects</span>
        </h2>
        
        <div className="gallery-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="gallery-item animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img src={project.image} alt={project.title} />
              <div className="gallery-overlay">
                <span className="gallery-category">{project.category}</span>
                <h3 className="gallery-title">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
