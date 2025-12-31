"use client";
import React, { useState } from 'react';
import { motion, PanInfo } from 'framer-motion';
import '@/app/Styles/About.css';
import payloadContent from '@/data/PayloadContent.json';

export default function Experience() {
    const cards = payloadContent.experienceSection.cards;
    const [activeId, setActiveId] = useState('c1');
    const activeIndex = cards.findIndex(card => card.id === activeId);

    const paginate = (newDirection: number) => {
        const newIndex = (activeIndex + newDirection + cards.length) % cards.length;
        setActiveId(cards[newIndex].id);
    };

    const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const swipeThreshold = 20; // Very sensitive - even slight swipe changes card
        const velocityThreshold = 100; // Also consider velocity for quick flicks
        
        // Check velocity first for very quick swipes
        if (info.velocity.x > velocityThreshold) {
            paginate(-1);
        } else if (info.velocity.x < -velocityThreshold) {
            paginate(1);
        }
        // Then check offset for slower swipes
        else if (info.offset.x > swipeThreshold) {
            paginate(-1);
        } else if (info.offset.x < -swipeThreshold) {
            paginate(1);
        }
    };

    return (
        <motion.div 
            className="experience-container" 
            style={{ fontSize: '20px' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
        >
            {/* Desktop / Tablet Layout (vertical line) */}
            <motion.div 
                className="experience-desktop-layout"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2 }}
            >
                <div className="experience-desktop-content">
                    {/* Timeline Section (Text + Line) */}
                    <motion.div 
                        className="experience-timeline-section"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        {/* Text Container */}
                        <div className="experience-timeline-text-container">
                             {cards.map((card, index) => (
                                <div
                                    key={card.id}
                                    className="experience-timeline-text-item"
                                    style={{
                                        top: index === 0 ? '0%' : index === 1 ? '50%' : '100%',
                                        transform: index === 0 ? 'translateY(0)' : index === 1 ? 'translateY(-50%)' : 'translateY(-100%)',
                                        opacity: activeId === card.id ? 1 : 0,
                                        pointerEvents: activeId === card.id ? 'auto' : 'none'
                                    }}
                                >
                                    <p className="experience-timeline-text">
                                        {card.timelineContent}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Vertical Line Container */}
                        <div className="experience-vertical-line-container">
                             {/* Background Line */}
                             <div className="experience-background-line" />
                             
                             {/* Active Pill Indicator */}
                             <div 
                                 className="experience-active-pill"
                                 style={{
                                     top: activeIndex === 0 ? '0%' : activeIndex === 1 ? '50%' : '100%',
                                     transform: activeIndex === 0 ? 'translateY(0)' : activeIndex === 1 ? 'translateY(-50%)' : 'translateY(-100%)'
                                 }}
                             />
                        </div>
                    </motion.div>

                    {/* Cards Slider */}
                    <motion.div 
                        className="experience-cards-slider"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        {cards.map((card) => (
                            <div
                                key={card.id}
                                className={`experience-card ${activeId === card.id ? 'experience-card-active' : 'experience-card-inactive'}`}
                                onClick={() => setActiveId(card.id)}
                            >
                                {/* Background Image */}
                                <div 
                                    className="experience-card-bg"
                                    style={{ backgroundImage: `url(${card.bgImage})` }}
                                />
                                
                                {/* Gradient Overlay */}
                                <div className={`experience-card-gradient ${
                                     activeId === card.id ? 'experience-card-gradient-active' : 'experience-card-gradient-inactive'
                                }`} />

                                {/* ID Container - Top Center */}
                                <div className="experience-card-id-container">
                                    <div className="experience-card-id-circle">
                                        <span className="experience-card-id-number">
                                            {card.icon}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Container - Bottom */}
                                <div className={`experience-card-content ${
                                    activeId === card.id ? 'experience-card-content-active' : 'experience-card-content-inactive'
                                }`}>
                                    <h4 className="experience-card-title">
                                        {card.title}
                                    </h4>
                                    <p className="experience-card-description">
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                            ))}
                    </motion.div>
                </div>
            </motion.div>

            {/* Mobile Layout - Circular Carousel */}
            <motion.div 
                className="experience-mobile-layout"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2 }}
            >
                <div className="experience-mobile-content">
                    {/* Carousel Container */}
                    <motion.div 
                        className="experience-carousel-container"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        {/* Navigation Arrows */}
                        <div className="experience-nav-container">
                            <button
                                onClick={() => paginate(-1)}
                                className="experience-nav-button"
                                aria-label="Previous card"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="15 18 9 12 15 6"></polyline>
                                </svg>
                            </button>

                            {/* ID Bubble */}
                            <div className="experience-mobile-id-bubble">
                                <span className="experience-mobile-id-number">
                                    {cards[activeIndex].icon}
                                </span>
                            </div>

                            <button
                                onClick={() => paginate(1)}
                                className="experience-nav-button"
                                aria-label="Next card"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </button>
                        </div>

                        {/* Carousel Track */}
                        <div className="experience-carousel-track">
                            <motion.div
                                className="experience-carousel-motion"
                                style={{ 
                                    width: `${cards.length * 100}%`,
                                    touchAction: 'pan-y'
                                }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.1}
                                dragDirectionLock={true}
                                onDragEnd={handleDragEnd}
                                animate={{ 
                                    x: `-${activeIndex * (100 / cards.length)}%` 
                                }}
                                transition={{ 
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30
                                }}
                            >
                                {cards.map((card) => (
                                    <div
                                        key={card.id}
                                        className="experience-carousel-slide"
                                        style={{ width: `${100 / cards.length}%` }}
                                    >
                                        <div className="experience-mobile-card">
                                            {/* Background Image */}
                                            <div
                                                className="experience-mobile-card-bg"
                                                style={{ backgroundImage: `url(${card.bgImage})` }}
                                            />

                                            {/* Gradient Overlay */}
                                            <div className="experience-mobile-card-gradient" />

                                            {/* Content */}
                                            <div className="experience-mobile-card-content">
                                                <h4 className="experience-mobile-card-title">
                                                    {card.title}
                                                </h4>
                                                <p className="experience-mobile-card-description">
                                                    {card.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Dot Indicators */}
                    <motion.div 
                        className="experience-dot-indicators"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {cards.map((card, index) => (
                            <button
                                key={card.id}
                                onClick={() => setActiveId(card.id)}
                                className={`experience-dot ${
                                    activeIndex === index ? 'experience-dot-active' : 'experience-dot-inactive'
                                }`}
                                aria-label={`Go to card ${index + 1}`}
                            />
                        ))}
                    </motion.div>

                    {/* Timeline Text */}
                    <motion.p 
                        className="experience-mobile-timeline-text"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        {cards[activeIndex]?.timelineContent}
                    </motion.p>
                </div>
            </motion.div>
        </motion.div>
    );
}
