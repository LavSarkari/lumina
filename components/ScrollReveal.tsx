import React, { useRef, useEffect, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  threshold?: number;
  className?: string;
  delay?: number;
  blur?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  scale?: boolean;
  duration?: number;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  threshold = 0.1, 
  className = "", 
  delay = 0,
  blur = true,
  direction = 'up',
  scale = false,
  duration = 1000
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: threshold,
        rootMargin: "0px 0px -50px 0px" 
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  const getTransform = () => {
    if (isVisible) return 'translate3d(0,0,0) scale(1)';
    
    let transform = '';
    
    if (scale) transform += 'scale(0.95) ';
    
    switch (direction) {
      case 'up': transform += 'translate3d(0, 60px, 0)'; break;
      case 'down': transform += 'translate3d(0, -60px, 0)'; break;
      case 'left': transform += 'translate3d(60px, 0, 0)'; break;
      case 'right': transform += 'translate3d(-60px, 0, 0)'; break;
      default: break;
    }
    
    return transform;
  };

  return (
    <div
      ref={ref}
      style={{ 
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      className={`
        transform-gpu transition-all ease-cinematic will-change-transform
        ${isVisible ? 'opacity-100 filter-none' : `opacity-0 ${blur ? 'blur-lg' : ''}`}
        ${className}
      `}
    >
      <div 
        style={{ 
            transform: getTransform(),
            transitionDuration: `${duration + 200}ms`
        }}
        className="transition-transform ease-cinematic"
      >
        {children}
      </div>
    </div>
  );
};

export default ScrollReveal;