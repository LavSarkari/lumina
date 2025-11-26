import React, { useEffect } from 'react';
import ScrollReveal from './ScrollReveal';

interface AboutProps {
  onInView: () => void;
}

const About: React.FC<AboutProps> = ({ onInView }) => {
  const ref = React.useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onInView();
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [onInView]);

  return (
    <section ref={ref} className="relative py-32 md:py-48 px-6 md:px-12 lg:px-24 z-10 pointer-events-none min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full pointer-events-auto flex flex-col items-center text-center">
        
        {/* Content */}
        <div className="relative w-full">
           <ScrollReveal direction="up" threshold={0.2} duration={1200} className="flex justify-center">
             <h2 className="font-display text-5xl md:text-8xl font-bold text-white mb-12 leading-tight drop-shadow-lg">
               Form follows <br/>
               <span className="text-neon-ice/80 italic">Flow.</span>
             </h2>
           </ScrollReveal>
           
           <ScrollReveal direction="up" delay={200} threshold={0.2} duration={1200} className="flex justify-center">
             <div className="space-y-8 text-white/90 font-light text-xl md:text-2xl leading-relaxed p-8 md:p-12 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl max-w-3xl">
               <p>
                 Traditional web design is static. We build ecosystems that breathe. 
                 By simulating fluid dynamics in code, we create interfaces that feel natural, not programmed.
               </p>
             </div>
           </ScrollReveal>

           <div className="mt-16 flex gap-4 md:gap-8 max-w-2xl mx-auto">
              {[1, 2, 3].map((i) => (
                <ScrollReveal key={i} delay={400 + (i * 100)} direction="up" scale={true} className="flex-1">
                   <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                      <div className="h-full bg-gradient-to-r from-neon-blue to-white w-full animate-pulse-slow origin-left" style={{ animationDelay: `${i * 0.5}s`}} />
                   </div>
                </ScrollReveal>
              ))}
           </div>
        </div>

      </div>
    </section>
  );
};

export default About;