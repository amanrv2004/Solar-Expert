import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { MEDIA } from '../data/media';

export function GallerySection({ copy, lang }) {
  const [filter, setFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(-1);

  const items = MEDIA.gallery.filter((item) =>
    filter === 'all' ? true : item.type === filter
  );

  const activeItem = activeIndex >= 0 ? items[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(-1);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeItem, items.length]);

  return (
    <section id="gallery" className="section section-alt">
      <div className="container">
        <div className="split-head reveal">
          <div>
            <p className="kicker">{copy.gallery.eyebrow}</p>
            <h2 className="display-title">
              {copy.gallery.title}{' '}
              <span className="display-accent">{copy.gallery.titleAccent}</span>
            </h2>
          </div>

          <div className="gallery-filters" role="tablist" aria-label="Gallery filter">
            {[
              { id: 'all', label: copy.gallery.filterAll },
              { id: 'residential', label: copy.gallery.filterRes },
              { id: 'commercial', label: copy.gallery.filterCom },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={filter === btn.id}
                className={`filter-pill ${filter === btn.id ? 'active' : ''}`}
                onClick={() => {
                  setFilter(btn.id);
                  setActiveIndex(-1);
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <p className="gallery-lead reveal">{copy.gallery.subtitle}</p>

        <div className="gallery-grid">
          {items.map((item, idx) => (
            <article key={item.id} className="gallery-card">
              <button
                type="button"
                className="gallery-pair-btn"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.cityEn} comparison`}
              >
                <div className="gallery-pair">
                  <div className="gallery-slot">
                    <img
                      src={item.beforeImage}
                      alt={`Before cleaning - ${item.cityEn}`}
                      loading="lazy"
                    />
                    <span className="gallery-slot-tag before">{copy.gallery.beforeTag}</span>
                  </div>
                  <div className="gallery-slot">
                    <img
                      src={item.afterImage}
                      alt={`After cleaning - ${item.cityEn}`}
                      loading="lazy"
                    />
                    <span className="gallery-slot-tag after">{copy.gallery.afterTag}</span>
                  </div>
                </div>
                <span className="gallery-zoom-hint" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </button>

              <div className="gallery-card-body">
                <div className="gallery-meta-row">
                  <span className="gallery-city">
                    {lang === 'hi' ? item.cityHi : item.cityEn}
                  </span>
                  <span className="gallery-type-badge">
                    {item.type === 'commercial'
                      ? copy.gallery.filterCom
                      : copy.gallery.filterRes}
                  </span>
                </div>
                <span className="gallery-system">
                  {lang === 'hi' ? item.systemHi : item.systemEn}
                </span>
                <span className="gallery-caption">
                  {lang === 'hi' ? item.captionHi : item.captionEn}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.cityEn}
          onClick={() => setActiveIndex(-1)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-head">
              <div>
                <h3>{lang === 'hi' ? activeItem.cityHi : activeItem.cityEn}</h3>
                <p>{lang === 'hi' ? activeItem.systemHi : activeItem.systemEn}</p>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setActiveIndex(-1)}
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-pair">
              <figure>
                <img src={activeItem.beforeImage} alt={`Before - ${activeItem.cityEn}`} />
                <figcaption className="before">{copy.gallery.beforeTag}</figcaption>
              </figure>
              <figure>
                <img src={activeItem.afterImage} alt={`After - ${activeItem.cityEn}`} />
                <figcaption className="after">{copy.gallery.afterTag}</figcaption>
              </figure>
            </div>

            <div className="lightbox-foot">
              <span>{lang === 'hi' ? activeItem.captionHi : activeItem.captionEn}</span>
              <div className="lightbox-nav">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i - 1 + items.length) % items.length)
                  }
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="lightbox-count">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i + 1) % items.length)}
                  aria-label="Next photo"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
