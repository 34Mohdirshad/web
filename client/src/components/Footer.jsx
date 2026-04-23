import React from 'react';
import { Link } from 'react-router-dom';
import { Share2, Globe, MessageCircle, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <span className="text-gradient">Nexvion</span>
            </Link>
            <p className="footer-desc">
              Empowering businesses with modern IT services, custom software, and innovative tech solutions.
            </p>
            <div className="social-links">
              <a href="#"><MessageCircle size={20} /></a>
              <a href="#"><Globe size={20} /></a>
              <a href="https://www.linkedin.com/company/nexiondigital/?viewAsMember=true" target="_blank" rel="noopener noreferrer"><Share2 size={20} /></a>
              <a href="#"><Mail size={20} /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              <li><Link to="/services">Custom Software</Link></li>
              <li><Link to="/services">Web Development</Link></li>
              <li><Link to="/services">Data Analytics</Link></li>
              <li><Link to="/services">Dashboard Design</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Company</h3>
            <ul>
              <li><Link to="/">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/">Careers</Link></li>
              <li><Link to="/">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact Us</h3>
            <p>Aligarh, Uttar Pradesh 202001</p>
            <p>Email: hello@nexvion.com</p>
            <p>Phone: +91 6306587078</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nexvion. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
