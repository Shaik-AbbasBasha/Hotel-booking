import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Hotel, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Booking', path: '/booking' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav style={{
      padding: isScrolled ? '15px 0' : '25px 0',
      background: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: 'var(--transition)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'var(--gold-gradient)',
            padding: '8px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Hotel size={24} color="white" />
          </div>
          <span className="brand" style={{ 
            fontSize: '26px', 
            fontWeight: 'bold', 
            letterSpacing: '1px',
            color: isScrolled ? 'var(--secondary)' : (location.pathname === '/' ? 'white' : 'var(--secondary)')
          }}>GRAND LUXE</span>
        </Link>
        
        {/* Desktop Links */}
        <div style={{ display: 'none', gap: '40px', fontWeight: '500' }} className="desktop-nav">
          {navLinks.map(link => (
            <Link 
              key={link.path}
              to={link.path} 
              style={{ 
                color: isScrolled ? 'var(--secondary)' : (location.pathname === '/' ? 'white' : 'var(--secondary)'),
                position: 'relative',
                padding: '5px 0'
              }}
              className="nav-link"
            >
              {link.name}
              {location.pathname === link.path && (
                <span style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: 'var(--primary)',
                  borderRadius: '2px'
                }} />
              )}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ 
            display: 'block', 
            color: isScrolled ? 'var(--secondary)' : (location.pathname === '/' ? 'white' : 'var(--secondary)') 
          }}
          className="mobile-toggle"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'white',
          padding: '20px',
          boxShadow: 'var(--shadow-xl)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          zIndex: 999
        }}>
          {navLinks.map(link => (
            <Link 
              key={link.path}
              to={link.path} 
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ color: 'var(--secondary)', fontWeight: '600', fontSize: '18px' }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 769px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
        .nav-link:hover { color: var(--primary) !important; }
      `}} />
    </nav>
  );
};

export default Navbar;

