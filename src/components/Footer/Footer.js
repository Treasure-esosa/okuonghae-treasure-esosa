import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <h2>Contact Me</h2>
        <p>Feel free to reach out to me anytime!</p>
        <div className="contact-links">
          <a href="mailto:treasure@email.com">📧 treasure@email.com</a>
          <a href="https://github.com/treasureesosa">💻 GitHub</a>
          <a href="https://linkedin.com">🔗 LinkedIn</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Okuonghae Treasure Esosa. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;