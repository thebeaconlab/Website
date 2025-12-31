'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroAnimation() {
  const ringRef = useRef(null);
  const brainRef = useRef(null);
  
  useEffect(() => {
    // Brain animation
    gsap.fromTo(
      brainRef.current,
      { 
        scale: 0.92, 
        opacity: 0.85,
        filter: "brightness(1.1) blur(2px)" 
      },
      { 
        scale: 1, 
        opacity: 1, 
        filter: "brightness(1) blur(0px)",
        duration: 1.5,
        ease: "power2.out"
      }
    );
    
    // Ring rotation animation only - no expansion or heartbeat
    gsap.to(ringRef.current, {
      rotate: 360,
      duration: 120,
      ease: "none",
      repeat: -1
    });
    
    // Cleanup function
    return () => {
      gsap.killTweensOf(ringRef.current);
      gsap.killTweensOf(brainRef.current);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Ring SVG with animation (Behind) */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        ref={ringRef}
        style={{ 
          opacity: 1,
          transformOrigin: "center center",
          willChange: "transform"
        }}
      >
        <div className="w-full max-w-lg">
          <img 
            src="/Images/Ring-Hero02.svg" 
            alt="Educational Items Ring" 
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Brain SVG (Front) */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="w-[48%] h-auto flex items-center justify-center">
          <img 
            ref={brainRef}
            src="/Images/nuralBrain-Hero02.svg" 
            alt="Neural Brain" 
            className="w-full h-auto"
            style={{ 
              opacity: 1, 
              filter: "brightness(1.1)",
              transform: "scale(1.2)"
            }}
          />
        </div>
      </div>
    </div>
  );
}

