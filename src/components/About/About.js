import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about" id="about">
      <h2>About Me</h2>
      <div className="about-content">
        <p>
          Hi! My name is Okuonghae Treasure Esosa. I am a passionate 
          student learning web development and building amazing things 
          with React.
        </p>
        <div className="about-details">
          <div className="detail-card">
            <h3>🎓 Education</h3>
            <p>Currently studying Computer Science</p>
          </div>
          <div className="detail-card">
            <h3>💻 Skills</h3>
            <p>HTML, CSS, JavaScript, React</p>
          </div>
          <div className="detail-card">
            <h3>🌍 Location</h3>
            <p>Nigeria</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;