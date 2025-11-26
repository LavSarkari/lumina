import React, { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface HeroProps {
  onInView: () => void;
}

const Hero: React.FC<HeroProps> = ({ onInView }) => {
  const ref = React.useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onInView();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onInView]);

  return (
    <section ref={ref} className="relative w-full h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 z-10 pointer-events-none">
      
      <div className="max-w-7xl mx-auto w-full pointer-events-auto">
        <ScrollReveal delay={0} direction="none" blur={true}>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[2px] w-12 bg-white/60 shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
            <span className="text-white/90 tracking-[0.4em] uppercase text-xs font-semibold">Morph The Web</span>
          </div>
        </ScrollReveal>

        <div className="overflow-visible py-4">
          <h1 className="font-display text-7xl md:text-9xl font-bold leading-[0.85] tracking-tighter text-white mb-8 mix-blend-overlay">
             <span className="inline-block opacity-0 animate-morph-reveal origin-bottom-left" style={{ animationDelay: '100ms' }}>LIQUID</span> <br />
             <span className="inline-block opacity-0 animate-morph-reveal origin-bottom-left text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-transparent opacity-80" style={{ animationDelay: '400ms' }}>REALITY</span>
          </h1>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12 mt-8">
          <ScrollReveal delay={800} direction="up" className="max-w-lg">
            <p className="text-white/80 text-xl md:text-2xl font-light leading-relaxed backdrop-blur-sm">
              We create digital experiences that feel alive. Where interface meets intuition, and logic dissolves into motion.
            </p>
          </ScrollReveal>

          {/* Morphing CTA Container */}
          <ScrollReveal delay={1000} direction="left">
             <button className="group relative overflow-hidden px-10 py-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl hover:bg-white/20 transition-all duration-700 ease-cinematic hover:scale-105 active:scale-95">
                <span className="relative z-10 text-white font-bold tracking-widest uppercase text-sm">Explore Vision</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
             </button>
          </ScrollReveal>
        </div>
      </div>

      <div className="absolute bottom-12 left-0 w-full flex justify-center pointer-events-none">
         <div className="animate-float p-4 rounded-full border border-white/10 backdrop-blur-md">
            <ArrowDown className="text-white w-5 h-5" />
         </div>
      </div>
    </section>
  );
};

export default Hero;