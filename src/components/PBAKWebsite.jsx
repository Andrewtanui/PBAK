import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ObjectivesSection from './sections/ObjectivesSection';
import LeadershipSection from './sections/LeadershipSection';
import MembershipSection from './sections/MembershipSection';
import ActivitiesSection from './sections/ActivitiesSection';
// import ContactSection from './sections/ContactSection';
import Footer from './Footer';
import GlobalStyles from './GlobalStyles';

export default function PBAKWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'objectives', label: 'Objectives' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'membership', label: 'Membership' },
    { id: 'activities', label: 'Activities' }
    // { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF9', width: '100%', overflowX: 'hidden' }}>
      <GlobalStyles />
      
      <Navigation
        navItems={navItems}
        activeSection={activeSection}
        scrolled={scrolled}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        scrollToSection={scrollToSection}
      />

      <HeroSection scrollToSection={scrollToSection} />
      <AboutSection />
      <ObjectivesSection />
      <LeadershipSection />
      <MembershipSection />
      <ActivitiesSection />
      {/* <ContactSection /> */}
      <Footer />
    </div>
  );
}