import React, { useState } from 'react';
import { Minus, Phone, Plus } from 'lucide-react';
import { BRAND } from '../data/content';

export function FaqSection({ copy }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section">
      <div className="container faq-editorial">
        <div className="faq-editorial-left reveal">
          <p className="kicker">{copy.faq.eyebrow}</p>
          <h2 className="display-title">
            {copy.faq.title}{' '}
            <span className="display-accent">{copy.faq.titleAccent}</span>
          </h2>
          <p className="lead-copy">{copy.faq.subtitle}</p>

          <a href={BRAND.phoneTel} className="faq-direct-card">
            <span className="faq-direct-icon" aria-hidden="true">
              <Phone size={18} />
            </span>
            <div>
              <span className="faq-direct-label">{copy.booking.directCallLabel}</span>
              <strong>{BRAND.phoneDisplay}</strong>
            </div>
          </a>
        </div>

        <div className="faq-ledger reveal">
          {copy.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={`faq-row ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span className="faq-q-wrap">
                    <span className="faq-num">0{idx + 1}</span>
                    <span>{item.q}</span>
                  </span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div className="faq-panel">
                  <div className="faq-panel-inner">
                    <p className="faq-answer">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
