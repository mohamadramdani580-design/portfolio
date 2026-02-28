import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';

const Navbar = ({ theme, toggleTheme, lang, toggleLang, t }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.home, href: '#home' },
    { name: t.about, href: '#about' },
    { name: t.skills, href: '#skills' },
    { name: t.experience, href: '#experience' },
    { name: t.projects, href: '#projects' },
    { name: t.contact, href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 glass shadow-lg' : 'py-6 bg-transparent'}`}
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 50,
        padding: scrolled ? '0.8rem 2rem' : '1.2rem 2rem',
        background: scrolled ? 'var(--glass)' : 'transparent',
        backdropFilter: scrolled ? 'var(--glass-blur)' : 'none',
        borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
        display: 'flex',
        justifyContent: 'center',
        transition: 'all 0.3s ease'
      }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }} className="logo-container">
          <div style={{
            fontSize: '1.8rem',
            fontWeight: 800,
            fontFamily: 'Outfit',
            letterSpacing: '-1px',
            background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            position: 'relative',
            display: 'inline-block'
          }}>
            MR<span style={{ WebkitTextFillColor: 'hsl(var(--primary))' }}>.</span>
          </div>
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {/* Desktop Menu */}
          <div className="hidden md-flex" style={{ display: 'flex', gap: '1.5rem' }}>
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} style={{ textDecoration: 'none', color: 'hsl(var(--foreground))', fontWeight: 500, transition: 'color 0.3s' }} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingLeft: '1rem', borderLeft: '1px solid var(--glass-border)' }}>
            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              className="btn-icon"
              title={lang === 'fr' ? 'Switch to English' : 'Passer en Français'}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'hsl(var(--foreground))',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}
            >
              <Globe size={18} />
              <span>{lang.toUpperCase()}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="btn-icon"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'hsl(var(--foreground))',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Toggle */}
      <div className="md-hidden" style={{ display: 'none' }}>
        {/* Add mobile menu logic if needed, but keeping it simple for now */}
      </div>

      <style>{`
        .nav-link:hover { color: hsl(var(--primary)) !important; }
        .logo-container {
          transition: transform 0.3s ease;
        }
        .logo-container:hover {
          transform: scale(1.05);
        }
        .logo-container:active {
          transform: scale(0.95);
        }
        @media (max-width: 768px) {
          .hidden { display: none !important; }
        }
      `}</style>
    </nav >
  );
};

export default Navbar;
