import React from 'react';
import { ArrowUpRight, Building2, Check, Home } from 'lucide-react';
import { TiltCard } from './TiltCard';

const PLANT_PHOTOS = {
  residential: '/images/gallery-res-after.jpg',
  commercial: '/images/gallery-com-after.jpg',
};

export function PlantTypesSection({ copy, reducedMotion, onSelectPlant }) {
  return (
    <section id="plants" className="section">
      <div className="container">
        <div className="split-head reveal">
          <div>
            <p className="kicker">{copy.plants.eyebrow}</p>
            <h2 className="display-title">
              {copy.plants.title}{' '}
              <span className="display-accent">{copy.plants.titleAccent}</span>
            </h2>
          </div>
          <p className="lead-copy split-head-lead">{copy.plants.subtitle}</p>
        </div>

        <div className="plants-editorial-grid">
          {copy.plants.cards.map((card) => {
            const isCom = card.id === 'commercial';
            const Icon = isCom ? Building2 : Home;
            return (
              <TiltCard
                key={card.id}
                className="reveal"
                maxTilt={6}
                disabled={reducedMotion}
              >
                <article
                  className={`plant-photo-card ${
                    isCom ? 'plant-photo-com' : 'plant-photo-res'
                  }`}
                >
                  <div className="plant-photo-media">
                    <img
                      src={PLANT_PHOTOS[card.id]}
                      alt={card.title}
                      loading="lazy"
                    />
                    <div className="plant-photo-scrim" aria-hidden="true" />
                    <div className="plant-photo-top">
                      <span className="plant-index">
                        {isCom ? '02' : '01'} / {card.badge}
                      </span>
                      <span className="plant-icon-chip" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                    </div>
                  </div>

                  <div className="plant-photo-content">
                    <h3 className="plant-title">{card.title}</h3>
                    <p className="plant-sub">{card.hindiSub}</p>
                    <p className="plant-desc">{card.desc}</p>

                    <ul className="plant-spec-list">
                      {card.points.map((pt) => (
                        <li key={pt}>
                          <Check size={15} strokeWidth={2.5} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="plant-card-footer">
                      <a
                        href="#booking"
                        onClick={() => onSelectPlant(card.plantValue)}
                        className={`btn ${isCom ? 'btn-yellow' : 'btn-outline-light'}`}
                      >
                        <span>{card.cta}</span>
                        <ArrowUpRight size={17} />
                      </a>
                    </div>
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
