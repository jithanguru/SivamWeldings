import React from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg"></div>
      
      {/* Animated sparks effect in background */}
      <div className="hero-sparks">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="spark" 
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              '--tx': `${(Math.random() - 0.5) * 200}px`,
              '--ty': `${(Math.random() - 0.5) * 200}px`
            }}
          ></div>
        ))}
      </div>

      <div className="container">
        <div className="hero-content animate-fade-up">
          <div className="hero-badge">Premium Welding Services</div>
          <h1 className="hero-title">
            Forging Strength <br />
            With <span>Precision</span>
          </h1>
          <p className="hero-desc">
            We deliver top-tier custom fabrication, structural welding, and mobile repair services. 
            Built to last, crafted with excellence.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Get a Free Quote <ArrowRight size={20} />
            </a>
            <a href="tel:+1234567890" className="btn btn-outline">
              <PhoneCall size={20} /> Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
