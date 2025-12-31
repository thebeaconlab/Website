'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface GenButtonProps {
  text?: string;
  showArrow?: boolean;
  arrowSize?: number;
  arrowSizeMobile?: number;
  className?: string;
  onClick?: () => void;
}

export default function GenButton({ 
  text = 'Know more', 
  showArrow = true, 
  arrowSize = 8,
  arrowSizeMobile = 6,
  className = '',
  onClick 
}: GenButtonProps) {
  return (
    <motion.button
      className={`flex items-center gap-0 md:px-[16px] px-[12px] py-[6px] md:py-[8px] rounded-full md:text-[17px] text-[14px] relative ${className}`}
      style={{
        fontFamily: 'var(--font-raleway)',
        fontWeight: '600',
        color: 'white',
        background: 'linear-gradient(90deg, #0071E3 0%, #5B5BD6 60%, #A855F7 100%)',
        border: '1.5px solid white',
      }}
      initial={{
        boxShadow: '0 4px 12px rgba(0, 113, 227, 0.15), 0 2px 6px rgba(91, 91, 214, 0.1)',
      }}
      whileTap={{
        boxShadow: 'inset 0 4px 8px rgba(31, 31, 31, 0.2), inset 0 2px 4px rgba(31, 31, 31, 0.15), 0 2px 4px rgba(0, 113, 227, 0.1)',
        transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }
      }}
      onClick={onClick}
    >
      <span>{text}</span>
      {showArrow && (
        <>
          {/* Mobile Arrow */}
          <Image 
            src="/assets/forward-arrow-60.png" 
            alt="Arrow" 
            width={arrowSizeMobile} 
            height={arrowSizeMobile}
            className="object-contain ml-[8px] md:hidden"
          />
          {/* Desktop Arrow */}
          <Image 
            src="/assets/forward-arrow-60.png" 
            alt="Arrow" 
            width={arrowSize} 
            height={arrowSize}
            className="object-contain ml-[2px] md:ml-[10px] hidden md:block"
          />
        </>
      )}
    </motion.button>
  );
}

