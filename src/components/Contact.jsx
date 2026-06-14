import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <h2 className="section-title">
          Get in <span>Touch</span>
        </h2>
        
        <div className="contact-container">
          <div className="contact-info animate-fade-up">
            <div className="info-item">
              <div className="info-icon"><Phone /></div>
              <div className="info-content">
                <h4>Call Us</h4>
                <p>+1 (555) 123-4567</p>
                <p>Mon-Fri, 8:00 AM - 6:00 PM</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon"><Mail /></div>
              <div className="info-content">
                <h4>Email Us</h4>
                <p>info@ironforge.com</p>
                <p>quotes@ironforge.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon"><MapPin /></div>
              <div className="info-content">
                <h4>Visit Us</h4>
                <p>123 Metalwork Ave,</p>
                <p>Industrial District, NY 10001</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form glass-panel animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input type="text" className="form-control" placeholder="John" />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input type="text" className="form-control" placeholder="Doe" />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input type="tel" className="form-control" placeholder="(555) 000-0000" />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Service Required</label>
              <select className="form-control">
                <option>Custom Fabrication</option>
                <option>Structural Welding</option>
                <option>Mobile Welding / Repair</option>
                <option>Other</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-control" placeholder="Tell us about your project..."></textarea>
            </div>
            
            <button className="btn btn-primary submit-btn">
              Send Message <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
