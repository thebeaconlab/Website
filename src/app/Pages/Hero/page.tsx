'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import HeroAnimation from '@/app/Components/Pages/HeroAnimation';
import HeroHatAnimation from '@/app/Components/Pages/HeroHatAnimation';
import '@/app/Styles/Hero.css';
import payloadContent from '@/data/PayloadContent.json';

export default function Hero() {
  const heroContent = payloadContent.heroSection;
    return (
      <div 
        id="hero"
        className="hero-container"
        style={{ fontSize: '20px' }}
      >
        {/* Desktop Layout */}
        <div className="hero-desktop">
          {/* Left side - Content */}
          <div className="hero-content">
          {/* Welcome text */}
          <motion.h3 
            className="hero-welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {heroContent.welcome}
          </motion.h3>
          
          {/* Main headline */}
          <div className="hero-headline-container">
            <motion.h1 
              className="hero-headline-primary"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            >
              Learn & <span className="hero-grow-wrapper">grow<HeroHatAnimation className="hero-hat-desktop" /></span>
            </motion.h1>
            <motion.h1 
              className="hero-headline-secondary"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            >
              together
            </motion.h1>
          </div>
          
          {/* Paragraph */}
          <motion.p 
            className="hero-paragraph"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          >
            {heroContent.paragraph}
          </motion.p>
  
          {/* Sign up button */}
          <motion.div 
            className="hero-button-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          >
            <Link href={heroContent.cta.url} className="hero-button" style={{ textDecoration: 'none', display: 'inline-block' }}>
              {heroContent.cta.label}
            </Link>
          </motion.div>
          </div>
          
          {/* Right side - Animation */}
          <motion.div 
            className="hero-animation-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <div className="hero-animation-wrapper">
              <HeroAnimation />
            </div>
          </motion.div>
        </div>

        {/* Mobile Layout */}
        <div className="hero-mobile">
          {/* Top - Animation */}
          <motion.div 
            className="hero-mobile-animation-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="hero-mobile-animation-wrapper">
              <HeroAnimation />
            </div>
          </motion.div>

          {/* Bottom - Content */}
          <div className="hero-mobile-content">
            {/* Main headline */}
            <div className="hero-mobile-headline-container">
              <motion.h1 
                className="hero-mobile-headline-primary"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              >
                Learn & <span className="hero-grow-wrapper-mobile">grow<HeroHatAnimation className="hero-hat-mobile" /></span>
              </motion.h1>
              <motion.h1 
                className="hero-mobile-headline-secondary"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              >
                together
              </motion.h1>
            </div>
            
            {/* Paragraph */}
            <motion.p 
              className="hero-mobile-paragraph"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
            >
              {heroContent.paragraph}
            </motion.p>
    
            {/* Sign up button */}
            <motion.div 
              className="hero-mobile-button-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            >
              <Link href={heroContent.cta.url} className="hero-mobile-button" style={{ textDecoration: 'none', display: 'inline-block' }}>
                {heroContent.cta.label}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }
  