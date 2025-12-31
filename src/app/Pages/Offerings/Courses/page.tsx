'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import '@/app/Styles/Offering.css';
import payloadContent from '@/data/PayloadContent.json';

export default function Courses() {
  const coursesContent = payloadContent.offeringsSection.courses;
  const courses = coursesContent.launchingSoon.courses;
  const [activeIndex, setActiveIndex] = useState(2);

  const paginate = (newDirection: number) => {
    const newIndex = (activeIndex + newDirection + courses.length) % courses.length;
    setActiveIndex(newIndex);
  };

  return (
    <motion.div 
      className="offering-container" 
      style={{ fontSize: '20px' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="offering-inner-container">
        <div className="offering-content-wrapper">
          <div className="offering-content-section">
            <motion.div 
              className="offering-main-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <motion.div 
                className="offering-text-section"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <div className="offering-title-container">
                  <h2 className="offering-main-title">
                    {coursesContent.title}
                  </h2>
                </div>
                <div className="offering-paragraph-container">
                  {coursesContent.paragraphs.map((paragraph, index) => (
                    <p key={index} className="offering-paragraph">
                      {paragraph}
                  </p>
                  ))}
                </div>
              </motion.div>
              <motion.div 
                className="offering-courses-image-section"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <div className="offering-courses-image-wrapper">
                  <Image
                    src={coursesContent.image}
                    alt="Courses"
                    width={600}
                    height={600}
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Launching Soon Carousel */}
            <motion.div 
              className="offering-launching-soon-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className="offering-launching-header">
                <h3 className="offering-launching-title">
                  {coursesContent.launchingSoon.title}
                </h3>
                <div className="offering-launching-counter">
                  <span className="offering-counter-number">
                    0{activeIndex + 1}
                  </span>
                  <span className="offering-counter-separator">
                    /0{courses.length}
                  </span>
                </div>
              </div>
              <div className="offering-launching-divider"></div>

              <div className="offering-carousel-container">
                {/* Left Arrow */}
                <button
                  onClick={() => paginate(-1)}
                  className="offering-carousel-nav-button offering-carousel-nav-button-left"
                >
                  <div className="offering-carousel-nav-button-triangle"></div>
                </button>

                <div className="offering-carousel-cards-container">
                  <div className="offering-carousel-cards-wrapper">
                    {[-1, 0, 1].map((offset) => {
                      const index = (activeIndex + offset + courses.length) % courses.length;
                      const course = courses[index];
                      
                      return (
                        <motion.div
                          key={`${course.id}-${offset}`}
                          className="offering-carousel-card"
                          animate={{
                            scale: offset === 0 ? 1 : 0.85,
                            opacity: 1,
                            zIndex: offset === 0 ? 10 : 1,
                          }}
                          transition={{ type: 'spring', stiffness: 80, damping: 30 }}
                        >
                          <Image
                            src={course.image}
                            alt={course.title}
                            fill
                            className="object-cover"
                          />
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Arrow */}
                <button
                  onClick={() => paginate(1)}
                  className="offering-carousel-nav-button offering-carousel-nav-button-right"
                >
                  <div className="offering-carousel-nav-button-triangle"></div>
                </button>
              </div>

              <div className="offering-carousel-dots">
                {courses.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`offering-carousel-dot ${
                      activeIndex === index ? 'offering-carousel-dot-active' : 'offering-carousel-dot-inactive'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
