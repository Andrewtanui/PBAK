import React from 'react';
import { ArrowRight, Target, TrendingUp, Users, Sprout } from 'lucide-react';

export default function HeroSection({ scrollToSection }) {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '5rem',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 50%, #FAFAF9 100%)'
    }}>
      {/* Decorative Elements */}
      <div className="float" style={{
        position: 'absolute',
        top: 80,
        right: 40,
        width: 256,
        height: 256,
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        pointerEvents: 'none'
      }}></div>
      <div className="float" style={{
        position: 'absolute',
        bottom: 80,
        left: 40,
        width: 320,
        height: 320,
        background: 'radial-gradient(circle, rgba(5, 150, 105, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        animationDelay: '2s',
        pointerEvents: 'none'
      }}></div>
      
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '5rem 1.5rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4rem', alignItems: 'center' }} className="hero-grid">
          {/* Left Content */}
          <div>
            <div className="scale-in" style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              background: 'rgba(236, 253, 245, 0.8)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: 50,
              marginBottom: '1.5rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: '#059669'
            }}>
              🌱 Since 1996 • 200+ Members
            </div>
            
            <h1 className="heading-font fade-in-up delay-100" style={{
              fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              color: '#1C1917'
            }}>
              Plant Breeders<br />
              <span className="gradient-text">Association</span><br />
              <span style={{ color: '#44403C' }}>of Kenya</span>
            </h1>
            
            <p className="fade-in-up delay-200" style={{
              fontSize: '1.25rem',
              color: '#57534E',
              marginBottom: '2rem',
              lineHeight: 1.7
            }}>
              Advancing climate resilient varieties for food and nutritional security in Kenya
            </p>
            
            <div className="fade-in-up delay-300" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <button
                onClick={() => scrollToSection('about')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '1rem 2rem',
                  background: 'linear-gradient(135deg, #059669, #10b981)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 16,
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(5, 150, 105, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <span>Explore More</span>
                <ArrowRight style={{ width: 20, height: 20 }} />
              </button>
              <button
                onClick={() => scrollToSection('membership')}
                style={{
                  padding: '1rem 2rem',
                  background: 'white',
                  color: '#059669',
                  border: '2px solid #D1FAE5',
                  borderRadius: 16,
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = '#ECFDF5';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Join PBAK
              </button>
            </div>
          </div>
          
          {/* Right Stats Grid */}
          <div className="fade-in delay-400" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem'
          }}>
            <div className="glass-card card-hover" style={{
              gridColumn: '1 / -1',
              padding: '2rem',
              borderRadius: 24,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <Target style={{ width: 40, height: 40, color: '#059669' }} />
                <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#059669' }}>28+</span>
              </div>
              <p style={{ fontWeight: 600, color: '#44403C', marginBottom: '0.5rem' }}>Years of Excellence</p>
              <p style={{ fontSize: '0.875rem', color: '#78716C' }}>Serving Kenya's agricultural sector</p>
            </div>
            
            <div className="glass-card card-hover" style={{
              padding: '1.5rem',
              borderRadius: 24,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
            }}>
              <TrendingUp style={{ width: 32, height: 32, color: '#059669', marginBottom: '0.75rem' }} />
              <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1C1917', marginBottom: '0.25rem' }}>200+</p>
              <p style={{ fontSize: '0.875rem', color: '#57534E' }}>Active Members</p>
            </div>
            
            <div className="glass-card card-hover" style={{
              padding: '1.5rem',
              borderRadius: 24,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
            }}>
              <Users style={{ width: 32, height: 32, color: '#059669', marginBottom: '0.75rem' }} />
              <p style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1C1917', marginBottom: '0.25rem' }}>100%</p>
              <p style={{ fontSize: '0.875rem', color: '#57534E' }}>Non-Profit</p>
            </div>
            
            <div className="card-hover" style={{
              gridColumn: '1 / -1',
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #059669, #10b981)',
              borderRadius: 24,
              color: 'white',
              boxShadow: '0 8px 24px rgba(5, 150, 105, 0.3)'
            }}>
              <Sprout style={{ width: 40, height: 40, marginBottom: '0.75rem' }} />
              <p style={{ fontWeight: 600, marginBottom: '0.5rem', opacity: 0.9 }}>Patron Organization</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>KALRO</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}