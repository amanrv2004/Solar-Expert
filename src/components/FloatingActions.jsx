import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../data/content';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function FloatingActions({ lang, copy }) {
  return (
    <div className="floating-actions" aria-label="Quick contact actions">
      <a
        href={buildGeneralWhatsAppUrl(lang)}
        target="_blank"
        rel="noopener noreferrer"
        className="fab fab-whatsapp fab-pulse"
        aria-label={copy.floating.whatsappLabel}
      >
        <MessageCircle size={24} />
        <span className="fab-tooltip">{copy.floating.whatsappLabel}</span>
      </a>
      <a
        href={BRAND.phoneTel}
        className="fab fab-call"
        aria-label={copy.floating.callLabel}
      >
        <Phone size={22} />
        <span className="fab-tooltip">{BRAND.phoneDisplay}</span>
      </a>
    </div>
  );
}
