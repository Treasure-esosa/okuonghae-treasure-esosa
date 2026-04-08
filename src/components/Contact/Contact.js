import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact" id="contact">
      <h2>Contact Me 📬</h2>
      <p className="contact-subtitle">Got a question? I'd love to hear from you!</p>

      {submitted ? (
        <div className="success-message">
          <h3>🎉 Thank you, {formData.name}!</h3>
          <p>Your message has been sent successfully. I'll get back to you soon!</p>
        </div>
      ) : (
        <div className="contact-form">
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            >
              <option value="">Select a subject</option>
              <option value="collaboration">Collaboration</option>
              <option value="hiring">Hiring</option>
              <option value="feedback">Feedback</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              rows="5"
            />
          </div>

          <button className="submit-btn" onClick={handleSubmit}>
            Send Message 
          </button>
        </div>
      )}
    </section>
  );
}

export default Contact;