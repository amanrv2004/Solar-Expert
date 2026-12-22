import React from 'react';
import { Globe, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND } from '../data/content';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function Footer({ copy, lang, onToggleLang }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <BrandLogo lang={lang} />
            <p className="footer-desc">{copy.footer.desc}</p>
            <p className="footer-tagline">{BRAND.hindiStrip}</p>
          </div>

          <div className="footer-col">
            <h4>{copy.footer.quickLinksTitle}</h4>
            <ul className="footer-links">
              <li><a href="#services">{copy.nav.services}</a></li>
              <li><a href="#compare">{copy.nav.beforeAfter}</a></li>
              <li><a href="#plants">{copy.nav.plants}</a></li>
              <li><a href="#process">{copy.nav.process}</a></li>
              <li><a href="#gallery">{copy.nav.gallery}</a></li>
              <li><a href="#faq">{copy.nav.faq}</a></li>
              <li><a href="#booking">{copy.nav.book}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{copy.footer.contactTitle}</h4>
            <div className="footer-contact-item">
              <Phone size={17} />
              <a href={BRAND.phoneTel} className="footer-contact-phone">
                {BRAND.phoneDisplay}
              </a>
            </div>
            <div className="footer-contact-item">
              <MessageCircle size={17} />
              <a
                href={buildGeneralWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.hero.whatsappBtn} ({BRAND.phoneDisplay})
              </a>
            </div>
            <div className="footer-contact-item">
              <MapPin size={17} />
              <span>{lang === 'hi' ? BRAND.serviceAreaHi : BRAND.serviceAreaEn}</span>
            </div>

            <button
              type="button"
              className="lang-toggle"
              onClick={onToggleLang}
              style={{ marginTop: '0.6rem' }}
            >
              <Globe size={14} />
              <span>{copy.langLabel}</span>
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {copy.footer.copy}</span>
          <span>{BRAND.serviceAreaEn}</span>
        </div>
      </div>

      {/* Subtle architectural brand watermark */}
      <div className="footer-watermark" aria-hidden="true">
        SOLAR EXPERT
      </div>
    </footer>
  );
}
