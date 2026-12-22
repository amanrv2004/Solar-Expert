import React, { useEffect, useRef, useState } from 'react';
import { Eye, Layers, Scan, Shield, Sparkles, Zap } from 'lucide-react';
import { useDeviceTier } from '../hooks/useDeviceTier';

const PANEL_DETAILS = {
  en: {
    eyebrow: 'INSIDE THE SOLAR PANEL',
    title: 'Zoom In & See What',
    titleAccent: 'Needs Safe Care',
    subtitle:
      'Scroll down (or tap any layer below) to zoom into the solar panel and inspect the key surfaces our cleaning process protects.',
    zoomLabel: 'Zoom Level',
    overviewBtn: 'Full View',
    items: [
      {
        id: 'glass',
        num: '01',
        icon: 'shield',
        label: 'Glass',
        title: 'Anti-Reflective Solar Glass',
        desc: 'The outer glass lets sunlight pass cleanly into the cells. Metal scrapers or harsh chemicals can scratch this coating and cause dust to stick faster.',
        // Target focal point (%) inside the 16:9 panel diagram
        x: 34,
        y: 36,
        scale: 1.95,
      },
      {
        id: 'cells',
        num: '02',
        icon: 'sparkles',
        label: 'Cells',
        title: 'Photovoltaic Silicon Cells',
        desc: 'Every deep-blue cell converts daylight into electricity. Dust film, soot, and bird droppings cast tiny shadows that reduce panel output.',
        x: 56,
        y: 52,
        scale: 2.15,
      },
      {
        id: 'busbars',
        num: '03',
        icon: 'zap',
        label: 'Busbars',
        title: 'Silver Micro-Busbars',
        desc: 'Fine metallic lines carry current across each cell. Keeping the glass evenly clean helps prevent localized heat buildup (hotspots).',
        x: 68,
        y: 34,
        scale: 2.3,
      },
      {
        id: 'frame',
        num: '04',
        icon: 'layers',
        label: 'Frame',
        title: 'Aluminum Frame & Lower Edge',
        desc: 'Mud, sand, and morning dew settle along the bottom lip first. Regular rinsing clears this ridge before thick grime hardens.',
        x: 42,
        y: 78,
        scale: 2.05,
      },
    ],
  },
  hi: {
    eyebrow: 'सोलर पैनल की अंदरूनी जांच',
    title: 'जूम करके देखें कि',
    titleAccent: 'किन हिस्सों की देखभाल जरूरी है',
    subtitle:
      'नीचे स्क्रॉल करें (या किसी भी हिस्से पर टैप करें) और सोलर पैनल में जूम करके देखें कि हमारी सुरक्षित सफाई किन भागों की रक्षा करती है।',
    zoomLabel: 'जूम स्तर',
    overviewBtn: 'पूरा दृश्य',
    items: [
      {
        id: 'glass',
        num: '01',
        icon: 'shield',
        label: 'ग्लास',
        title: 'एंटी-रिफ्लेक्टिव सोलर ग्लास',
        desc: 'ऊपरी ग्लास धूप को अंदर सेल्स तक पहुंचाता है। नुकीले औजार या कठोर केमिकल इसकी कोटिंग को खरोंच सकते हैं।',
        x: 34,
        y: 36,
        scale: 1.95,
      },
      {
        id: 'cells',
        num: '02',
        icon: 'sparkles',
        label: 'सेल्स',
        title: 'फोटोवोल्टिक सिलिकॉन सेल्स',
        desc: 'हर गहरा नीला सेल धूप को बिजली में बदलता है। धूल, धुएं और पक्षियों की गंदगी से इस पर छाया पड़ती है और उत्पादन घटता है।',
        x: 56,
        y: 52,
        scale: 2.15,
      },
      {
        id: 'busbars',
        num: '03',
        icon: 'zap',
        label: 'बसबार',
        title: 'सिल्वर माइक्रो-बसबार लाइनें',
        desc: 'ये बारीक धातु की रेखाएं हर सेल से करंट इकट्ठा करती हैं। बराबर साफ ग्लास हॉटस्पॉट की समस्या से बचाने में मदद करता है।',
        x: 68,
        y: 34,
        scale: 2.3,
      },
      {
        id: 'frame',
        num: '04',
        icon: 'layers',
        label: 'फ्रेम',
        title: 'एल्यूमीनियम फ्रेम व निचला किनारा',
        desc: 'धूल, मिट्टी और ओस सबसे पहले निचले किनारे पर जमा होती है। नियमित सफाई इस परत को जमने से रोकती है।',
        x: 42,
        y: 78,
        scale: 2.05,
      },
    ],
  },
};

const ICONS = {
  shield: Shield,
  sparkles: Sparkles,
  zap: Zap,
  layers: Layers,
};

export function PanelZoomSection({ lang = 'en' }) {
  const runwayRef = useRef(null);
  const { reducedMotion } = useDeviceTier();
  const data = PANEL_DETAILS[lang] || PANEL_DETAILS.en;

  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualId, setManualId] = useState(null);

  useEffect(() => {
    if (reducedMotion || !runwayRef.current) return undefined;

    let st;
    let cancelled = false;

    const setup = async () => {
      const [gsapMod, scrollMod] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled || !runwayRef.current) return;

      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = scrollMod.ScrollTrigger || scrollMod.default;
      gsap.registerPlugin(ScrollTrigger);

      st = ScrollTrigger.create({
        trigger: runwayRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.55,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          if (self.progress > 0.02 && self.progress < 0.98) {
            setManualId(null);
          }
        },
      });
    };

    setup();

    return () => {
      cancelled = true;
      st?.kill();
    };
  }, [reducedMotion]);

  // Compute active detail index from scroll OR manual button selection
  let activeItem = null;
  if (manualId) {
    activeItem = data.items.find((it) => it.id === manualId) || null;
  } else if (!reducedMotion && scrollProgress >= 0.14) {
    const idx = Math.min(
      data.items.length - 1,
      Math.floor(((scrollProgress - 0.14) / 0.86) * data.items.length)
    );
    activeItem = data.items[idx];
  } else if (reducedMotion) {
    activeItem = data.items[0];
  }

  // Smooth zoom transform targeting the active anatomy point
  const scale = activeItem ? activeItem.scale : 1 + scrollProgress * 0.25;
  const tx = activeItem ? (50 - activeItem.x) * 0.58 : 0;
  const ty = activeItem ? (50 - activeItem.y) * 0.58 : 0;
  const zoomPercent = Math.round(scale * 100);

  return (
    <section
      id="panel-details"
      ref={runwayRef}
      className={`pz-runway ${reducedMotion ? 'pz-static' : ''}`}
      aria-label={data.eyebrow}
    >
      <div className="pz-sticky">
        <div className="container pz-layout">
          {/* Top / Left Editorial Controls */}
          <div className="pz-header">
            <p className="kicker">{data.eyebrow}</p>
            <h2 className="display-title pz-title">
              {data.title} <span className="display-accent">{data.titleAccent}</span>
            </h2>
            <p className="lead-copy pz-sub">{data.subtitle}</p>

            {/* Quick tap focus buttons */}
            <div className="pz-tabs" role="tablist" aria-label="Panel detail focus">
              <button
                type="button"
                role="tab"
                aria-selected={!activeItem}
                className={`pz-tab ${!activeItem ? 'active' : ''}`}
                onClick={() => setManualId(null)}
              >
                <Eye size={14} />
                <span>{data.overviewBtn}</span>
              </button>
              {data.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeItem?.id === item.id}
                  className={`pz-tab ${activeItem?.id === item.id ? 'active' : ''}`}
                  onClick={() => setManualId(item.id)}
                >
                  <span className="pz-tab-num">{item.num}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Active Detail Readout Card */}
            <div className="pz-detail-card" aria-live="polite">
              {activeItem ? (
                <>
                  <div className="pz-detail-head">
                    <span className="pz-detail-badge">
                      {(() => {
                        const Icon = ICONS[activeItem.icon] || Scan;
                        return <Icon size={16} />;
                      })()}
                      <span>{activeItem.num}</span>
                    </span>
                    <h3>{activeItem.title}</h3>
                  </div>
                  <p>{activeItem.desc}</p>
                </>
              ) : (
                <>
                  <div className="pz-detail-head">
                    <span className="pz-detail-badge">
                      <Scan size={16} />
                      <span>00</span>
                    </span>
                    <h3>
                      {lang === 'hi'
                        ? 'सोलर पैनल का पूरा दृश्य'
                        : 'Full Solar Panel Overview'}
                    </h3>
                  </div>
                  <p>
                    {lang === 'hi'
                      ? 'ग्लास, सिलिकॉन सेल्स, माइक्रो-बसबार और एल्यूमीनियम फ्रेम में जूम करने के लिए स्क्रॉल करें या ऊपर बटन दबाएं।'
                      : 'Scroll down or click any part above to zoom in on the glass, silicon cells, micro-busbars, and aluminum frame.'}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Right: Crisp Zooming Solar Panel Inspection Stage */}
          <div className="pz-stage-wrap">
            <div className="pz-stage">
              {/* Zooming SVG/Photo layered solar panel */}
              <div
                className="pz-zoom-plane"
                style={{
                  transform: `scale(${scale.toFixed(3)}) translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%)`,
                }}
              >
                <svg
                  className="pz-panel-svg"
                  viewBox="0 0 800 500"
                  role="img"
                  aria-label="Detailed monocrystalline solar panel anatomy"
                >
                  <defs>
                    <linearGradient id="pz-frame" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#e8eef5" />
                      <stop offset="50%" stopColor="#b8c8da" />
                      <stop offset="100%" stopColor="#8fa5bd" />
                    </linearGradient>
                    <linearGradient id="pz-glass" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#0a295c" />
                      <stop offset="48%" stopColor="#124ca0" />
                      <stop offset="100%" stopColor="#071f47" />
                    </linearGradient>
                  </defs>

                  {/* Outer Anodized Aluminum Frame */}
                  <rect x="26" y="24" width="748" height="452" rx="18" fill="url(#pz-frame)" />
                  <rect x="44" y="42" width="712" height="416" rx="8" fill="#eaf3fb" />

                  {/* Monocrystalline Silicon Cell Grid (6 × 4 close-up macro view) */}
                  {Array.from({ length: 4 }).map((_, row) =>
                    Array.from({ length: 6 }).map((__, col) => {
                      const x = 54 + col * 116;
                      const y = 52 + row * 101;
                      return (
                        <g key={`${row}-${col}`}>
                          <rect
                            x={x}
                            y={y}
                            width="110"
                            height="95"
                            rx="5"
                            fill="url(#pz-glass)"
                          />
                          {/* Silver Micro-Busbars inside every cell */}
                          <line x1={x + 28} y1={y} x2={x + 28} y2={y + 95} stroke="rgba(218,238,255,0.68)" strokeWidth="1.6" />
                          <line x1={x + 55} y1={y} x2={x + 55} y2={y + 95} stroke="rgba(218,238,255,0.68)" strokeWidth="1.6" />
                          <line x1={x + 82} y1={y} x2={x + 82} y2={y + 95} stroke="rgba(218,238,255,0.68)" strokeWidth="1.6" />
                          {/* Ultra-fine horizontal finger grid */}
                          {Array.from({ length: 9 }).map((___, fi) => (
                            <line
                              key={fi}
                              x1={x + 2}
                              y1={y + 10 + fi * 9.5}
                              x2={x + 108}
                              y2={y + 10 + fi * 9.5}
                              stroke="rgba(200,228,255,0.22)"
                              strokeWidth="0.65"
                            />
                          ))}
                          {/* Subtle corner diamond chamfers */}
                          <polygon points={`${x},${y} ${x + 7},${y} ${x},${y + 7}`} fill="#eaf3fb" />
                          <polygon points={`${x + 110},${y} ${x + 103},${y} ${x + 110},${y + 7}`} fill="#eaf3fb" />
                          <polygon points={`${x},${y + 95} ${x + 7},${y + 95} ${x},${y + 88}`} fill="#eaf3fb" />
                          <polygon points={`${x + 110},${y + 95} ${x + 103},${y + 95} ${x + 110},${y + 88}`} fill="#eaf3fb" />
                        </g>
                      );
                    })
                  )}

                  {/* Lower-edge subtle dust-accumulation zone highlight */}
                  <rect
                    x="44"
                    y="436"
                    width="712"
                    height="22"
                    rx="4"
                    fill="rgba(182,138,82,0.24)"
                  />

                </svg>

                {/* Interactive Hotspot Pins */}
                {data.items.map((item) => {
                  const isActive = activeItem?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`pz-pin ${isActive ? 'active' : ''}`}
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                      onClick={() => setManualId(item.id)}
                      aria-label={item.title}
                    >
                      <span>{item.num}</span>
                    </button>
                  );
                })}
              </div>

              {/* Clean Viewfinder Corner HUD */}
              <div className="pz-hud-top">
                <span className="pz-hud-chip">
                  <Scan size={13} />
                  <span>
                    {data.zoomLabel}: <strong>{zoomPercent}%</strong>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
