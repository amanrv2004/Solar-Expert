import React, { useEffect, useState } from 'react';
import { CONTENT } from './data/content';
import { useDeviceTier } from './hooks/useDeviceTier';
import { Header } from './components/Header';
import { ScrollProgress } from './components/ScrollProgress';
import { Hero3D } from './components/Hero3D';
import { PanelZoomSection } from './components/PanelZoomSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { PlantTypesSection } from './components/PlantTypesSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { GallerySection } from './components/GallerySection';
import { FaqSection } from './components/FaqSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [lang, setLang] = useState('en');
  const [selectedPlant, setSelectedPlant] = useState('Residential');
  const [selectedCity, setSelectedCity] = useState('');
  const { reducedMotion } = useDeviceTier();
  const copy = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  // Smooth, rock-solid GSAP reveals that NEVER leave sections hidden on jump-links
  useEffect(() => {
    if (reducedMotion) return undefined;

    let ctx;
    let cancelled = false;
    let refreshTimer;

    const setupReveals = async () => {
      const [gsapMod, scrollMod] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;

      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = scrollMod.ScrollTrigger || scrollMod.default;
      gsap.registerPlugin(ScrollTrigger);

      const revealVisibleAboveFold = () => {
        const threshold = window.innerHeight * 0.96;
        document
          .querySelectorAll('.reveal, .process-card, .pillar-card, .gallery-card')
          .forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < threshold) {
              gsap.set(el, { clearProps: 'opacity,transform' });
            }
          });
      };

      ctx = gsap.context(() => {
        gsap.utils.toArray('.reveal').forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              once: true,
            },
          });
        });

        gsap.utils.toArray('.process-card').forEach((card, i) => {
          gsap.from(card, {
            y: 28,
            opacity: 0,
            scale: 0.96,
            duration: 0.6,
            delay: i * 0.08,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: card.closest('.process-track-wrap') || card,
              start: 'top 92%',
              once: true,
            },
          });
        });

        const connectorFill = document.querySelector('.process-connector-fill');
        if (connectorFill) {
          gsap.fromTo(
            connectorFill,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.process-track-wrap',
                start: 'top 84%',
                end: 'bottom 60%',
                scrub: 0.6,
              },
            }
          );
        }

        gsap.utils.toArray('.pillar-card').forEach((card, i) => {
          gsap.from(card, {
            x: -24,
            opacity: 0,
            duration: 0.55,
            delay: i * 0.09,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: card.closest('.pillars-list') || card,
              start: 'top 92%',
              once: true,
            },
          });
        });

        gsap.utils.toArray('.gallery-card').forEach((card, i) => {
          gsap.from(card, {
            y: 26,
            opacity: 0,
            scale: 0.98,
            duration: 0.6,
            delay: (i % 2) * 0.08,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 94%',
              once: true,
            },
          });
        });
      });

      const onRefresh = () => {
        ScrollTrigger.refresh();
        revealVisibleAboveFold();
      };
      window.addEventListener('hashchange', onRefresh);
      refreshTimer = window.setTimeout(onRefresh, 300);

      return () => {
        window.removeEventListener('hashchange', onRefresh);
      };
    };

    let removeHashListener;
    setupReveals().then((fn) => {
      removeHashListener = fn;
    });

    return () => {
      cancelled = true;
      if (refreshTimer) window.clearTimeout(refreshTimer);
      removeHashListener?.();
      ctx?.revert();
    };
  }, [reducedMotion]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'hi' : 'en'));

  return (
    <div className="site-shell">
      <Header lang={lang} onToggleLang={toggleLang} copy={copy} />
      <ScrollProgress />

      <main>
        {/* Hero with 3D rooftop array, moving sun, walking technician & scroll-scrubbed brush */}
        <Hero3D lang={lang} copy={copy} />

        {/* Scroll-driven Solar Panel Zoom-In Detail Showcase */}
        <PanelZoomSection lang={lang} />

        {/* Unified Theme Sections */}
        <ServicesSection copy={copy} lang={lang} reducedMotion={reducedMotion} />
        <BeforeAfterSection copy={copy} lang={lang} />
        <PlantTypesSection
          copy={copy}
          reducedMotion={reducedMotion}
          onSelectPlant={setSelectedPlant}
        />
        <ProcessSection copy={copy} />
        <WhyUsSection copy={copy} lang={lang} />
        <ServiceAreaSection lang={lang} onSelectCity={setSelectedCity} />
        <GallerySection copy={copy} lang={lang} />
        <FaqSection copy={copy} />
        <BookingSection
          copy={copy}
          lang={lang}
          preselectedPlant={selectedPlant}
          preselectedCity={selectedCity}
        />
      </main>

      <Footer copy={copy} lang={lang} onToggleLang={toggleLang} />
      <FloatingActions lang={lang} copy={copy} />
    </div>
  );
}
