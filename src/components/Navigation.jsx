import React from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation({ navItems, activeSection, scrolled, isMenuOpen, setIsMenuOpen, scrollToSection }) {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(20px)',
      boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.08)' : 'none',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} className="fade-in">
            <img src="/logo/pbaklogo.png" alt="PBAK Logo" style={{ width: 64, height: 64 }} />
            <div>
              <h1 className="heading-font" style={{ fontSize: '1.5rem', color: '#065F46' }}>Plant Breeders Association of Kenya</h1>
              <p style={{ fontSize: '0.75rem', color: '#78716C', fontWeight: 500 }}>Est. 1996</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div style={{ display: 'none', gap: '2rem' }} className="desktop-nav">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`nav-link fade-in ${activeSection === item.id ? 'active' : ''}`}
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: activeSection === item.id ? '#059669' : '#57534E',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0.5rem 0',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-menu-btn"
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: '#059669',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: 12
            }}
          >
            {isMenuOpen ? <X style={{ width: 24, height: 24 }} /> : <Menu style={{ width: 24, height: 24 }} />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div style={{ marginTop: '1rem', paddingBottom: '1rem' }} className="fade-in mobile-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  borderRadius: 12,
                  fontWeight: 500,
                  background: activeSection === item.id ? '#059669' : 'transparent',
                  color: activeSection === item.id ? 'white' : '#57534E',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: '0.5rem'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}