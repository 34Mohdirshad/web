import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      // Directly call the free FormSubmit API without needing a backend server
      const response = await fetch('https://formsubmit.co/ajax/mohdirshadmi36542@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          message: formData.message,
          _subject: `New Contact Request from ${formData.name}`
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({ type: 'success', message: 'Message sent successfully! We will get back to you soon.' });
        setFormData({ name: '', email: '', service: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.message || 'Something went wrong.' });
      }
    } catch (error) {
      console.error('Submit error:', error);
      setStatus({ type: 'error', message: 'Unable to send message. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-header text-center">
          <h1 className="text-gradient">Get in Touch</h1>
          <p>Have a project in mind? Let's build something amazing together.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info animate-fade-in">
            <div className="glass-card info-card">
              <h3>Contact Information</h3>
              <p className="mb-4">Fill up the form and our team will get back to you within 24 hours.</p>
              
              <div className="info-item">
                <Phone className="info-icon" />
                <span>+91 6306587078</span>
              </div>
              <div className="info-item">
                <Mail className="info-icon" />
                <span>hello@nexvion.com</span>
              </div>
              <div className="info-item">
                <MapPin className="info-icon" />
                <span>Aligarh, Uttar Pradesh 202001</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <form className="glass-card" onSubmit={handleSubmit}>
              {status.message && (
                <div className={`alert alert-${status.type}`}>
                  {status.message}
                </div>
              )}
              
              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  name="name" 
                  className="input-field" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  className="input-field" 
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label>Service Needed</label>
                <select 
                  name="service" 
                  className="input-field" 
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="">Select a service</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Custom Software">Custom Software</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Data Analytics">Data Analytics</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea 
                  name="message" 
                  className="input-field" 
                  rows="5" 
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
