import React, { useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Handshake,
  ShieldCheck,
  Sun,
  Wind,
} from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

const ICONS = {
  shieldCheck: ShieldCheck,
  clock: Clock,
  handshake: Handshake,
};

const ADVISOR_DATA = {
  en: {
    title: 'Quick Solar Care Advisor',
    sub: 'Check practical cleaning timing based on your rooftop environment (general guidance only).',
    envLabel: 'Surrounding Dust Level',
    plantLabel: 'Plant Type',
    envs: [
      {
        id: 'moderate',
        label: 'Normal City',
        cadence: 'Regular Periodic Care',
        note: 'Routine visual checks help catch pollen, light dust, and bird droppings before buildup hardens.',
      },
      {
        id: 'high',
        label: 'Dusty / Highway',
        cadence: 'More Frequent Cleaning',
        note: 'Fine traffic soot and dry UP/NCR dust cling faster to solar glass, especially during dry summer weeks.',
      },
      {
        id: 'construction',
        label: 'Near Construction',
        cadence: 'Close Monitoring Needed',
        note: 'Cement and brick dust leave a sticky film after morning dew—rinse gently with soft tools only.',
      },
    ],
    bestTimeTitle: 'Recommended Window',
    bestTimeValue: 'Early Morning or Late Evening (Cool Glass)',
    cta: 'Ask on WhatsApp',
  },
  hi: {
    title: 'सोलर देखभाल सलाहकार',
    sub: 'अपनी छत के वातावरण के अनुसार सामान्य सफाई सुझाव देखें (यह केवल सामान्य मार्गदर्शन है)।',
    envLabel: 'आसपास धूल का स्तर',
    plantLabel: 'प्लांट का प्रकार',
    envs: [
      {
        id: 'moderate',
        label: 'सामान्य शहर',
        cadence: 'नियमित अंतराल पर सफाई',
        note: 'समय-समय पर जांच से हल्की धूल और पक्षियों की गंदगी को जमने से पहले साफ किया जा सकता है।',
      },
      {
        id: 'high',
        label: 'अधिक धूल / हाईवे',
        cadence: 'जल्दी-जल्दी देखभाल',
        note: 'यूपी/एनसीआर के सूखे मौसम में ट्रैफिक और हवा की बारीक धूल पैनल ग्लास पर जल्दी जमती है।',
      },
      {
        id: 'construction',
        label: 'निर्माण कार्य के पास',
        cadence: 'नजदीकी निगरानी जरूरी',
        note: 'सीमेंट व ईंट की धूल ओस के साथ परत बना लेती है — इसे केवल मुलायम उपकरणों से साफ कराएं।',
      },
    ],
    bestTimeTitle: 'सही समय',
    bestTimeValue: 'सुबह जल्दी या देर शाम (ठंडे पैनल पर)',
    cta: 'व्हाट्सऐप पर पूछें',
  },
};

export function WhyUsSection({ copy, lang = 'en' }) {
  const [envId, setEnvId] = useState('high');
  const [plant, setPlant] = useState('Residential');
  const adv = ADVISOR_DATA[lang] || ADVISOR_DATA.en;
  const activeEnv = adv.envs.find((e) => e.id === envId) || adv.envs[1];

  const waMsg =
    lang === 'hi'
      ? `नमस्ते Solar Expert, मेरा ${plant === 'Commercial' ? 'कमर्शियल' : 'आवासीय'} सोलर प्लांट "${activeEnv.label}" क्षेत्र में है। कृपया सफाई शेड्यूल की जानकारी दें।`
      : `Hello Solar Expert, my ${plant} solar plant is in a "${activeEnv.label}" area. Please share a suitable cleaning schedule.`;

  return (
    <section id="why-us" className="section">
      <div className="container why-editorial">
        <div className="reveal">
          <p className="kicker">{copy.whyUs.eyebrow}</p>
          <h2 className="display-title">
            {copy.whyUs.title}{' '}
            <span className="display-accent">{copy.whyUs.titleAccent}</span>
          </h2>
          <p className="lead-copy" style={{ marginBottom: '2rem' }}>
            {copy.whyUs.subtitle}
          </p>

          <div className="pillars-editorial">
            {copy.whyUs.pillars.map((pillar, idx) => {
              const Icon = ICONS[pillar.icon] || ShieldCheck;
              return (
                <article key={pillar.id} className="pillar-row pillar-card">
                  <div className="pillar-row-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.9} />
                  </div>
                  <div>
                    <h3 className="pillar-row-title">
                      <span className="pillar-row-num">0{idx + 1}</span>
                      {pillar.title}
                      <span className="pillar-row-hi">• {pillar.hindi}</span>
                    </h3>
                    <p className="pillar-row-desc">{pillar.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Interactive Practical Care Advisor (replaces generic spinning orbit graphic) */}
        <aside className="advisor-card reveal" aria-label={adv.title}>
          <div className="advisor-header">
            <div className="advisor-icon-wrap" aria-hidden="true">
              <Wind size={20} />
            </div>
            <div>
              <h3>{adv.title}</h3>
              <p>{adv.sub}</p>
            </div>
          </div>

          <div className="advisor-group">
            <span className="advisor-label">{adv.envLabel}</span>
            <div className="advisor-tabs" role="tablist">
              {adv.envs.map((env) => (
                <button
                  key={env.id}
                  type="button"
                  role="tab"
                  aria-selected={envId === env.id}
                  className={`advisor-tab ${envId === env.id ? 'active' : ''}`}
                  onClick={() => setEnvId(env.id)}
                >
                  {env.label}
                </button>
              ))}
            </div>
          </div>

          <div className="advisor-group">
            <span className="advisor-label">{adv.plantLabel}</span>
            <div className="advisor-tabs advisor-tabs-2">
              {['Residential', 'Commercial'].map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`advisor-tab ${plant === type ? 'active' : ''}`}
                  onClick={() => setPlant(type)}
                >
                  {type === 'Residential'
                    ? lang === 'hi'
                      ? 'आवासीय'
                      : 'Residential'
                    : lang === 'hi'
                    ? 'कमर्शियल'
                    : 'Commercial'}
                </button>
              ))}
            </div>
          </div>

          <div className="advisor-result">
            <div className="advisor-result-top">
              <span className="advisor-result-tag">{activeEnv.cadence}</span>
              <span className="advisor-result-plant">
                {plant === 'Commercial'
                  ? lang === 'hi'
                    ? 'कमर्शियल'
                    : 'Commercial'
                  : lang === 'hi'
                  ? 'आवासीय'
                  : 'Residential'}
              </span>
            </div>
            <p className="advisor-result-note">{activeEnv.note}</p>

            <div className="advisor-time-row">
              <Sun size={16} />
              <div>
                <span className="advisor-time-label">{adv.bestTimeTitle}</span>
                <strong>{adv.bestTimeValue}</strong>
              </div>
            </div>
          </div>

          <a
            href={buildGeneralWhatsAppUrl(lang, waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-yellow advisor-cta"
          >
            <span>{adv.cta}</span>
            <ArrowUpRight size={17} />
          </a>
        </aside>
      </div>
    </section>
  );
}
