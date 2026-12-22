import React from 'react';
import { CheckCircle2, Droplets, PhoneCall, Search } from 'lucide-react';

const ICONS = {
  phone: PhoneCall,
  search: Search,
  droplets: Droplets,
  checkCircle: CheckCircle2,
};

export function ProcessSection({ copy }) {
  return (
    <section id="process" className="section section-alt">
      <div className="container">
        <div className="split-head reveal">
          <div>
            <p className="kicker">{copy.process.eyebrow}</p>
            <h2 className="display-title">
              {copy.process.title}{' '}
              <span className="display-accent">{copy.process.titleAccent}</span>
            </h2>
          </div>
          <p className="lead-copy split-head-lead">{copy.process.subtitle}</p>
        </div>

        <div className="process-track-wrap">
          <div className="process-connector" aria-hidden="true">
            <div className="process-connector-fill" />
          </div>

          <div className="ledger-grid">
            {copy.process.steps.map((step) => {
              const Icon = ICONS[step.icon] || CheckCircle2;
              return (
                <article key={step.num} className="ledger-step process-card">
                  <div className="ledger-step-head">
                    <span className="ledger-num">{step.num}</span>
                    <div className="ledger-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.9} />
                    </div>
                  </div>
                  <h3 className="ledger-title">{step.title}</h3>
                  <p className="ledger-sub">{step.hindi}</p>
                  <p className="ledger-desc">{step.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
