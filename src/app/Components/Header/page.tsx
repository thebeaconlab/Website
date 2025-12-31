'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import payloadContent from '@/data/PayloadContent.json';

export default function Header() {
  const headerContent = payloadContent.header;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0 });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  
  // Refs for scroll direction and debouncing
  const lastScrollY = useRef(0);
  const scrollDirection = useRef<'up' | 'down'>('down');
  const updateTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sectionDataRef = useRef<Map<string, { ratio: number; top: number; bottom: number }>>(new Map());

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const sections = [
      { id: 'hero', name: 'home' },
      { id: 'vision', name: 'vision' },
      { id: 'about', name: 'about' },
      { id: 'offerings', name: 'offerings' },
      { id: 'contact', name: 'contact' },
    ];

    // Track scroll direction
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollDirection.current = currentScrollY > lastScrollY.current ? 'down' : 'up';
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -20% 0px', // Only consider sections when they're in the center 60% of viewport
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
    };

    const determineActiveSection = () => {
      // If contact section is significantly visible, prioritize it
      const contactData = sectionDataRef.current.get('contact');
      if (contactData && contactData.ratio > 0.15) {
        return 'contact';
      }

      // Get all intersecting sections with their data
      const intersectingSections = Array.from(sectionDataRef.current.entries())
        .filter(([, data]) => data.ratio > 0.05) // Minimum 5% visibility
        .map(([id, data]) => {
          const section = sections.find(s => s.id === id);
          return section ? { ...section, ...data } : null;
        })
        .filter(Boolean) as Array<{ id: string; name: string; ratio: number; top: number; bottom: number }>;

      if (intersectingSections.length === 0) {
        return null;
      }

      // If only one section is visible, use it
      if (intersectingSections.length === 1) {
        return intersectingSections[0].name;
      }

      // Multiple sections visible - use smart selection logic
      // Sort by intersection ratio (most visible first)
      intersectingSections.sort((a, b) => b.ratio - a.ratio);

      const topSection = intersectingSections[0];
      const secondSection = intersectingSections[1];

      // Calculate which section has more content in the viewport center
      const viewportHeight = window.innerHeight;
      const viewportCenter = viewportHeight / 2;
      
      // Calculate how much of each section is in the center 40% of viewport
      const centerTop = viewportCenter - viewportHeight * 0.2;
      const centerBottom = viewportCenter + viewportHeight * 0.2;
      
      const topSectionInCenter = Math.max(0, Math.min(topSection.bottom, centerBottom) - Math.max(topSection.top, centerTop));
      const secondSectionInCenter = Math.max(0, Math.min(secondSection.bottom, centerBottom) - Math.max(secondSection.top, centerTop));

      // If the top section has significantly more visibility (at least 25% more), use it
      const ratioDifference = topSection.ratio - secondSection.ratio;
      if (ratioDifference > 0.25) {
        return topSection.name;
      }

      // Sections are close in visibility - use position and scroll direction logic
      // Determine which section is lower on screen (higher top value means it's further down)
      const topSectionIsLower = topSection.top > secondSection.top;
      
      // If one section has significantly more content in the center, prefer it
      if (topSectionInCenter > secondSectionInCenter * 1.5) {
        return topSection.name;
      } else if (secondSectionInCenter > topSectionInCenter * 1.5) {
        return secondSection.name;
      }

      // Use scroll direction as tiebreaker
      if (scrollDirection.current === 'down') {
        // When scrolling down, prefer the section that's coming into view (lower on screen)
        return topSectionIsLower ? topSection.name : secondSection.name;
      } else {
        // When scrolling up, prefer the section that's leaving view (higher on screen)
        return topSectionIsLower ? secondSection.name : topSection.name;
      }
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      // Track Hero visibility
      const heroEntry = entries.find(entry => entry.target.id === 'hero');
      if (heroEntry) {
        setIsHeroVisible(heroEntry.isIntersecting && heroEntry.intersectionRatio > 0);
      }

      // Update section data
      entries.forEach((entry) => {
        const rect = entry.boundingClientRect;
        sectionDataRef.current.set(entry.target.id, {
          ratio: entry.intersectionRatio,
          top: rect.top,
          bottom: rect.bottom,
        });
      });

      // Debounce the active section update to prevent flickering
      if (updateTimeoutRef.current) {
        clearTimeout(updateTimeoutRef.current);
      }

      updateTimeoutRef.current = setTimeout(() => {
        const newActiveSection = determineActiveSection();
        if (newActiveSection) {
          setActiveSection(newActiveSection);
        }
      }, 50); // 50ms debounce
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (updateTimeoutRef.current) {
        clearTimeout(updateTimeoutRef.current);
      }
      sections.forEach(({ id }) => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  // Update indicator position when activeSection changes
  useEffect(() => {
    const updateIndicator = () => {
      // Hide indicator when on contact section
      if (activeSection === 'contact') {
        setIndicatorStyle({
          width: 0,
          left: 0,
        });
        return;
      }

      const sectionIndex = activeSection === 'home' ? 0 : activeSection === 'vision' ? 1 : activeSection === 'about' ? 2 : activeSection === 'offerings' ? 3 : -1;
      const activeLink = linkRefs.current[sectionIndex];
      const nav = navRef.current;

      if (activeLink && nav) {
        const navRect = nav.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        
        setIndicatorStyle({
          width: linkRect.width + 32, // Add padding
          left: linkRect.left - navRect.left - 16, // Center it with padding
        });
      }
    };

    // Update on mount and when activeSection changes
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    
    return () => {
      window.removeEventListener('resize', updateIndicator);
    };
  }, [activeSection]);

  return (
    <>
      {/* Desktop Header */}
      <div 
        className="desktop-header w-full fixed inset-x-0 top-0 z-50 px-4 pb-3 pt-3 overflow-x-hidden transition-all duration-300"
        style={{
          background: isHeroVisible ? 'rgba(255, 255, 255, 0.1)' : '#FFFFFF',
          backdropFilter: isHeroVisible ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: isHeroVisible ? 'blur(12px)' : 'none',
          boxShadow: isHeroVisible ? 'none' : '0 1px 3px rgba(0, 0, 0, 0.1)',
          visibility: 'visible',
          opacity: 1,
        }}
      >
        <div className="mx-auto w-[95%] flex items-center justify-between overflow-x-hidden">
          {/* Logo on the left */}
          <div className="flex items-center gap-3">
            <Image
              src="/assets/Logo/Logo.svg"
              alt="The Beacon Lab Logo"
              width={50}
              height={50}
              style={{ width: '3rem', height: '3rem' }}
            />
            <span
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontSize: '1.1rem',
                fontWeight: '600',
                color: isHeroVisible ? '#1F2937' : '#000000',
                textTransform: 'uppercase',
              }}
            >
              {payloadContent.site.name}
            </span>
          </div>

          {/* Centered pill-shaped nav bar */}
          <div className="bg-transparent backdrop-blur-[12px] rounded-full">
            <div 
              className={`rounded-full border relative transition-all duration-300 ${
                isHeroVisible ? 'border-gray-200/30 bg-white/10' : 'border-gray-200/50 bg-white/80'
              }`}
            >
              <nav 
                ref={navRef}
                className="flex items-center justify-center gap-12 px-12 py-3.5 text-[15px] relative" 
                style={{ fontFamily: 'var(--font-raleway)' }}
              >
                {/* Sliding pill indicator - hidden on contact section */}
                {activeSection !== 'contact' && (
                  <div
                    className="absolute h-9 rounded-full bg-white/25 backdrop-blur-[18px] border-2 border-blue-500/60 transition-all duration-200 ease-in-out"
                    style={{
                      width: `${indicatorStyle.width}px`,
                      left: `${indicatorStyle.left}px`,
                      top: '50%',
                      transform: 'translateY(-50%)',
                    }}
                  />
                )}
                
                {headerContent.menu.map((item: { label: string; url: string }, index: number) => (
                <Link 
                    key={index}
                    ref={(el) => { linkRefs.current[index] = el; }}
                    href={item.url} 
                  className={`relative z-10 transition-all duration-200 px-4 ${
                      activeSection === (index === 0 ? 'home' : index === 1 ? 'vision' : index === 2 ? 'about' : 'offerings')
                      ? 'text-gray-900 font-semibold'
                      : isHeroVisible ? 'text-gray-700 hover:text-gray-900' : 'text-gray-600 hover:text-gray-900'
                  }`}
                  style={{
                    color: activeSection === (index === 0 ? 'home' : index === 1 ? 'vision' : index === 2 ? 'about' : 'offerings')
                      ? '#111827'
                      : isHeroVisible ? '#374151' : '#4B5563'
                  }}
                >
                    {item.label}
                </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Sign Up CTA button on the right */}
          <div className="flex items-center">
            <Link 
              href={headerContent.cta.url}
              className="px-[24px] py-[9px] text-[18px] rounded-full text-white"
              style={{ 
                fontFamily: 'var(--font-raleway)',
                fontWeight: '600',
                backgroundColor: '#0071E3',
                border: '2px solid var(--white-border)',
                display: 'inline-block',
                textDecoration: 'none'
              }}
            >
              {headerContent.cta.label}
            </Link>
          </div>
        </div>
      </div>


      {/* Mobile Header */}
      <div className="md:hidden fixed inset-x-0 top-0 z-50 px-4 pt-4 overflow-x-hidden max-w-full">
        <div className="flex items-center justify-between overflow-x-hidden max-w-full">
          {/* Logo on the left - Pill shaped glass container */}
          <div 
            className="flex items-center gap-3 px-4 py-2 rounded-full transition-all duration-300"
            style={{
              background: isHeroVisible ? 'rgba(255, 255, 255, 0.1)' : '#FFFFFF',
              backdropFilter: isHeroVisible ? 'blur(10px)' : 'none',
              WebkitBackdropFilter: isHeroVisible ? 'blur(4px)' : 'none',
              border: isHeroVisible ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid rgba(0, 0, 0, 0.1)',
              boxShadow: isHeroVisible ? 'none' : '0 1px 3px rgba(0, 0, 0, 0.05)',
            }}
          >
            <Image
              src="/assets/Logo/Logo.svg"
              alt="The Beacon Lab Logo"
              width={36}
              height={36}
              style={{ width: '2.25rem', height: '2.25rem' }}
            />
            <span
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontSize: '1rem',
                fontWeight: '600',
                color: '#000000',
              }}
            >
              {payloadContent.site.name}
            </span>
          </div>

          {/* Circular hamburger menu button on the right */}
          <div className={`bg-transparent backdrop-blur-[12px] rounded-full transition-all duration-300 ${
            isMobileMenuOpen ? 'relative z-[60]' : ''
          }`}>
            <button
              onClick={toggleMobileMenu}
              className={`rounded-full border p-3 w-12 h-12 flex items-center justify-center transition-all duration-300 ${
                isMobileMenuOpen 
                  ? 'border-white/50 bg-white/10 backdrop-blur-[12px] hover:bg-white/20' 
                  : isHeroVisible
                    ? 'border-gray-200/80 bg-white/10 backdrop-blur-[12px] hover:bg-white/20'
                    : 'border-gray-200/50 bg-white hover:bg-gray-50'
              }`}
              style={{
                backdropFilter: (isMobileMenuOpen || isHeroVisible) ? 'blur(12px)' : 'none',
                WebkitBackdropFilter: (isMobileMenuOpen || isHeroVisible) ? 'blur(12px)' : 'none',
              }}
              aria-label="Toggle menu"
            >
              {/* Hamburger icon / Close X */}
              <div className="flex flex-col gap-1.5 w-5 relative">
                <span 
                  className={`block h-0.5 rounded transition-all duration-300 ${
                    isMobileMenuOpen 
                      ? 'bg-white rotate-45 translate-y-2' 
                      : isHeroVisible ? 'bg-gray-700' : 'bg-gray-600'
                  }`}
                />
                <span 
                  className={`block h-0.5 rounded transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0 bg-white' : isHeroVisible ? 'bg-gray-700' : 'bg-gray-600'
                  }`}
                />
                <span 
                  className={`block h-0.5 rounded transition-all duration-300 ${
                    isMobileMenuOpen 
                      ? 'bg-white -rotate-45 -translate-y-2' 
                      : isHeroVisible ? 'bg-gray-700' : 'bg-gray-600'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu Semicircle Overlay */}
        <div
          className={`fixed inset-0 z-40 transition-opacity duration-500 ease-in-out ${
            isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
          }}
        />
        
        {/* Mobile Menu Semicircle */}
        <div
          className={`fixed top-0 right-0 z-50 ${
            isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          style={{
            width: '70vw',
            height: '70vh',
            clipPath: isMobileMenuOpen 
              ? 'circle(141.42% at 100% 0%)' 
              : 'circle(0% at 100% 0%)',
            transition: 'clip-path 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          <div
            className="w-full h-full relative overflow-hidden"
            style={{
              background: 'rgba(30, 58, 138, 0.85)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
          >
            {/* Smooth curved bottom left using SVG */}
            <svg
              className="absolute bottom-0 left-0"
              style={{ width: '100%', height: '25%' }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M 0 100 Q 0 50 30 30 Q 60 10 100 0 L 100 100 L 0 100 Z"
                fill="rgba(30, 58, 138, 0.85)"
              />
            </svg>
            
            <nav 
              className="flex flex-col justify-center items-start h-full pl-8 pr-16 pt-20 gap-6 relative z-10"
              style={{ fontFamily: 'var(--font-bricolage)' }}
            >
              {headerContent.menu.map((item: { label: string; url: string }, index: number) => (
              <Link 
                  key={index}
                  href={item.url} 
                className="text-white transition-all duration-500 hover:opacity-70"
                style={{
                  fontSize: '40px',
                  fontWeight: '700',
                  lineHeight: '1.2',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transform: isMobileMenuOpen ? 'translateX(0) scale(1)' : 'translateX(-30px) scale(0.95)',
                    transition: `opacity 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${0.25 + (index * 0.1)}s, transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${0.25 + (index * 0.1)}s`,
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                  {item.label}
              </Link>
              ))}
              <Link 
                href={headerContent.cta.url} 
                className="text-white transition-all duration-500 hover:opacity-70"
                style={{
                  fontSize: '40px',
                  fontWeight: '700',
                  lineHeight: '1.2',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transform: isMobileMenuOpen ? 'translateX(0) scale(1)' : 'translateX(-30px) scale(0.95)',
                  transition: 'opacity 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.65s, transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.65s',
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {headerContent.cta.label}
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}


 