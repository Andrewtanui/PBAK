import React from 'react';
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#1C1917', color: '#A8A29E', padding: '4rem 0 2rem' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* About Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: 48,
                height: 48,
                background: 'linear-gradient(135deg, #059669, #10b981)',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Leaf style={{ width: 28, height: 28, color: 'white' }} />
              </div>
              <div>
                <p className="heading-font" style={{ fontSize: '1.25rem', color: 'white' }}>PBAK</p>
                <p style={{ fontSize: '0.75rem', color: '#78716C' }}>Est. 1996</p>
              </div>
            </div>
            <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '1.5rem', color: '#D6D3D1' }}>
              Plant Breeders Association of Kenya - Advancing climate resilient varieties for food and nutritional security.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[
                { icon: <Facebook style={{ width: 18, height: 18 }} />, href: '#' },
                { icon: <Twitter style={{ width: 18, height: 18 }} />, href: '#' },
                { icon: <Linkedin style={{ width: 18, height: 18 }} />, href: '#' },
                { icon: <Instagram style={{ width: 18, height: 18 }} />, href: '#' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  style={{
                    width: 40,
                    height: 40,
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#A8A29E',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, #059669, #10b981)';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.borderColor = 'transparent';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.color = '#A8A29E';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="heading-font" style={{ fontSize: '1.125rem', color: 'white', marginBottom: '1.5rem' }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Our Objectives', href: '#objectives' },
                { label: 'Leadership', href: '#leadership' },
                { label: 'Membership', href: '#membership' },
                { label: 'Activities', href: '#activities' }
              ].map((link, index) => (
                <li key={index} style={{ marginBottom: '0.875rem' }}>
                  <a
                    href={link.href}
                    style={{
                      color: '#D6D3D1',
                      textDecoration: 'none',
                      fontSize: '0.9375rem',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.color = '#10b981';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.color = '#D6D3D1';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information Column */}
          <div>
            <h3 className="heading-font" style={{ fontSize: '1.125rem', color: 'white', marginBottom: '1.5rem' }}>
              Contact Us
            </h3>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{
                  width: 40,
                  height: 40,
                  background: 'rgba(5, 150, 105, 0.15)',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '1px solid rgba(5, 150, 105, 0.2)'
                }}>
                  <Mail style={{ width: 20, height: 20, color: '#10b981' }} />
                </div>
                <div>
                  <p style={{ fontSize: '0.8125rem', color: '#78716C', marginBottom: '0.25rem' }}>Email</p>
                  <a
                    href="mailto:info@pbak.or.ke"
                    style={{ color: '#D6D3D1', textDecoration: 'none', fontSize: '0.9375rem' }}
                    onMouseOver={(e) => e.currentTarget.style.color = '#10b981'}
                    onMouseOut={(e) => e.currentTarget.style.color = '#D6D3D1'}
                  >
                    info@pbak.or.ke
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{
                  width: 40,
                  height: 40,
                  background: 'rgba(5, 150, 105, 0.15)',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '1px solid rgba(5, 150, 105, 0.2)'
                }}>
                  <Phone style={{ width: 20, height: 20, color: '#10b981' }} />
                </div>
                <div>
                  <p style={{ fontSize: '0.8125rem', color: '#78716C', marginBottom: '0.25rem' }}>Phone</p>
                  <a
                    href="tel:+254XXXXXXXXX"
                    style={{ color: '#D6D3D1', textDecoration: 'none', fontSize: '0.9375rem' }}
                    onMouseOver={(e) => e.currentTarget.style.color = '#10b981'}
                    onMouseOut={(e) => e.currentTarget.style.color = '#D6D3D1'}
                  >
                    +254 XXX XXX XXX
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{
                  width: 40,
                  height: 40,
                  background: 'rgba(5, 150, 105, 0.15)',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '1px solid rgba(5, 150, 105, 0.2)'
                }}>
                  <MapPin style={{ width: 20, height: 20, color: '#10b981' }} />
                </div>
                <div>
                  <p style={{ fontSize: '0.8125rem', color: '#78716C', marginBottom: '0.25rem' }}>Location</p>
                  <p style={{ color: '#D6D3D1', fontSize: '0.9375rem' }}>Nairobi, Kenya</p>
                </div>
              </div>
            </div>
          </div>

          {/* Banking Details Column */}
          <div>
            <h3 className="heading-font" style={{ fontSize: '1.125rem', color: 'white', marginBottom: '1.5rem' }}>
              Banking Details
            </h3>
            <div style={{
              background: 'rgba(5, 150, 105, 0.1)',
              border: '1px solid rgba(5, 150, 105, 0.2)',
              borderRadius: 16,
              padding: '1.5rem'
            }}>
              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.8125rem', color: '#78716C', marginBottom: '0.375rem' }}>Bank</p>
                <p style={{ color: '#D6D3D1', fontSize: '0.9375rem', fontWeight: 600 }}>Cooperative Bank of Kenya</p>
              </div>
              <div>
                <p style={{ fontSize: '0.8125rem', color: '#78716C', marginBottom: '0.375rem' }}>Account Name</p>
                <p style={{ color: '#D6D3D1', fontSize: '0.9375rem', fontWeight: 600 }}>Plant Breeders Association of Kenya</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: 1,
          background: 'rgba(255, 255, 255, 0.1)',
          marginBottom: '2rem'
        }}></div>

        {/* Bottom Footer */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'center'
        }} className="footer-bottom">
          <div>
            <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: '#D6D3D1' }}>
              © 2025 Plant Breeders Association of Kenya. All rights reserved.
            </p>
            <p style={{ fontSize: '0.8125rem', color: '#78716C' }}>
              Non-profit, Non-political Organization • Patron: KALRO
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, index) => (
              <a
                key={index}
                href="#"
                style={{
                  fontSize: '0.8125rem',
                  color: '#78716C',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = '#10b981'}
                onMouseOut={(e) => e.currentTarget.style.color = '#78716C'}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row !important;
            text-align: left !important;
          }
        }
      `}</style>
    </footer>
  );
}