
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="logo">LOGO</a>

        <div className="nav-menu">
          <a
            href="#home"
            className={activeLink === 'home' ? 'active-link' : ''}
            onClick={() => setActiveLink('home')}
          >
            Home
          </a>
          <a
            href="#skills"
            className={activeLink === 'skills' ? 'active-link' : ''}
            onClick={() => setActiveLink('skills')}
          >
            Skills
          </a>
          <a
            href="#projects"
            className={activeLink === 'projects' ? 'active-link' : ''}
            onClick={() => setActiveLink('projects')}
          >
            Projects
          </a>

          <div className="social-icons">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">in</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">f</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">ig</a>
          </div>

          <a href="#connect" className="connect-btn">
            <span>Let’s Connect</span>
          </a>
        </div>
      </div>
    </nav>
  );
}