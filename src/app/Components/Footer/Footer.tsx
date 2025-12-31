'use client';

import { useState } from 'react';
import '@/app/Styles/Footer.css';
import PrivacyPolicy from './PrivacyPolicy';
import payloadContent from '@/data/PayloadContent.json';

export default function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const footerContent = payloadContent.footerSection;

  return (
    <>
    <footer className="footer-container" style={{ fontSize: '20px' }}>
      {/* Large overlay text - Desktop */}
      <div className="footer-overlay-text footer-overlay-desktop">
        <div className="footer-overlay-line">{footerContent.overlayText.desktop.line1}</div>
        <div className="footer-overlay-line">{footerContent.overlayText.desktop.line2}</div>
      </div>

      {/* Large overlay text - Mobile */}
      <div className="footer-overlay-text footer-overlay-mobile">
        <div className="footer-overlay-line">{footerContent.overlayText.mobile.line1}</div>
        <div className="footer-overlay-line">{footerContent.overlayText.mobile.line2}</div>
        <div className="footer-overlay-line">{footerContent.overlayText.mobile.line3}</div>
      </div>

      {/* Bottom content */}
      <div className="footer-bottom">
        <div className="footer-copyright">
          {footerContent.copyright}
        </div>
          <button
            className="footer-privacy"
            onClick={() => setIsPrivacyOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
          >
          {footerContent.privacyButton}
          </button>
      </div>
    </footer>

      {/* Privacy Policy Popup */}
      <PrivacyPolicy
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </>
  );
}

