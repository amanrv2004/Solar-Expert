import React from 'react';
import { ArrowUpRight, Settings, Shield, Sparkles, TrendingUp } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { BRAND } from '../data/content';

const ICONS = {
  sparkles: Sparkles,
  trending: TrendingUp,
  shield: Shield,
  settings: Settings,
};

export function ServicesSection({ copy, reducedMotion }) {
  return (
    <section id="services" className="section">
      <div className="container services-editorial">
        <div className="services-editorial-left reveal">
          <p className="kicker">{copy.services.eyebrow}</p>
          <h2 className="display-title">
            {copy.services.title}
            <span className="display-accent"> {copy.services.titleAccent}</span>
          </h2>
          <p className="lead-copy">{copy.services.subtitle}</p>

          <div className="services-brand-rule">
            <span className="rule-accent" />
            <span>{BRAND.hindiStrip}</span>
          </div>

          <a href="#booking" className="text-link">
            <span>{copy.nav.book}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="services-editorial-right">
          {copy.services.items.map((item, idx) => {
            const Icon = ICONS[item.icon] || Sparkles;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <TiltCard
                key={item.id}
                className="reveal"
                maxTilt={5}
                disabled={reducedMotion}
              >
                <article className="svc-row-card">
                  <div className="svc-row-meta">
                    <span className="svc-num">{num}</span>
                    <div className="svc-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.9} />
                    </div>
                  </div>

                  <div className="svc-row-body">
                    <div className="svc-row-heading">
                      <h3 className="svc-title">{item.titleHi}</h3>
                      <span className="svc-sub">{item.titleEn}</span>
                    </div>
                    <p className="svc-desc">{item.desc}</p>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
