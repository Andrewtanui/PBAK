import React from 'react';
import { BookOpen, Award } from 'lucide-react';

export default function ActivitiesSection() {
  return (
    <section id="activities" style={{ padding: '8rem 0', background: 'white' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="fade-in" style={{ color: '#059669', fontWeight: 'bold', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Impact
          </span>
          <h2 className="heading-font fade-in delay-100" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginTop: '1rem', marginBottom: '1.5rem', color: '#1C1917' }}>
            Our Activities
          </h2>
          <p className="fade-in delay-200" style={{ fontSize: '1.25rem', color: '#57534E' }}>
            Actively involved in shaping Kenya's agricultural policy and research
          </p>
        </div>
        
        <div style={{ display: 'grid', gap: '2rem' }} className="activities-grid">
          <div className="glass-card fade-in-up" style={{
            padding: '2.5rem',
            borderRadius: 24,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
          }}>
            <h3 className="heading-font" style={{ fontSize: '1.5rem', color: '#1C1917', marginBottom: '1.5rem' }}>
              Policy Participation
            </h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {[
                'National Performance Trials Committee (NPTC) and National Variety Release Committee (NVRC)',
                'Review of Seeds and Plant Varieties (Plant Breeder\'s Rights) Regulations, 2022',
                'Review of Seeds and Plant Varieties (Vegetatively Propagating Seeds) Regulations, 2023',
                'Development of Community and Farmers\' Rights framework, 2024',
                'Contribution to Kenya Seed Policy development'
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div style={{ width: 8, height: 8, background: '#059669', borderRadius: '50%', marginTop: 8, flexShrink: 0 }}></div>
                  <p style={{ color: '#44403C' }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div style={{ display: 'grid', gap: '2rem' }} className="activities-cards-grid">
            <div className="card-hover fade-in-up delay-200" style={{
              background: 'linear-gradient(135deg, #059669, #10b981)',
              padding: '2.5rem',
              borderRadius: 24,
              color: 'white',
              boxShadow: '0 12px 32px rgba(5, 150, 105, 0.3)'
            }}>
              <BookOpen style={{ width: 48, height: 48, marginBottom: '1rem' }} />
              <h3 className="heading-font" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                Plant Breeding Book
              </h3>
              <p style={{ opacity: 0.9, lineHeight: 1.7 }}>
                Currently compiling a comprehensive Plant Breeding Book with chapters on tea, maize, and rice
              </p>
            </div>
            
            <div className="glass-card card-hover fade-in-up delay-300" style={{
              padding: '2.5rem',
              borderRadius: 24,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
            }}>
              <Award style={{ width: 48, height: 48, color: '#059669', marginBottom: '1rem' }} />
              <h3 className="heading-font" style={{ fontSize: '1.5rem', color: '#1C1917', marginBottom: '1rem' }}>
                Upcoming Events
              </h3>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 8, height: 8, background: '#059669', borderRadius: '50%', flexShrink: 0 }}></div>
                  <p style={{ color: '#44403C' }}>Plant Breeders Conference (Early 2026)</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 8, height: 8, background: '#059669', borderRadius: '50%', flexShrink: 0 }}></div>
                  <p style={{ color: '#44403C' }}>African Plant Breeders Association (Nairobi, 2027)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}