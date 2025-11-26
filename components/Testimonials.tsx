import React, { useEffect, useRef } from 'react';
import ScrollReveal from './ScrollReveal';
import { Testimonial } from '../types';

interface TestimonialsProps {
  onInView: () => void;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Elena V.",
    role: "VP Marketing",
    company: "Nexus Corp",
    quote: "It feels less like a website and more like a high-budget film. The retention numbers are insane."
  },
  {
    id: 2,
    name: "Marcus J.",
    role: "Founder",
    company: "Aether",
    quote: "We asked for 'premium'. Lumina gave us something that feels like it's from 2030."
  },
  {
    id: 3,
    name: "Sarah L.",
    role: "Product Lead",
    company: "Onyx",
    quote: "The fluid transitions hide loading times perfectly. The user experience is absolutely seamless."
  },
  {
    id: 4,
    name: "David K.",
    role: "Creative Director",
    company: "Prism",
    quote: "A masterclass in restraint and motion. They understood our need for silence amidst the noise."
  },
   {
    id: 5,
    name: "James R.",
    role: "CTO",
    company: "Velox",
    quote: "Performance metrics doubled after the redesign. The WebGL implementation is flawless."
  }
];

const Testimonials: React.FC<TestimonialsProps> = ({ onInView }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onInView();
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [onInView]);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 z-10 pointer-events-none min-h-[80vh] flex flex-col justify-center">
       <div className="w-full pointer-events-auto">
          
          <div className="px-6 md:px-24 mb-16">
             <ScrollReveal direction="left">
               <h2 className="font-display text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4 drop-shadow-lg">Echoes</h2>
               <p className="text-white/60 text-lg max-w-md font-light backdrop-blur-sm">Voices from the liquid web.</p>
             </ScrollReveal>
          </div>

          {/* Native Horizontal Scroll Container */}
          {/* overflow-x-auto allows native scrolling (touch/trackpad) */}
          {/* snap-x creates the snap effect when scrolling stops */}
          <div className="flex overflow-x-auto gap-6 md:gap-8 px-6 md:px-24 pb-12 snap-x snap-mandatory w-full hide-scrollbar">
            {TESTIMONIALS.map((t) => (
               <div 
                 key={t.id} 
                 className="snap-center shrink-0 w-[85vw] md:w-[500px] h-[400px] bg-navy-900/60 backdrop-blur-2xl border border-white/10 p-8 rounded-[2rem] shadow-2xl overflow-hidden group hover:border-white/20 transition-all duration-300 relative"
               >
                  {/* Internal Parallax Background Layer */}
                  <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
                      <div className="absolute top-[-10%] right-[-10%] w-56 h-56 bg-neon-blue/20 rounded-full blur-[60px] group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute bottom-[-10%] left-[-20%] w-64 h-64 bg-purple-500/20 rounded-full blur-[60px] group-hover:scale-110 transition-transform duration-700 delay-100" />
                  </div>

                  {/* Quote Mark */}
                  <div className="absolute -top-6 -left-4 text-neon-ice/5 font-serif text-[10rem] leading-[0] select-none pointer-events-none z-0">
                        "
                  </div>
                    
                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full justify-between">
                     <p className="text-white/95 font-light text-base md:text-xl leading-relaxed tracking-wide mt-6">
                       {t.quote}
                     </p>
                     
                     <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center text-lg font-bold text-neon-blue shadow-lg shrink-0">
                          {t.name.charAt(0)}
                        </div>
                        <div>
                            <div className="text-white font-bold text-base tracking-wide">{t.name}</div>
                            <div className="text-gray-400 text-xs uppercase tracking-widest font-medium">{t.company}</div>
                        </div>
                     </div>
                  </div>
               </div>
            ))}
            {/* Spacer for right padding visual */}
            <div className="w-6 shrink-0" />
          </div>

       </div>
       <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
       `}</style>
    </section>
  );
};

export default Testimonials;