import React from 'react';
import { Sprout } from 'lucide-react';

export default function MembershipSection() {
  return (
    <section id="membership" style={{
      padding: '8rem 0',
      background: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 50%, #FAFAF9 100%)'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="fade-in" style={{ color: '#059669', fontWeight: 'bold', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Join Us
          </span>
          <h2 className="heading-font fade-in delay-100" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginTop: '1rem', marginBottom: '1.5rem', color: '#1C1917' }}>
            Membership
          </h2>
          <p className="fade-in delay-200" style={{ fontSize: '1.25rem', color: '#57534E' }}>
            Join a community of over 200 plant breeding professionals
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          {[
            { label: 'Registration', price: 'KES 200', desc: 'One-time payment', featured: false },
            { label: 'Annual', price: 'KES 1,000', desc: 'Individual members', featured: false },
            { label: 'Corporate', price: 'KES 8,000', desc: 'Organizations', featured: false },
            { label: 'Lifetime', price: 'KES 10,000', desc: 'One-time payment', featured: true }
          ].map((item, index) => (
            <div
              key={index}
              className={`card-hover scale-in ${item.featured ? '' : 'glass-card'}`}
              style={{
                padding: '2rem',
                borderRadius: 24,
                textAlign: 'center',
                background: item.featured ? 'linear-gradient(135deg, #059669, #10b981)' : undefined,
                color: item.featured ? 'white' : '#1C1917',
                boxShadow: item.featured ? '0 12px 32px rgba(5, 150, 105, 0.3)' : '0 8px 24px rgba(0, 0, 0, 0.06)',
                animationDelay: `${index * 0.1}s`
              }}
            >
              <p style={{
                fontSize: '0.875rem',
                fontWeight: 'bold',
                marginBottom: '0.5rem',
                color: item.featured ? 'rgba(236, 253, 245, 0.9)' : '#059669'
              }}>
                {item.label}
              </p>
              <p style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem', lineHeight: 1 }}>
                {item.price}
              </p>
              <p style={{
                fontSize: '0.875rem',
                opacity: item.featured ? 0.9 : 0.7
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
        
        <div className="glass-card fade-in-up delay-400" style={{
          padding: '2.5rem',
          borderRadius: 24,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
        }}>
          <h3 className="heading-font" style={{ fontSize: '1.5rem', marginBottom: '2rem', color: '#1C1917', textAlign: 'center' }}>
            Corporate Members
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem'
          }}>
            {['KALRO', 'Continental Seeds', 'Lipton Tea Limited', 'Wambugu Farm'].map((member, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div className="card-hover" style={{
                  width: 80,
                  height: 80,
                  background: 'linear-gradient(135deg, rgba(236, 253, 245, 0.8), rgba(209, 250, 229, 0.8))',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
                }}>
                  <Sprout style={{ width: 40, height: 40, color: '#059669' }} />
                </div>
                <p style={{ fontWeight: 'bold', color: '#1C1917' }}>{member}</p>
                {index === 0 && <p style={{ fontSize: '0.75rem', color: '#059669', marginTop: '0.25rem' }}>Patron</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}