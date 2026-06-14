import React from 'react';
import { Flame, Share2, Link, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <div className="logo footer-logo">
              <Flame size={24} color="var(--primary-color)" />
              Iron<span>Forge</span>
            </div>
            <p className="footer-desc">
              Premium welding and metal fabrication services. Built with precision, forged with strength.
            </p>
          </div>
          
          <div className="social-links">
            <a href="#" className="social-link"><Share2 size={20} /></a>
            <a href="#" className="social-link"><Link size={20} /></a>
            <a href="#" className="social-link"><Globe size={20} /></a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} IronForge Welding Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
