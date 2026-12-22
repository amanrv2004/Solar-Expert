import React from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/content';

const AREA_COPY = {
  en: {
    eyebrow: 'SERVICE AREA',
    title: 'Serving All',
    titleAccent: 'UP, Delhi & Delhi NCR',
    subtitle:
      'Tap your city below to pre-fill your booking request—we serve residential and commercial solar plants across Uttar Pradesh, Delhi, and Delhi NCR.',
    bottomNote: 'Nearby town or district not listed? Call',
    bottomTail: '— we cover all UP, Delhi & Delhi NCR.',
    regions: [
      {
        id: 'up',
        num: '01',
        name: 'Uttar Pradesh (UP)',
        badge: 'All Districts',
        desc: 'Residential homes, schools, warehouses & industrial solar plants across the state.',
        cities: [
          'Lucknow',
          'Kanpur',
          'Agra',
          'Meerut',
          'Varanasi',
          'Prayagraj',
          'Bareilly',
          'Aligarh',
          'Mathura',
          'Moradabad',
          'Gorakhpur',
          'Jhansi',
        ],
      },
      {
        id: 'delhi',
        num: '02',
        name: 'Delhi (NCT)',
        badge: 'All Zones',
        desc: 'Safe rooftop cleaning for independent houses, builder floors, offices & showrooms.',
        cities: [
          'South Delhi',
          'North Delhi',
          'East Delhi',
          'West Delhi',
          'Central Delhi',
          'Dwarka',
          'Rohini',
          'Saket',
          'Janakpuri',
          'Vasant Kunj',
        ],
      },
      {
        id: 'ncr',
        num: '03',
        name: 'Delhi NCR',
        badge: 'Full Coverage',
        desc: 'Organized maintenance visits for villas, societies, factories & commercial hubs.',
        cities: [
          'Noida',
          'Greater Noida',
          'Ghaziabad',
          'Gurugram',
          'Faridabad',
          'Indirapuram',
          'Vasundhara',
          'Sonipat',
          'Bahadurgarh',
          'Manesar',
        ],
      },
    ],
  },
  hi: {
    eyebrow: 'सेवा क्षेत्र',
    title: 'संपूर्ण',
    titleAccent: 'UP, दिल्ली एवं दिल्ली NCR में सेवा',
    subtitle:
      'बुकिंग फॉर्म में शहर भरने के लिए नीचे अपने शहर पर टैप करें—हम उत्तर प्रदेश, दिल्ली और दिल्ली एनसीआर में आवासीय व कमर्शियल दोनों प्लांट की सफाई करते हैं।',
    bottomNote: 'आपका शहर या कस्बा सूची में नहीं है? कॉल करें',
    bottomTail: '— हम पूरे यूपी, दिल्ली और दिल्ली NCR में सेवा देते हैं।',
    regions: [
      {
        id: 'up',
        num: '01',
        name: 'उत्तर प्रदेश (UP)',
        badge: 'सभी जिले',
        desc: 'घर, स्कूल, गोदाम और इंडस्ट्रियल सोलर प्लांट की सुरक्षित सफाई सेवा।',
        cities: [
          'लखनऊ',
          'कानपुर',
          'आगरा',
          'मेरठ',
          'वाराणसी',
          'प्रयागराज',
          'बरेली',
          'अलीगढ़',
          'मथुरा',
          'मुरादाबाद',
          'गोरखपुर',
          'झांसी',
        ],
      },
      {
        id: 'delhi',
        num: '02',
        name: 'दिल्ली (Delhi)',
        badge: 'सभी क्षेत्र',
        desc: 'घरों, बिल्डर फ्लोर, ऑफिस और शोरूम की छतों के लिए सुरक्षित सफाई।',
        cities: [
          'साउथ दिल्ली',
          'नॉर्थ दिल्ली',
          'ईस्ट दिल्ली',
          'वेस्ट दिल्ली',
          'सेंट्रल दिल्ली',
          'द्वारका',
          'रोहिणी',
          'साकेत',
          'जनकपुरी',
          'वसंत कुंज',
        ],
      },
      {
        id: 'ncr',
        num: '03',
        name: 'दिल्ली एनसीआर (NCR)',
        badge: 'पूर्ण कवरेज',
        desc: 'विला, सोसायटी, फैक्ट्री और कमर्शियल बिल्डिंग्स के लिए समय पर सेवा।',
        cities: [
          'नोएडा',
          'ग्रेटर नोएडा',
          'गाजियाबाद',
          'गुरुग्राम',
          'फरीदाबाद',
          'इंदिरापुरम',
          'वसुंधरा',
          'सोनीपत',
          'बहादुरगढ़',
          'मानेसर',
        ],
      },
    ],
  },
};

export function ServiceAreaSection({ lang = 'en', onSelectCity }) {
  const data = AREA_COPY[lang] || AREA_COPY.en;

  const handleCityClick = (city) => {
    onSelectCity?.(city);
    const el = document.getElementById('booking');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <section id="service-area" className="section section-alt">
      <div className="container">
        <div className="split-head reveal">
          <div>
            <p className="kicker">{data.eyebrow}</p>
            <h2 className="display-title">
              {data.title} <span className="display-accent">{data.titleAccent}</span>
            </h2>
          </div>
          <p className="lead-copy split-head-lead">{data.subtitle}</p>
        </div>

        <div className="area-grid">
          {data.regions.map((region) => (
            <article
              key={region.id}
              className={`area-card area-card-${region.id} reveal`}
            >
              <div className="area-card-head">
                <div className="area-title-wrap">
                  <span className="area-num">{region.num}</span>
                  <div>
                    <h3 className="area-name">{region.name}</h3>
                    <span className="area-badge">
                      <MapPin size={12} />
                      {region.badge}
                    </span>
                  </div>
                </div>
              </div>

              <p className="area-desc">{region.desc}</p>

              <div className="area-cities">
                {region.cities.map((city) => (
                  <button
                    key={city}
                    type="button"
                    className="city-pill"
                    onClick={() => handleCityClick(city)}
                  >
                    <span>{city}</span>
                    <ArrowUpRight size={12} />
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="area-call-bar reveal">
          <MapPin size={18} className="area-call-icon" />
          <span>
            {data.bottomNote}{' '}
            <a href={BRAND.phoneTel} className="area-call-link">
              <Phone size={14} />
              {BRAND.phoneDisplay}
            </a>{' '}
            {data.bottomTail}
          </span>
        </div>
      </div>
    </section>
  );
}
