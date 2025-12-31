'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Heading from '../../Components/Section-headings/Heading';
import Image from 'next/image';
import '@/app/Styles/Contact.css';
import payloadContent from '@/data/PayloadContent.json';

export default function Contact() {
  const contactContent = payloadContent.contactSection;

  // Load web3forms script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://web3forms.com/client/script.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);
  return (
    <motion.div 
      id="contact" 
      className="contact-container" 
      style={{ fontSize: '20px' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="contact-inner-container">
        <div className="contact-content-wrapper">
          <div className="contact-content-section">
            <motion.div 
              className="contact-heading-wrapper"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <Heading title={contactContent.heading.title} subTitle={contactContent.heading.subtitle} />
            </motion.div>
            
            {/* Mobile View */}
            <motion.div 
              className="contact-mobile-container"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <motion.h2 
                className="contact-mobile-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Get in Touch
              </motion.h2>
              <motion.p 
                className="contact-mobile-subtitle"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                let&apos;s learn and grow together
              </motion.p>

              {/* Form */}
              <motion.div 
                className="contact-mobile-form-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              >
                <form 
                  className="contact-mobile-form"
                  action="https://api.web3forms.com/submit"
                  method="POST"
                >
                  {/* Web3Forms Required Fields */}
                  <input type="hidden" name="access_key" value="ee2bbac3-2583-49a4-a649-358c8d3c8ee8" />
                  <input type="hidden" name="subject" value="New Contact Form Submission from The Beacon Lab" />
                  <input type="hidden" name="from_name" value="The Beacon Lab Website" />
                  
                  {/* Bot Protection - Hidden */}
                  <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                  {/* First Row - First Name and Last Name */}
                  <div className="contact-mobile-form-row-two">
                    <div>
                      <label className="contact-mobile-form-label">
                        First Name*
                      </label>
                      <input
                        type="text"
                        name="First Name"
                        placeholder="Enter First Name"
                        className="contact-mobile-form-input"
                        required
                      />
                    </div>
                    <div>
                      <label className="contact-mobile-form-label">
                        Last Name*
                      </label>
                      <input
                        type="text"
                        name="Last Name"
                        placeholder="Enter Last Name"
                        className="contact-mobile-form-input"
                        required
                      />
                    </div>
                  </div>

                  {/* Second Row - Email and Phone */}
                  <div className="contact-mobile-form-row-single">
                    <div>
                      <label className="contact-mobile-form-label">
                        Email*
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        className="contact-mobile-form-input"
                        required
                      />
                    </div>
                    <div>
                      <label className="contact-mobile-form-label">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        name="Phone Number"
                        placeholder="Enter phone number"
                        className="contact-mobile-form-input"
                      />
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <label className="contact-mobile-form-label">
                      Message
                    </label>
                    <textarea
                      name="message"
                      placeholder="Write a message"
                      rows={5}
                      className="contact-mobile-form-textarea"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="contact-mobile-submit-container">
                    <button
                      type="submit"
                      className="contact-mobile-submit-button"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </motion.div>

              {/* Image below form */}
              <motion.div 
                className="contact-mobile-image-container"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="contact-mobile-image-wrapper">
                  <Image
                    src={contactContent.image}
                    alt="Contact illustration"
                    width={100}
                    height={100}
                    className="contact-mobile-image"
                  />
                </div>
              </motion.div>

              {/* Email at bottom */}
              <motion.div 
                className="contact-mobile-email-section"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <Image
                  src="/assets/Email.svg"
                  alt="Email icon"
                  width={20}
                  height={20}
                  className="contact-mobile-email-icon"
                />
                <p className="contact-mobile-email-text">
                  {contactContent.email}
                </p>
              </motion.div>
            </motion.div>

            {/* Desktop View */}
            <motion.div 
              className="contact-desktop-container"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="contact-desktop-form-inner">
                {/* Left Section - Heading */}
                <motion.div 
                  className="contact-desktop-left-section"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                >
                  <h2 className="contact-desktop-left-title">
                    Get in Touch
                  </h2>
                  <p className="contact-desktop-left-subtitle">
                    let&apos;s learn and grow together
                  </p>

                  {/* Image in the middle */}
                  <div className="contact-desktop-image-container">
                    <div className="contact-desktop-image-wrapper">
                      <Image
                        src={contactContent.image}
                        alt="Contact illustration"
                        width={100}
                        height={100}
                        className="contact-desktop-image"
                      />
                    </div>
                  </div>

                  {/* Email at bottom left */}
                  <div className="contact-desktop-email-section">
                    <Image
                      src="/assets/Email.svg"
                      alt="Email icon"
                      width={20}
                      height={20}
                      className="contact-desktop-email-icon"
                    />
                    <p className="contact-desktop-email-text">
                      {contactContent.email}
                    </p>
                  </div>
                </motion.div>

                {/* Right Section - Form Container */}
                <motion.div 
                  className="contact-desktop-right-section"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                >
                  <div className="contact-desktop-form-card">
                    <form 
                      className="contact-desktop-form"
                      action="https://api.web3forms.com/submit"
                      method="POST"
                    >
                      {/* Web3Forms Required Fields */}
                      <input type="hidden" name="access_key" value="ee2bbac3-2583-49a4-a649-358c8d3c8ee8" />
                      <input type="hidden" name="subject" value="New Contact Form Submission from The Beacon Lab" />
                      <input type="hidden" name="from_name" value="The Beacon Lab Website" />
                      
                      {/* Bot Protection - Hidden */}
                      <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                      {/* First Row - First Name and Last Name */}
                      <div className="contact-desktop-form-row-two">
                        <div>
                          <label className="contact-desktop-form-label">
                            First Name*
                          </label>
                          <input
                            type="text"
                            name="First Name"
                            placeholder="Enter First Name"
                            className="contact-desktop-form-input"
                            required
                          />
                        </div>
                        <div>
                          <label className="contact-desktop-form-label">
                            Last Name*
                          </label>
                          <input
                            type="text"
                            name="Last Name"
                            placeholder="Enter Last Name"
                            className="contact-desktop-form-input"
                            required
                          />
                        </div>
                      </div>

                      {/* Second Row - Email and Phone */}
                      <div className="contact-desktop-form-row-responsive">
                        <div>
                          <label className="contact-desktop-form-label">
                            Email*
                          </label>
                          <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            className="contact-desktop-form-input"
                            required
                          />
                        </div>
                        <div>
                          <label className="contact-desktop-form-label">
                            Phone Number (Optional)
                          </label>
                          <input
                            type="tel"
                            name="Phone Number"
                            placeholder="Enter phone number"
                            className="contact-desktop-form-input"
                          />
                        </div>
                      </div>

                      {/* Message Textarea */}
                      <div>
                        <label className="contact-desktop-form-label">
                          Message
                        </label>
                        <textarea
                          name="message"
                          placeholder="Write a message"
                          rows={5}
                          className="contact-desktop-form-textarea"
                          required
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="contact-desktop-submit-container">
                        <button
                          type="submit"
                          className="contact-desktop-submit-button"
                        >
                          Submit
                        </button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
