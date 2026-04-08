import React from 'react';
import './Projects.css';

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>
      <div className="projects-grid">
        <div className="project-card">
          <h3>🌐 Personal Website</h3>
          <p>A single page website built with React featuring 
          multiple components and modern design.</p>
          <span className="tag">React</span>
          <span className="tag">CSS</span>
        </div>
        <div className="project-card">
          <h3>📱 Todo App</h3>
          <p>A simple todo application that helps manage 
          daily tasks efficiently.</p>
          <span className="tag">HTML</span>
          <span className="tag">JavaScript</span>
        </div>
        <div className="project-card">
          <h3>🎨 CSS Art</h3>
          <p>Creative designs and animations built purely 
          with CSS.</p>
          <span className="tag">CSS</span>
          <span className="tag">HTML</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;