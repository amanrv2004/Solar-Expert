import React, { useState } from 'react';
import { MoveHorizontal, ArrowUpRight } from 'lucide-react';
import { MEDIA } from '../data/media';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function BeforeAfterSection({ copy, lang }) {
  const [split, setSplit] = useState(50);
  const { afterImage, beforeImage, isDemoVisual } = MEDIA.slider;

  return (
    <section id="compare" className="section section-alt">
      <div className="container">
        <div className="split-head reveal">
          <div>
            <p className="kicker">{copy.slider.eyebrow}</p>
            <h2 className="display-title">
              {copy.slider.title}{' '}
              <span className="display-accent">{copy.slider.titleAccent}</span>
            </h2>
          </div>
          <p className="lead-copy split-head-lead">{copy.slider.subtitle}</p>
        </div>

        <div className="ba-studio reveal">
          <div className="ba-stage" role="group" aria-label={copy.slider.title}>
            {/* Clean Side */}
            <div className="ba-layer">
              {afterImage ? (
                <img
                  src={afterImage}
                  alt="Spotless cleaned solar panel array"
                  className="ba-img"
                  loading="lazy"
                />
              ) : (
                <div className="ba-procedural-bg" />
              )}
            </div>

            {/* Dusty Side */}
            <div
              className="ba-layer"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              {beforeImage ? (
                <img
                  src={beforeImage}
                  alt="Dusty uncleaned solar panel array"
                  className="ba-img"
                  loading="lazy"
                />
              ) : (
                <>
                  {afterImage ? (
                    <img
                      src={afterImage}
                      alt="Simulated dusty solar panel array"
                      className="ba-img ba-img-dirty"
                      loading="lazy"
                    />
                  ) : (
                    <div className="ba-procedural-bg ba-img-dirty" />
                  )}
                  <div className="ba-dust-overlay" aria-hidden="true" />
                  <div className="ba-dust-specks" aria-hidden="true" />
                </>
              )}
            </div>

            <span className="ba-label ba-label-before">{copy.slider.beforeLabel}</span>
            <span className="ba-label ba-label-after">{copy.slider.afterLabel}</span>

            <div className="ba-divider" style={{ left: `${split}%` }}>
              <div className="ba-handle" aria-hidden="true">
                <MoveHorizontal size={20} strokeWidth={2.2} />
              </div>
            </div>

            <input
              type="range"
              min="4"
              max="96"
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              className="ba-range-input"
              aria-label="Compare dirty and clean solar panels"
            />
          </div>

          <div className="ba-footer-bar">
            <div className="ba-footer-meta">
              <span className="ba-status-dot" aria-hidden="true" />
              <span>
                {isDemoVisual
                  ? copy.slider.demoBadge
                  : copy.slider.realBadge}
              </span>
            </div>

            <a
              href={buildGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <span>{copy.slider.ctaBtn}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
