'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Heading from '@/app/Components/Section-headings/Heading';
import Image from 'next/image';
import '@/app/Styles/Offering.css';
import payloadContent from '@/data/PayloadContent.json';

export default function Counseling() {
  const offeringsContent = payloadContent.offeringsSection;
  const mbaContent = offeringsContent.mbaCounselling;
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);
  const isTouchDevice = useRef(false);
  const lastInteractionType = useRef<'touch' | 'mouse' | null>(null);

  // Detect if device supports touch
  useEffect(() => {
    isTouchDevice.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }, []);

  const handleCardClick = (index: number, eventType: 'touch' | 'mouse' = 'mouse') => {
    // Track the interaction type
    lastInteractionType.current = eventType;
    
    // Simple toggle behavior - works for both touch and mouse
    setActiveCardIndex(activeCardIndex === index ? null : index);
  };

  const handleMouseEnter = (index: number) => {
    // Only handle mouse events if:
    // 1. Not a touch device, OR
    // 2. Last interaction was mouse (not touch)
    if (!isTouchDevice.current || lastInteractionType.current === 'mouse') {
      setActiveCardIndex(index);
    }
  };

  const handleMouseLeave = () => {
    // Only handle mouse events if:
    // 1. Not a touch device, OR
    // 2. Last interaction was mouse (not touch)
    if (!isTouchDevice.current || lastInteractionType.current === 'mouse') {
      setActiveCardIndex(null);
    }
  };

  const handleTouchStart = () => {
    lastInteractionType.current = 'touch';
  };
  return (
    <motion.div 
      id="offerings" 
      className="offering-container" 
      style={{ fontSize: '20px' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="offering-inner-container">
        <motion.div 
          className="offering-heading-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <Heading 
            title={offeringsContent.heading.title} 
            subTitle={offeringsContent.heading.subtitle} 
            className=""
          />
        </motion.div>
        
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
                    MBA<br />Counselling
                  </h2>
                </div>
                <div className="offering-paragraph-container">
                  {mbaContent.paragraphs.map((paragraph, index) => (
                    <p key={index} className="offering-paragraph">
                      {paragraph}
                  </p>
                  ))}
                </div>
              </motion.div>
              <motion.div 
                className="offering-image-section"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <div className="offering-image-wrapper">
                  <Image
                    src={mbaContent.image}
                    alt="MBA Counselling"
                    width={600}
                    height={600}
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* What our consulting provides - Cards section */}
            <motion.div 
              className="offering-cards-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className="offering-cards-header">
                <h4 className="offering-cards-title">
                  {mbaContent.cardsHeader.title}
                </h4>
                <p className="offering-cards-subtitle">
                  {mbaContent.cardsHeader.subtitle}
                </p>
              </div>

              <div className="offering-cards-grid">
                {mbaContent.cards.map((card, index) => (
                <motion.div 
                    key={index}
                  className="offering-card-wrapper"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.5 + (index * 0.1) }}
                >
                  <div 
                    className={`offering-feature-card ${activeCardIndex === index ? 'offering-feature-card-active' : ''}`}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}
                    onTouchStart={handleTouchStart}
                    onClick={(e) => {
                      // On touch devices, prevent the click from also triggering mouse events
                      if (isTouchDevice.current) {
                        e.preventDefault();
                        handleCardClick(index, 'touch');
                      } else {
                        handleCardClick(index, 'mouse');
                      }
                    }}
                    style={{ touchAction: 'manipulation' }}
                  >
                    {/* Default Content */}
                    <div className={`offering-card-default-content ${activeCardIndex === index ? 'offering-card-content-hidden' : ''}`}>
                    <div className="offering-card-content">
                      <h4 className="offering-card-title">
                            {card.title}
                      </h4>
                      <p className="offering-card-description">
                            {card.description}
                      </p>
                    </div>
                    <div className="offering-card-icon-container">
                      <Image
                            src={card.icon}
                            alt={`${card.title} Icon`}
                        className="offering-card-icon"
                        width={110}
                        height={110}
                      />
                    </div>
                    <div className="offering-card-footer">
                          <span className="offering-card-read-more">{card.readMore}</span>
                      <div className="offering-card-arrow-button">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </div>
                    </div>
                  </div>

                    {/* Hover/Click Content Overlay */}
                    <div className={`offering-card-hover-content ${activeCardIndex === index ? 'offering-card-hover-content-visible' : ''}`}>
                      <p className="offering-card-hover-text">
                        {card.hoverContent}
                      </p>
                    </div>
                  </div>
                </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
