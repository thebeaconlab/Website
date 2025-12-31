'use client';

import { useState } from 'react';
import Heading from '@/app/Components/Section-headings/Heading';
import { motion, AnimatePresence } from 'framer-motion';
import '@/app/Styles/About.css';
import payloadContent from '@/data/PayloadContent.json';

export default function About() {
  const aboutContent = payloadContent.aboutSection;
  const aboutData = aboutContent.items;
  const [activeSection, setActiveSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [direction, setDirection] = useState(0);
  
  const contentVariants = {
    enter: (dir: number) => ({
      y: dir > 0 ? 30 : -30,
      opacity: 0,
      filter: 'blur(4px)'
    }),
    center: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)'
    },
    exit: (dir: number) => ({
      y: dir > 0 ? -30 : 30,
      opacity: 0,
      filter: 'blur(4px)'
    })
  };


  return (
    <motion.div 
      id="about" 
      className="about-container" 
      style={{ fontSize: '20px' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="about-inner-container">
        <motion.div 
          className="about-heading-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <Heading 
            title={aboutContent.heading.title} 
            subTitle={aboutContent.heading.subtitle} 
            className=""
          />
        </motion.div>
        
        {/* Desktop Layout */}
        <motion.div 
          className="about-desktop-layout"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="about-desktop-card">
            {/* Image Section - 40% */}
            <motion.div 
              className="about-desktop-image"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={aboutData[activeSection].image}
                  src={aboutData[activeSection].image}
                  alt={aboutData[activeSection].title}
                  custom={direction}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                />
              </AnimatePresence>
            </motion.div>

            {/* Content Section - 60% */}
            <motion.div 
              className="about-desktop-content"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="about-desktop-content-text">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeSection}
                    custom={direction}
                    variants={contentVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      y: { duration: 0.7, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] },
                      opacity: { duration: 0.6, ease: "easeOut" },
                      filter: { duration: 0.5, ease: "easeOut" }
                    }}
                  >
                    <h2 className="about-desktop-title">
                      {aboutData[activeSection].title}
                    </h2>
                    
                    <div className="about-desktop-paragraph-container">
                      {aboutData[activeSection].content.map((paragraph, index) => (
                        <motion.p 
                          key={index}
                          className="about-desktop-paragraph"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                          {paragraph}
                        </motion.p>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Indicators - Right Side */}
              <div className="about-desktop-indicators">
                {[0, 1, 2].map((index) => (
                  <motion.button
                    key={index}
                    onClick={() => {
                      if (!isScrolling) {
                        setIsScrolling(true);
                        setDirection(index > activeSection ? 1 : -1);
                        setActiveSection(index);
                        setTimeout(() => setIsScrolling(false), 1000);
                      }
                    }}
                    className="relative"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="about-indicator-circle"
                      initial={{ backgroundColor: index === 0 ? '#1E3A8A' : '#D1D5DB' }} 
                      animate={{
                        backgroundColor: index <= activeSection ? '#1E3A8A' : '#D1D5DB'
                      }}
                      transition={{ duration: 0.3 }}
                      style={{
                        boxShadow: index <= activeSection 
                          ? '0px 2px 8px rgba(30, 58, 138, 0.3)' 
                          : 'none'
                      }}
                    >
                      <span 
                        className="about-indicator-number about-indicator-number-desktop"
                        style={{ 
                          color: index <= activeSection ? '#FFFFFF' : '#6B7280'
                        }}
                      >
                        {index + 1}
                      </span>
                    </motion.div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Mobile Layout */}
        <motion.div 
          className="about-mobile-layout"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="about-mobile-card">
            {/* Image Section - Top with aspect-video */}
            <div className="about-mobile-image">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={aboutData[activeSection].image}
                  src={aboutData[activeSection].image}
                  alt={aboutData[activeSection].title}
                  custom={direction}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                />
              </AnimatePresence>
            </div>

            {/* Indicators - Horizontally centered between image and title */}
            <div className="about-mobile-indicators">
              {[0, 1, 2].map((index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    if (!isScrolling) {
                      setIsScrolling(true);
                      setDirection(index > activeSection ? 1 : -1);
                      setActiveSection(index);
                      setTimeout(() => setIsScrolling(false), 1000);
                    }
                  }}
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="about-indicator-circle"
                    initial={{ backgroundColor: index === 0 ? '#1E3A8A' : '#D1D5DB' }} 
                    animate={{
                      backgroundColor: index <= activeSection ? '#1E3A8A' : '#D1D5DB'
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                      boxShadow: index <= activeSection 
                        ? '0px 2px 8px rgba(30, 58, 138, 0.3)' 
                        : 'none'
                    }}
                  >
                    <span 
                      className="about-indicator-number about-indicator-number-mobile"
                      style={{ 
                        color: index <= activeSection ? '#FFFFFF' : '#6B7280'
                      }}
                    >
                      {index + 1}
                    </span>
                  </motion.div>
                </motion.button>
              ))}
            </div>

            {/* Content Section - Bottom */}
            <div className="about-mobile-content">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeSection}
                  custom={direction}
                  variants={contentVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    y: { duration: 0.7, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] },
                    opacity: { duration: 0.6, ease: "easeOut" },
                    filter: { duration: 0.5, ease: "easeOut" }
                  }}
                >
                  <h2 className="about-mobile-title">
                    {aboutData[activeSection].title}
                  </h2>
                  
                  <div className="about-mobile-paragraph-container">
                    {aboutData[activeSection].content.map((paragraph, index) => (
                      <motion.p 
                        key={index}
                        className="about-mobile-paragraph"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
