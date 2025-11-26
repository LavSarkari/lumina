import React, { useEffect } from 'react';
import ScrollReveal from './ScrollReveal';
import { ArrowRight } from 'lucide-react';

interface ContactProps {
  onInView: () => void;
}

const Contact: React.FC<ContactProps> = ({ onInView }) => {
  const ref = React.useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onInView();
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onInView]);

  return (
    <footer ref={ref} className="relative py-32 px-6 md:px-12 lg:px-24 z-10 pointer-events-none min-h-[80vh] flex flex-col justify-end">
       <div className="max-w-4xl mx-auto w-full text-center pointer-events-auto">
          <ScrollReveal direction="up" scale={true} duration={1000}>
             <h2 className="font-display text-6xl md:text-9xl font-bold text-white tracking-tighter mb-12 drop-shadow-2xl">
               Become <br /><span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">Fluid.</span>
             </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={300} direction="up">
             <div className="relative group max-w-xl mx-auto">
               <div className="absolute inset-0 bg-neon-blue/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
               <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="relative z-10 w-full bg-black/40 border border-white/20 rounded-full px-10 py-6 text-white text-xl placeholder:text-white/30 focus:outline-none focus:border-neon-blue focus:bg-black/60 transition-all duration-500 backdrop-blur-md"
               />
               <button className="absolute right-2 top-2 bottom-2 w-16 h-16 bg-white rounded-full flex items-center justify-center text-navy-900 z-20 shadow-lg transition-all duration-500 ease-cinematic hover:scale-110 hover:shadow-[0_0_30px_rgba(78,200,255,0.6)] hover:bg-neon-ice">
                  <ArrowRight size={24} />
               </button>
             </div>
          </ScrollReveal>
       </div>

       <div className="w-full pointer-events-auto border-t border-white/10 pt-12 mt-32 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-[0.2em] font-medium">
          <div>Lumina Digital © 2025</div>
          <div className="flex gap-12 mt-6 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">Legal</a>
             <a href="#" className="hover:text-white transition-colors">Twitter</a>
             <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
       </div>
    </footer>
  );
};

export default Contact;