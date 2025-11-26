import React, { useEffect } from 'react';
import ScrollReveal from './ScrollReveal';
import { Feature } from '../types';
import { Droplets, Shuffle, Waves, BrainCircuit, Layers, Smartphone } from 'lucide-react';

interface FeaturesProps {
  onInView: () => void;
}

const FEATURE_DATA: (Feature & { icon: React.ReactNode })[] = [
  {
    id: 1,
    title: "Liquid Physics",
    description: "Real-time fluid simulations running at 60fps on GPU.",
    prompt: "",
    icon: <Droplets className="w-full h-full text-neon-blue" strokeWidth={1} />
  },
  {
    id: 2,
    title: "Morph Navigation",
    description: "Seamless state transitions without page reloads.",
    prompt: "",
    icon: <Shuffle className="w-full h-full text-purple-400" strokeWidth={1} />
  },
  {
    id: 3,
    title: "Spatial Audio",
    description: "Soundscapes that react to scroll velocity and position.",
    prompt: "",
    icon: <Waves className="w-full h-full text-cyan-400" strokeWidth={1} />
  },
  {
    id: 4,
    title: "AI Synthesis",
    description: "Dynamic content generation tailored to user behavior.",
    prompt: "",
    icon: <BrainCircuit className="w-full h-full text-pink-400" strokeWidth={1} />
  },
  {
    id: 5,
    title: "Glassmorphism 2.0",
    description: "Multi-layered refractions with chromatic aberration.",
    prompt: "",
    icon: <Layers className="w-full h-full text-white" strokeWidth={1} />
  },
  {
    id: 6,
    title: "Haptic Feedback",
    description: "Tactile response on supported devices.",
    prompt: "",
    icon: <Smartphone className="w-full h-full text-indigo-400" strokeWidth={1} />
  }
];

const Features: React.FC<FeaturesProps> = ({ onInView }) => {
  const ref = React.useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onInView();
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [onInView]);

  return (
    <section ref={ref} className="relative py-32 px-6 md:px-12 lg:px-24 z-10 pointer-events-none min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full pointer-events-auto">
        <ScrollReveal className="mb-24 text-center">
           <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">The Engine</h2>
           <p className="text-gray-400 max-w-xl mx-auto text-lg">Under the hood of the liquid web.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {FEATURE_DATA.map((feature, i) => (
             <ScrollReveal key={feature.id} delay={i * 100} direction="up" scale={true} className="h-full">
               <div className="group relative h-full bg-navy-900/40 border border-white/5 hover:border-neon-blue/30 p-8 rounded-2xl transition-all duration-700 backdrop-blur-lg overflow-hidden hover:translate-y-[-10px]">
                 
                 {/* Internal Morph Gradient */}
                 <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-cinematic" />
                 
                 <div className="relative z-10 flex flex-col items-center text-center">
                   <div className="w-20 h-20 mb-6 rounded-2xl bg-black/20 border border-white/10 flex items-center justify-center p-4 shadow-inner group-hover:scale-110 transition-transform duration-500">
                      {feature.icon}
                   </div>
                   
                   <h3 className="text-xl font-bold text-white mb-3 font-display group-hover:text-neon-blue transition-colors">{feature.title}</h3>
                   <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                 </div>
               </div>
             </ScrollReveal>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Features;