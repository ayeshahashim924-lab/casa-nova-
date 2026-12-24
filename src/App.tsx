/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { StatsSection } from './components/StatsSection';
import { PackagesSection } from './components/PackagesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('Premium');
  const [projectInquiryTitle, setProjectInquiryTitle] = useState('');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = (selector: string) => {
    const targetEl = document.querySelector(selector);
    if (!targetEl) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl as HTMLElement, { offset: -64 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackage = (pkgName: string) => {
    setSelectedPackage(pkgName);
    scrollToTarget('#contact');
  };

  const handleInquireProject = (title: string) => {
    setProjectInquiryTitle(title);
    scrollToTarget('#contact');
  };

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#F8F3EA]">
      <CustomCursor />
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <Navbar onBookClick={() => scrollToTarget('#contact')} />

      <main>
        <HeroSection
          ready={preloaderDone}
          onBookClick={() => scrollToTarget('#contact')}
          onPortfolioClick={() => scrollToTarget('#projects')}
        />
        <MarqueeStrip />
        <AboutSection onExploreServices={() => scrollToTarget('#services')} />
        <ServicesSection />
        <ProjectsSection onInquireProject={handleInquireProject} />
        <ProcessSection />
        <BeforeAfterSection />
        <TestimonialsSection />
        <StatsSection />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <ContactSection
          selectedPackage={selectedPackage}
          projectInquiryTitle={projectInquiryTitle}
        />
      </main>

      <Footer />
    </div>
  );
}
