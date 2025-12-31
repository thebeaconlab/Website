'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface HeroHatAnimationProps {
  className?: string;
}

export default function HeroHatAnimation({ className = '' }: HeroHatAnimationProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Check on mount
    checkMobile();
    
    // Check on resize
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Check if loading is already complete (in case component mounts after loading finishes)
    const checkLoadingComplete = () => {
      const loadingOverlay = document.querySelector('.loading-overlay');
      if (!loadingOverlay || loadingOverlay.classList.contains('fade-out')) {
        // Loading is done or fading out, wait a bit for fade to complete
        setTimeout(() => {
          setLoadingComplete(true);
        }, 600);
      }
    };

    // Listen for loading complete event
    const handleLoadingComplete = () => {
      setLoadingComplete(true);
    };

    window.addEventListener('loadingComplete', handleLoadingComplete);
    
    // Check on mount in case loading already finished
    checkLoadingComplete();

    return () => {
      window.removeEventListener('loadingComplete', handleLoadingComplete);
    };
  }, []);

  // If mobile, render without animations
  if (isMobile) {
    return (
      <div className={`hero-hat-container ${className}`}>
        <img
          src="/Images/GradHat.svg"
          alt="Graduation Hat"
          className="hero-hat-image"
        />
      </div>
    );
  }

  // Desktop: render with animations (only start after loading is complete)
  return (
    <motion.div
      className={`hero-hat-container ${className}`}
      initial={{ 
        y: -180,
        opacity: 0,
        scale: 0.8
      }}
      animate={loadingComplete ? { 
        y: 0,
        opacity: 1,
        scale: 1
      } : {
        y: -180,
        opacity: 0,
        scale: 0.8
      }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 18,
        mass: 1,
        delay: loadingComplete ? 0.8 : 0, // Start after the text appears, but only if loading is complete
      }}
    >
      <motion.img
        src="/Images/GradHat.svg"
        alt="Graduation Hat"
        className="hero-hat-image"
        style={{ transformOrigin: "center bottom" }}
        animate={loadingComplete ? {
          rotate: [0, 20, 0]
        } : {
          rotate: 0
        }}
        transition={{
          rotate: {
            delay: loadingComplete ? 1.6 : 0, // Start after fall animation completes, but only if loading is complete
            duration: 0.5,
            ease: [0.43, 0.13, 0.23, 0.96], // Smooth ease for clean movement
            times: [0, 0.5, 1]
          }
        }}
      />
    </motion.div>
  );
}

