import React from 'react';

export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
      
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      html, body {
        overflow-x: hidden;
        width: 100%;
        max-width: 100vw;
      }
      
      #root {
        overflow-x: hidden;
        width: 100%;
        max-width: 100vw;
      }
      
      body {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      }
      
      .heading-font {
        font-family: 'Outfit', sans-serif;
        font-weight: 700;
        letter-spacing: -0.03em;
      }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes slideIn {
        from {
          opacity: 0;
          transform: translateX(-20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes scaleIn {
        from {
          opacity: 0;
          transform: scale(0.95);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-15px); }
      }
      
      .fade-in-up {
        animation: fadeInUp 0.8s ease-out forwards;
      }
      
      .fade-in {
        animation: fadeIn 1s ease-out forwards;
      }
      
      .slide-in {
        animation: slideIn 0.7s ease-out forwards;
      }
      
      .scale-in {
        animation: scaleIn 0.6s ease-out forwards;
      }
      
      .float {
        animation: float 6s ease-in-out infinite;
      }
      
      .delay-100 { animation-delay: 0.1s; opacity: 0; }
      .delay-200 { animation-delay: 0.2s; opacity: 0; }
      .delay-300 { animation-delay: 0.3s; opacity: 0; }
      .delay-400 { animation-delay: 0.4s; opacity: 0; }
      .delay-500 { animation-delay: 0.5s; opacity: 0; }
      .delay-600 { animation-delay: 0.6s; opacity: 0; }
      
      .card-hover {
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .card-hover:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
      }
      
      .nav-link {
        position: relative;
        transition: all 0.3s ease;
      }
      
      .nav-link::before {
        content: '';
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 0;
        height: 2px;
        background: linear-gradient(90deg, #059669, #10b981);
        transition: width 0.3s ease;
      }
      
      .nav-link:hover::before,
      .nav-link.active::before {
        width: 100%;
      }
      
      .gradient-text {
        background: linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      
      .glass-card {
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.5);
      }
      
      @media (min-width: 768px) {
        .desktop-nav {
          display: flex !important;
        }
        .mobile-menu-btn {
          display: none !important;
        }
        .mobile-nav {
          display: none !important;
        }
        .hero-grid {
          grid-template-columns: 1fr 1fr !important;
        }
        .about-grid {
          grid-template-columns: 2fr 3fr !important;
        }
        .about-stats-grid {
          grid-template-columns: 1fr 1fr !important;
        }
        .footer-content {
          flex-direction: row !important;
        }
        .activities-grid {
          grid-template-columns: 1fr 1fr !important;
        }
        .activities-cards-grid {
          grid-template-columns: 1fr !important;
        }
      }
      
      @media (max-width: 767px) {
        .desktop-nav {
          display: none !important;
        }
        .mobile-menu-btn {
          display: block !important;
        }
      }
    `}</style>
  );
}