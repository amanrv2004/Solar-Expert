import React, { useEffect, useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND } from '../data/content';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

const HEADER_HEIGHT = 72;

export function Header({ lang, onToggleLang, copy }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('top');

  const navItems = [
    { id: 'panel-details', href: '#panel-details', label: lang === 'hi' ? 'पैनल' : 'Panel' },
    { id: 'services', href: '#services', label: copy.nav.services },
    { id: 'compare', href: '#compare', label: copy.nav.beforeAfter },
    { id: 'plants', href: '#plants', label: copy.nav.plants },
    { id: 'process', href: '#process', label: copy.nav.process },
    { id: 'gallery', href: '#gallery', label: copy.nav.gallery },
    { id: 'faq', href: '#faq', label: copy.nav.faq },
    { id: 'booking', href: '#booking', label: copy.nav.book },
  ];

  // Scroll-spy for header style + active section highlight
  useEffect(() => {
    const sectionIds = ['top', ...navItems.map((n) => n.id)];

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);

      const probe = y + HEADER_HEIGHT + 120;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll & handle Escape when mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  // Precise smooth scroll handler offset for fixed header
  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);

    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#top');
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const top = target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <a
            href="#top"
            className="brand-link"
            aria-label="Solar Expert Home"
            onClick={(e) => scrollToSection(e, 'top')}
          >
            <BrandLogo lang={lang} onLight={scrolled} />
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={isActive ? 'active' : ''}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => scrollToSection(e, item.id)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={onToggleLang}
              aria-label={copy.langToggleAria}
            >
              <Globe size={15} />
              <span>{copy.langLabel}</span>
            </button>

            <a
              href={BRAND.phoneTel}
              className="btn btn-yellow btn-sm header-call-btn"
            >
              <Phone size={15} />
              <span>{copy.nav.callNow}</span>
            </a>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop click outside closes mobile drawer */}
      <div
        className={`mobile-drawer-backdrop ${menuOpen ? 'open' : ''}`}
        aria-hidden="true"
        onClick={closeMenu}
      />

      <nav
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`drawer-link ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={(e) => scrollToSection(e, item.id)}
            >
              {item.label}
            </a>
          );
        })}
        <div className="mobile-drawer-actions">
          <a href={BRAND.phoneTel} className="btn btn-yellow btn-sm" onClick={closeMenu}>
            <Phone size={15} />
            <span>{copy.nav.callNow}</span>
          </a>
          <a
            href={buildGeneralWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
            onClick={closeMenu}
          >
            <span>WhatsApp</span>
          </a>
        </div>
      </nav>
    </>
  );
}
