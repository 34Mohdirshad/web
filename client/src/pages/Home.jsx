import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Layers, MonitorSmartphone, Code, Zap } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero flex-center">
        <div className="hero-bg">
          <div className="glow-circle top-left"></div>
          <div className="glow-circle bottom-right"></div>
        </div>
        <div className="container hero-content animate-fade-in">
          <h1>Next-Generation <br /> <span className="text-gradient">IT Services & Solutions</span></h1>
          <p className="hero-subtitle">
            We build modern, scalable, and beautifully designed web applications, custom software, and data-driven dashboards to accelerate your business.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">Start a Project <ChevronRight size={18} /></Link>
            <Link to="/services" className="btn btn-outline">Explore Services</Link>
          </div>
        </div>
      </section>

      {/* Services Highlight Section */}
      <section className="services-highlight section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="text-gradient">What We Do</h2>
            <p>Comprehensive solutions tailored for startups to enterprises.</p>
          </div>
          
          <div className="grid grid-cols-3">
            <div className="glass-card feature-card">
              <div className="feature-icon"><Code size={32} /></div>
              <h3>Custom Software</h3>
              <p>Scalable and secure custom applications built precisely for your unique business needs.</p>
            </div>
            <div className="glass-card feature-card">
              <div className="feature-icon"><MonitorSmartphone size={32} /></div>
              <h3>Web & Mobile Apps</h3>
              <p>Responsive, high-performance web applications using modern stacks like MERN.</p>
            </div>
            <div className="glass-card feature-card">
              <div className="feature-icon"><Layers size={32} /></div>
              <h3>Data & Analytics</h3>
              <p>Interactive dashboards and data visualization to turn your raw data into actionable insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us section">
        <div className="container">
          <div className="grid grid-cols-2" style={{ alignItems: 'center' }}>
            <div className="why-us-content">
              <h2>Why Choose <span className="text-gradient">Nexvion?</span></h2>
              <p>We blend stunning visual aesthetics with robust backend engineering. Our agile approach ensures rapid delivery without compromising quality.</p>
              <ul className="benefits-list">
                <li><Zap size={20} color="#3b82f6" /> Blazing Fast Performance</li>
                <li><Zap size={20} color="#3b82f6" /> Premium & Modern Designs</li>
                <li><Zap size={20} color="#3b82f6" /> Secure & Scalable Architecture</li>
                <li><Zap size={20} color="#3b82f6" /> 24/7 Support & Maintenance</li>
              </ul>
            </div>
            <div className="why-us-visual glass">
              <div className="mockup-window">
                <div className="mockup-header">
                  <span></span><span></span><span></span>
                </div>
                <div className="mockup-body">
                  <div className="skeleton-line full"></div>
                  <div className="skeleton-line full"></div>
                  <div className="skeleton-line partial"></div>
                  <br />
                  <div className="skeleton-box"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section text-center">
        <div className="container">
          <div className="glass-card cta-card">
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's discuss how Nexvion can bring your ideas to life.</p>
            <Link to="/contact" className="btn btn-primary mt-2">Get in Touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
