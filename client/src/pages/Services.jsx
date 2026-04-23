import React from 'react';
import { Database, Layout, Smartphone, Globe, Cloud, Shield } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    { icon: <Globe size={32} />, title: 'Web Development', desc: 'Premium, responsive, and blazing fast web applications built on modern stacks.' },
    { icon: <Smartphone size={32} />, title: 'Mobile Apps', desc: 'Cross-platform mobile applications for iOS and Android.' },
    { icon: <Layout size={32} />, title: 'UI/UX Design', desc: 'Beautiful, user-centric interfaces that drive engagement and retention.' },
    { icon: <Database size={32} />, title: 'Data Analytics', desc: 'Advanced dashboards and visualization to make sense of your data.' },
    { icon: <Cloud size={32} />, title: 'Cloud Solutions', desc: 'Scalable infrastructure and cloud deployment on AWS, Azure, or GCP.' },
    { icon: <Shield size={32} />, title: 'Cybersecurity', desc: 'Robust security audits and implementation to protect your digital assets.' },
  ];

  return (
    <div className="services-page">
      <div className="page-header text-center">
        <div className="container">
          <h1 className="text-gradient animate-fade-in">Our Services</h1>
          <p className="page-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
            We provide end-to-end technology solutions to help your business scale and succeed in the digital era.
          </p>
        </div>
      </div>

      <section className="services-list section">
        <div className="container">
          <div className="grid grid-cols-3">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="glass-card service-card animate-fade-in" 
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tech-stack section text-center">
        <div className="container">
          <h2>Technologies We Use</h2>
          <p className="mb-4">We leverage the latest technologies to deliver top-notch solutions.</p>
          <div className="tech-tags">
            <span>React</span><span>Node.js</span><span>Express</span><span>MongoDB</span>
            <span>Vite</span><span>Python</span><span>AWS</span><span>Docker</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
