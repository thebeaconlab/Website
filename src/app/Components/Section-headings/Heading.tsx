'use client';

import { motion } from 'framer-motion';

interface HeadingProps {
  title: string;
  subTitle?: string;
  className?: string;
}

export default function Heading({ title, subTitle = '', className = '' }: HeadingProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Headings section with title on left and subtitle on right */}
      <div className="flex justify-between items-center mb-1">
        <motion.h4 
          className="text-[19.85px] md:text-[32.12px] text-[#1d1f1f]"
          style={{ 
            fontFamily: 'var(--font-bricolage)',

            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '700'
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h4>
        {subTitle && (
          <motion.h4 
            className="text-[8px] md:text-[12px] text-[#1d1f1f] uppercase"
            style={{ 
              fontFamily: 'var(--font-bricolage)',
              fontWeight: '400'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {subTitle}
          </motion.h4>
        )}
      </div>

      {/* Divider line - made thinner with gradient */}
      <motion.div 
        className="max-w-6xl md:my-1 my-1 h-[0.5px]"
        style={{
          background: 'linear-gradient(90deg, #0071E3 0%, #5B5BD6 60%, #A855F7 100%)'
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
    </div>
  );
}
