'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import '@/app/Styles/Loading.css';

// Only Hero section and Header assets
const heroAndHeaderAssets = [
  // Hero section images
  '/Images/Ring-Hero02.svg',
  '/Images/nuralBrain-Hero02.svg',
  '/Images/GradBackground.svg',
  // Header logo
  '/assets/Logo/Logo.svg',
];

export default function Loading() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [loadedImages, setLoadedImages] = useState(0);
  const [animationsReady, setAnimationsReady] = useState(false);
  const [heroSectionReady, setHeroSectionReady] = useState(false);
  const [headerReady, setHeaderReady] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const imagePromises: Promise<void>[] = [];

    // Preload Hero and Header images
    heroAndHeaderAssets.forEach((src) => {
      const img = new window.Image();
      const promise = new Promise<void>((resolve) => {
        img.onload = () => {
          loadedCount++;
          setLoadedImages(loadedCount);
          resolve();
        };
        img.onerror = () => {
          // Even if image fails, count it as loaded to not block the app
          loadedCount++;
          setLoadedImages(loadedCount);
          resolve();
        };
        img.src = src;
      });
      imagePromises.push(promise);
    });

    // Check if Hero section is ready (including animations)
    const checkHeroSection = () => {
      const heroSection = document.getElementById('hero');
      
      if (!heroSection) {
        // Wait a bit for Hero to render
        setTimeout(checkHeroSection, 100);
        return;
      }

      // Check for images in Hero section
      const heroImages = Array.from(heroSection.querySelectorAll('img')) as HTMLImageElement[];
      let heroLoadedCount = 0;
      let hasPending = false;

      if (heroImages.length === 0) {
        // No images found, but Hero section exists - mark as ready
        setHeroSectionReady(true);
        return;
      }

      heroImages.forEach((img) => {
        if (img.complete && img.naturalHeight !== 0) {
          heroLoadedCount++;
        } else {
          hasPending = true;
          const handleLoad = () => {
            heroLoadedCount++;
            if (heroLoadedCount === heroImages.length) {
              setHeroSectionReady(true);
            }
          };
          img.onload = handleLoad;
          img.onerror = handleLoad;
        }
      });

      if (!hasPending && heroLoadedCount === heroImages.length) {
        setHeroSectionReady(true);
      }
    };

    // Check if Header is ready (works for both desktop and mobile)
    const checkHeader = () => {
      // Check for both desktop and mobile headers
      const desktopHeader = document.querySelector('div[class*="hidden md:block"]');
      const mobileHeader = document.querySelector('div[class*="md:hidden"]');
      
      // Get images from both headers
      const desktopImages = Array.from(desktopHeader?.querySelectorAll('img') || []) as HTMLImageElement[];
      const mobileImages = Array.from(mobileHeader?.querySelectorAll('img') || []) as HTMLImageElement[];
      const allHeaderImages = [...desktopImages, ...mobileImages];
      
      // Also check for Logo images anywhere in the document (fallback)
      const logoImages = Array.from(document.querySelectorAll('img[src*="Logo"]')) as HTMLImageElement[];
      
      // Combine all header-related images
      const combinedImages = allHeaderImages.length > 0 ? allHeaderImages : logoImages;
      
      if (combinedImages.length === 0) {
        // Wait a bit for Header to render
        setTimeout(checkHeader, 100);
        return;
      }

      let headerLoadedCount = 0;
      let hasPending = false;

      combinedImages.forEach((img) => {
        if (img.complete && img.naturalHeight !== 0) {
          headerLoadedCount++;
        } else {
          hasPending = true;
          const handleLoad = () => {
            headerLoadedCount++;
            if (headerLoadedCount === combinedImages.length) {
              setHeaderReady(true);
            }
          };
          img.onload = handleLoad;
          img.onerror = handleLoad;
        }
      });

      if (!hasPending && headerLoadedCount === combinedImages.length) {
        setHeaderReady(true);
      }
    };

    // Wait for DOM to be ready
    const initializeChecks = () => {
      checkHeroSection();
      checkHeader();
    };

    if (document.readyState === 'complete') {
      setTimeout(initializeChecks, 200);
    } else {
      window.addEventListener('load', () => {
        setTimeout(initializeChecks, 300);
      });
    }

    // Wait for all preloaded images
    Promise.all(imagePromises).then(() => {
      // Give a delay to ensure GSAP and Framer Motion animations are initialized
      // Check if GSAP is loaded and HeroAnimation is ready
      const checkAnimations = () => {
        const heroSection = document.getElementById('hero');
        // If Hero section exists and animations should be ready
        if (heroSection) {
          // Check for both desktop and mobile animation containers
          const animationContainer = heroSection.querySelector('[class*="hero-animation"]') || 
                                     heroSection.querySelector('[class*="hero-mobile-animation"]');
          
          // Give time for animations to initialize
          setTimeout(() => {
            setAnimationsReady(true);
          }, 400);
        } else {
          setTimeout(checkAnimations, 100);
        }
      };
      
      checkAnimations();
    });

    // Fallback timeout to prevent infinite loading on mobile
    // If header or hero checks are taking too long, mark them as ready
    const fallbackTimeout = setTimeout(() => {
      setHeaderReady(true);
      setHeroSectionReady(true);
      setAnimationsReady(true);
    }, 3000);

    return () => {
      clearTimeout(fallbackTimeout);
    };
  }, []);

  useEffect(() => {
    // Hide loading when:
    // 1. All Hero/Header images are preloaded
    // 2. Hero section images in DOM are loaded
    // 3. Header images in DOM are loaded
    // 4. Animations are ready
    if (
      loadedImages === heroAndHeaderAssets.length &&
      animationsReady &&
      heroSectionReady &&
      headerReady
    ) {
      // Start fade out animation
      setIsFadingOut(true);
      // Remove from DOM after fade out completes
      const hideTimeout = setTimeout(() => {
        setIsLoading(false);
        // Dispatch custom event to signal that loading is complete
        window.dispatchEvent(new CustomEvent('loadingComplete'));
      }, 500);
      return () => clearTimeout(hideTimeout);
    }
  }, [loadedImages, animationsReady, heroSectionReady, headerReady]);

  if (!isLoading) {
    return null;
  }

  return (
    <div className={`loading-overlay ${isFadingOut ? 'fade-out' : ''}`}>
      <div className="loading-content">
        <div className="loading-logo-container">
          <Image
            src="/assets/Logo.svg"
            alt="The Beacon Lab Logo"
            width={192}
            height={192}
            className="loading-logo"
            priority
          />
        </div>
      </div>
    </div>
  );
}
