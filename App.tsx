import React, { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import LiquidEther from './components/LiquidEther';

const SECTIONS = ['Hero', 'About', 'Features', 'Testimonials', 'Contact'];

// CONSTANT BACKGROUND CONFIGURATION (Does not change on scroll)
const BACKGROUND_CONFIG = {
  colors: ['#5227FF', '#FF9FFC', '#B19EEF'],
  mouseForce: 40,
  viscous: 10
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState(0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-navy-950 text-white selection:bg-neon-blue selection:text-navy-950 font-sans overflow-x-hidden">
      
      {/* --- FIXED LIQUID MORPH BACKGROUND --- */}
      <div className="fixed inset-0 z-0 w-full h-full pointer-events-none">
         <LiquidEther
            colors={BACKGROUND_CONFIG.colors}
            mouseForce={BACKGROUND_CONFIG.mouseForce}
            viscous={BACKGROUND_CONFIG.viscous}
            cursorSize={120}
            isViscous={true}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.35} // Optimization for performance
            autoDemo={true}
            autoSpeed={0.3}
            autoIntensity={1.5}
         />
         {/* Texture Overlay for Cinematic Grain */}
         <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-8 mix-blend-difference text-white">
         <div className="text-xl font-bold tracking-[0.2em] uppercase">Lumina</div>
         <div className="hidden md:flex gap-12 text-sm font-medium tracking-widest uppercase">
            {SECTIONS.map((section, idx) => (
              <button 
                key={section} 
                onClick={() => scrollToSection(section)}
                className={`transition-all duration-500 ${activeSection === idx ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}
              >
                {section}
              </button>
            ))}
         </div>
         <button className="text-sm font-bold uppercase tracking-widest border-b border-white pb-1 hover:text-neon-ice hover:border-neon-ice transition-colors">
           Start Project
         </button>
      </nav>

      {/* --- SCROLL INDICATOR --- */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4 mix-blend-overlay">
        {SECTIONS.map((section, idx) => (
          <button 
            key={idx} 
            onClick={() => scrollToSection(section)}
            className={`w-1 transition-all duration-700 ease-cinematic rounded-full bg-white 
              ${activeSection === idx ? 'h-12 opacity-100' : 'h-1 opacity-20'}
            `}
          />
        ))}
      </div>

      {/* --- CONTENT LAYOUT --- */}
      <main className="relative z-10">
        <div id="Hero"><Hero onInView={() => setActiveSection(0)} /></div>
        <div id="About"><About onInView={() => setActiveSection(1)} /></div>
        <div id="Features"><Features onInView={() => setActiveSection(2)} /></div>
        <div id="Testimonials"><Testimonials onInView={() => setActiveSection(3)} /></div>
        <div id="Contact"><Contact onInView={() => setActiveSection(4)} /></div>
      </main>
      
    </div>
  );
};

export default App;