import React from 'react';

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: '8rem 0', background: 'white' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }} className="about-grid">
          <div>
            <span className="slide-in" style={{ color: '#059669', fontWeight: 'bold', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              About Us
            </span>
            <h2 className="heading-font slide-in delay-100" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginTop: '1rem', marginBottom: '1.5rem', color: '#1C1917' }}>
              Shaping Kenya's Agricultural Future
            </h2>
            <div className="slide-in delay-200" style={{ width: 80, height: 4, background: 'linear-gradient(90deg, #059669, #10b981)', borderRadius: 2 }}></div>
          </div>
          
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div className="glass-card fade-in-up delay-300" style={{
              padding: '2rem',
              borderRadius: 24,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
            }}>
              <p style={{ fontSize: '1.125rem', color: '#44403C', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                The <strong style={{ color: '#059669' }}>Plant Breeders Association of Kenya (PBAK)</strong> is a professional organization advising the Government of Kenya on matters pertaining to National Performance Trials (NPTs), plant variety release, seed quality assurance and certification, plant breeders' rights, farmers' rights, and varietal benefit sharing.
              </p>
              <p style={{ fontSize: '1.125rem', color: '#44403C', lineHeight: 1.8 }}>
                PBAK plays a significant role in availing climate resilient varieties and their seeds for food and nutritional security, aligned with the government's <strong style={{ color: '#059669' }}>Bottom-Up Economic Transformation Agenda (BETA)</strong>.
              </p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }} className="about-stats-grid">
              <div className="fade-in-up delay-400" style={{
                background: 'rgba(236, 253, 245, 0.5)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                padding: '1.5rem',
                borderRadius: 20
              }}>
                <h3 style={{ fontWeight: 'bold', color: '#065F46', marginBottom: '1rem', fontSize: '1.125rem' }}>Our Membership</h3>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  {[
                    'Public organizations (KALRO, Universities)',
                    'Private seed companies',
                    'International research organizations (CGIAR)',
                    'Individual breeders and NGOs'
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                      <div style={{ width: 6, height: 6, background: '#059669', borderRadius: '50%', marginTop: 8, flexShrink: 0 }}></div>
                      <span style={{ color: '#44403C' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="fade-in-up delay-500" style={{
                background: 'linear-gradient(135deg, #059669, #10b981)',
                padding: '1.5rem',
                borderRadius: 20,
                color: 'white'
              }}>
                <h3 style={{ fontWeight: 'bold', marginBottom: '1rem', fontSize: '1.125rem' }}>Established</h3>
                <p style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '0.5rem', lineHeight: 1 }}>1996</p>
                <p style={{ opacity: 0.9, marginBottom: '1rem' }}>Registered with Registrar of Societies</p>
                <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.3)' }}>
                  <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Non-political • Non-profit</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}