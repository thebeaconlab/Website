'use client';

import { useState } from 'react';
import GenButton from '@/app/Components/Buttons/Button';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import Heading from '@/app/Components/Section-headings/Heading';
import '@/app/Styles/Vision.css';
import payloadContent from '@/data/PayloadContent.json';

export default function Vision() {
  const visionContent = payloadContent.visionSection;
  const [showInspiration, setShowInspiration] = useState(false);

  const toggleContent = () => {
    setShowInspiration(!showInspiration);
  };

  // Animation variants
  const contentVariants: Variants = {
    enter: {
      x: '-100%',
      opacity: 0,
      filter: 'blur(8px)',
    },
    center: {
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        x: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 1.1, ease: "easeInOut" },
        filter: { duration: 1.0, ease: "easeOut" },
        staggerChildren: 0.15,
      },
    },
    exit: {
      x: '-100%',
      opacity: 0,
      filter: 'blur(8px)',
      transition: {
        x: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.9, ease: "easeInOut" },
        filter: { duration: 0.8, ease: "easeIn" },
      },
    },
  };

  return (
    <motion.div 
      id="vision" 
      className="vision-outer-container" 
      style={{ fontSize: '20px' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      {/* Main container with thick border */}
      <div className="vision-main-container">
        {/* Top section with headings and divider - separate container */}
            <motion.div 
              className="vision-heading-wrapper"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <Heading 
              title={visionContent.heading.title} 
              subTitle={visionContent.heading.subtitle} 
                  className="vision-heading-inner"
              />
            </motion.div>

        {/* Flex container for content and external image - centered */}
                <div className="vision-flex-container">
                    {/* Image - Top on mobile, Right on desktop */}
                    <motion.div 
                      className="vision-image-container"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.img 
                                key={showInspiration ? "inspiration-img" : "vision-img"}
                                src={showInspiration ? visionContent.content.inspiration.image : visionContent.content.vision.image}
                                alt="Vision illustration" 
                                className={showInspiration ? "vision-image-ninety" : "vision-image-full"}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                                transition={{ 
                                    duration: 0.5,
                                    ease: "easeInOut"
                                }}
                            />
                        </AnimatePresence>
                    </motion.div>

                    {/* Content container - Bottom on mobile, Left on desktop */}
                    <motion.div 
                      className="vision-content-container"
                      layout
                      transition={{
                        layout: { 
                          duration: 1.8,
                          type: "spring",
                          bounce: 0.05,
                          damping: 25,
                          stiffness: 40,
                          mass: 1.5
                        }
                      }}
                    >
                        <motion.div 
                          className="vision-min-height-container"
                          layout
                          transition={{
                            layout: { 
                              duration: 1.5,
                              type: "spring",
                              bounce: 0.1,
                              damping: 20,
                              stiffness: 50,
                              mass: 1.2
                            }
                          }}
                        >
                          <AnimatePresence initial={false} mode="wait">
                              {!showInspiration ? (
                                  <motion.div 
                                      key="vision"
                                      variants={contentVariants}
                                      initial="enter"
                                      animate="center"
                                      exit="exit"
                                      className="vision-content-wrapper"
                                  >
                                      {/* Subheading */}
                                      <motion.h2 
                                          className="vision-subheading"
                                          initial={{ opacity: 0, y: 10 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ delay: 0.3, duration: 0.8 }}
                                      >
                                          <span className="vision-subheading-span">
                                            {visionContent.content.vision.subheading}
                                            <motion.span
                                              className="vision-highlight-span"
                                              initial={{ width: 0 }}
                                              whileInView={{ width: '100%' }}
                                              viewport={{ once: true }}
                                              transition={{
                                                duration: 1.5,
                                                delay: 0.2,
                                                ease: [0.16, 1, 0.3, 1]
                                              }}
                                            />
                                          </span>
                                      </motion.h2>

                                      {/* Content paragraphs */}
                                      <motion.div 
                                          className="vision-paragraph-container"
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          transition={{ delay: 0.6, duration: 0.8 }}
                                      >
                                          {visionContent.content.vision.paragraphs.map((paragraph, index) => (
                                          <motion.p
                                              key={index}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                              transition={{ delay: 0.8 + (index * 0.2), duration: 0.8 }}
                                          >
                                              {paragraph}
                                          </motion.p>
                                          ))}
                                      </motion.div>
                                  </motion.div>
                              ) : (
                                  <motion.div 
                                      key="inspiration"
                                      variants={contentVariants}
                                      initial="enter"
                                      animate="center"
                                      exit="exit"
                                      className="vision-content-wrapper"
                                  >
                                      {/* Subheading */}
                                      <motion.h2 
                                          className="vision-subheading"
                                          initial={{ opacity: 0, y: 10 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ delay: 0.3, duration: 0.8 }}
                                      >
                                          <span className="vision-subheading-span">
                                            {visionContent.content.inspiration.subheading}
                                            <motion.span
                                              className="vision-highlight-span"
                                              initial={{ width: 0 }}
                                              whileInView={{ width: '100%' }}
                                              viewport={{ once: true }}
                                              transition={{
                                                duration: 1.5,
                                                delay: 0.2,
                                                ease: [0.16, 1, 0.3, 1]
                                              }}
                                            />
                                          </span>
                                      </motion.h2>

                                      {/* Content paragraphs */}
                                      <motion.div 
                                          className="vision-paragraph-container"
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          transition={{ delay: 0.6, duration: 0.8 }}
                                      >
                                          {visionContent.content.inspiration.paragraphs.map((paragraph, index) => (
                                          <motion.p
                                              key={index}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                              transition={{ delay: 0.8 + (index * 0.2), duration: 0.8 }}
                                          >
                                              {paragraph}
                                          </motion.p>
                                          ))}
                                      </motion.div>
                                  </motion.div>
                              )}
                          </AnimatePresence>
                        </motion.div>

                        {/* Button - Bottom Right */}
                        <div className="vision-button-container">
                            <GenButton 
                                text={showInspiration ? visionContent.content.inspiration.buttonText : visionContent.content.vision.buttonText} 
                                onClick={toggleContent} 
                            />
                        </div>
                    </motion.div>
        </div>
      </div>
    </motion.div>
  );
}