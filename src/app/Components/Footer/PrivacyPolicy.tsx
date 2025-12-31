'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import payloadContent from '@/data/PayloadContent.json';
import '@/app/Styles/Footer.css';

interface PrivacyPolicyProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicy({ isOpen, onClose }: PrivacyPolicyProps) {
  const privacyContent = payloadContent.privacyPolicy;

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="privacy-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="privacy-modal"
            initial={{ opacity: 0, scale: 0.95, x: '-50%', y: '-50%' }}
            animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
            exit={{ opacity: 0, scale: 0.95, x: '-50%', y: '-50%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
            }}
          >
            {/* Header */}
            <div className="privacy-header">
              {/* Logo and Name */}
              <div className="privacy-logo-container">
                <Image
                  src="/assets/Logo/Logo.svg"
                  alt="The Beacon Lab Logo"
                  width={40}
                  height={40}
                  className="privacy-logo"
                />
                <span className="privacy-logo-text">
                  {payloadContent.site.name.toUpperCase()}
                </span>
              </div>

              {/* Close Button */}
              <button
                className="privacy-close-button"
                onClick={onClose}
                aria-label="Close privacy policy"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Thin HR Line */}
            <hr className="privacy-divider" />

            {/* Content */}
            <div className="privacy-content">
              {/* Last Updated */}
              <p className="privacy-last-updated">
                Last updated: {privacyContent.lastUpdated}
              </p>

              {/* Intro */}
              <div className="privacy-intro">
                {privacyContent.intro.split('**').map((part, index) => {
                  if (index % 2 === 1) {
                    return <strong key={index}>{part}</strong>;
                  }
                  return <span key={index}>{part}</span>;
                })}
              </div>

              {/* Sections */}
              {privacyContent.sections.map((section, index) => (
                <div key={index} className="privacy-section">
                  <h3 className="privacy-section-title">{section.title}</h3>
                  <p className="privacy-section-content">{section.content}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

