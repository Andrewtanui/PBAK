import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" style={{
      padding: '8rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #059669 100%)'
      }}></div>
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }}></div>
      
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="fade-in" style={{ color: 'rgba(236, 253, 245, 0.9)', fontWeight: 'bold', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Get in Touch
          </span>
          <h2 className="heading-font fade-in delay-100" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginTop: '1rem', marginBottom: '1.5rem', color: 'white' }}>
            Contact Us
          </h2>
          <p className="fade-in delay-200" style={{ fontSize: '1.25rem', color: 'rgba(236, 253, 245, 0.9)' }}>
            Join us in advancing plant breeding research in Kenya
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {[
            { icon: <Mail style={{ width: 32, height: 32 }} />, title: 'Email', value: 'info@pbak.or.ke' },
            { icon: <Phone style={{ width: 32, height: 32 }} />, title: 'Phone', value: '+254 XXX XXX XXX' },
            { icon: <MapPin style={{ width: 32, height: 32 }} />, title: 'Location', value: 'Nairobi, Kenya' }
          ].map((item, index) => (
            <div
              key={index}
              className="card-hover scale-in"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                padding: '2rem',
                borderRadius: 24,
                textAlign: 'center',
                color: 'white',
                animationDelay: `${index * 0.15}s`
              }}
            >
              <div style={{
                width: 64,
                height: 64,
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem'
              }}>
                {item.icon}
              </div>
              <h3 className="heading-font" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                {item.title}
              </h3>
              <p style={{ opacity: 0.9 }}>{item.value}</p>
            </div>
          ))}
        </div>
        
        <div className="fade-in-up delay-400" style={{
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '2.5rem',
          borderRadius: 24,
          maxWidth: 640,
          margin: '0 auto',
          color: 'white'
        }}>
          <h3 className="heading-font" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            Banking Details
          </h3>
          <div style={{ display: 'grid', gap: '1rem', textAlign: 'center' }}>
            <div>
              <p style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.25rem' }}>Bank</p>
              <p style={{ fontWeight: 600, fontSize: '1.125rem' }}>Cooperative Bank of Kenya</p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.25rem' }}>Account Name</p>
              <p style={{ fontWeight: 600, fontSize: '1.125rem' }}>Plant Breeders Association of Kenya</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}