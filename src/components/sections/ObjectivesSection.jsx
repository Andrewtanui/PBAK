import React from 'react';
import { Award, BookOpen, Sprout, Users } from 'lucide-react';

export default function ObjectivesSection() {
  const objectives = [
    {
      icon: <Award style={{ width: 28, height: 28 }} />,
      title: "Intellectual Property Rights",
      description: "Support plant breeders in pursuing their intellectual property rights in both public and private sectors"
    },
    {
      icon: <BookOpen style={{ width: 28, height: 28 }} />,
      title: "Research & Publication",
      description: "Promote plant breeding research and publication of research findings through seminars and training"
    },
    {
      icon: <Sprout style={{ width: 28, height: 28 }} />,
      title: "Variety Protection",
      description: "Promote registration and protection of new varieties of plants"
    },
    {
      icon: <Users style={{ width: 28, height: 28 }} />,
      title: "Government Advisory",
      description: "Advise the Government of Kenya on UPOV, NPTs, variety release, and seed certification matters"
    }
  ];

  return (
    <section id="objectives" style={{
      padding: '8rem 0',
      background: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 50%, #FAFAF9 100%)'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="fade-in" style={{ color: '#059669', fontWeight: 'bold', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            What We Do
          </span>
          <h2 className="heading-font fade-in delay-100" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginTop: '1rem', marginBottom: '1.5rem', color: '#1C1917' }}>
            Our Core Objectives
          </h2>
          <p className="fade-in delay-200" style={{ fontSize: '1.25rem', color: '#57534E', maxWidth: 640, margin: '0 auto' }}>
            Committed to advancing plant breeding research and protecting breeders' rights
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {objectives.map((obj, index) => (
            <div
              key={index}
              className="glass-card card-hover scale-in"
              style={{
                padding: '2rem',
                borderRadius: 24,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
                animationDelay: `${index * 0.15}s`
              }}
            >
              <div style={{
                width: 56,
                height: 56,
                background: 'linear-gradient(135deg, #059669, #10b981)',
                borderRadius: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                marginBottom: '1.5rem',
                boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)'
              }}>
                {obj.icon}
              </div>
              <h3 className="heading-font" style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#1C1917' }}>
                {obj.title}
              </h3>
              <p style={{ color: '#57534E', lineHeight: 1.7, fontSize: '0.9375rem' }}>
                {obj.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="glass-card fade-in-up delay-600" style={{
          marginTop: '3rem',
          padding: '2rem',
          borderRadius: 24,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
        }}>
          <h3 className="heading-font" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#1C1917' }}>
            Additional Objectives
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {[
              'Provide incentive and support through information, seminars, and training',
              'Promote conservation and control of plant genetic resources',
              'Advise on UPOV and international plant protection standards',
              'Support variety release and seed quality certification processes'
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ width: 8, height: 8, background: '#059669', borderRadius: '50%', marginTop: 8, flexShrink: 0 }}></div>
                <p style={{ color: '#44403C' }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}