import React, { useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Home,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND } from '../data/content';
import { buildBookingWhatsAppUrl } from '../utils/whatsapp';

export function BookingSection({ copy, lang, preselectedPlant, preselectedCity }) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    plantType: 'Residential',
    size: '',
    date: todayStr,
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

  useEffect(() => {
    if (preselectedPlant) {
      setForm((prev) => ({ ...prev, plantType: preselectedPlant }));
    }
  }, [preselectedPlant]);

  useEffect(() => {
    if (preselectedCity) {
      setForm((prev) => ({ ...prev, city: preselectedCity }));
    }
  }, [preselectedCity]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const digitsOnly = form.phone.replace(/\D/g, '');

    if (!form.name.trim()) nextErrors.name = copy.booking.form.errRequired;
    if (digitsOnly.length < 10) nextErrors.phone = copy.booking.form.errPhone;
    if (!form.city.trim()) nextErrors.city = copy.booking.form.errRequired;
    if (!form.size.trim()) nextErrors.size = copy.booking.form.errRequired;
    if (!form.date) nextErrors.date = copy.booking.form.errRequired;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const url = buildBookingWhatsAppUrl(
      { ...form, phone: digitsOnly.slice(-10) },
      lang
    );
    setLastWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const isHi = lang === 'hi';
  const previewPlant =
    form.plantType === 'Commercial'
      ? isHi
        ? 'कमर्शियल'
        : 'Commercial'
      : isHi
      ? 'आवासीय'
      : 'Residential';

  return (
    <section id="booking" className="section section-alt">
      <div className="container">
        <div className="split-head reveal">
          <div>
            <p className="kicker">{copy.booking.eyebrow}</p>
            <h2 className="display-title">
              {copy.booking.title}{' '}
              <span className="display-accent">{copy.booking.titleAccent}</span>
            </h2>
          </div>
          <p className="lead-copy split-head-lead">{copy.booking.subtitle}</p>
        </div>

        <div className="booking-grid">
          <aside className="booking-info-card reveal">
            <div className="booking-info-row">
              <div className="booking-info-icon" aria-hidden="true">
                <Phone size={20} />
              </div>
              <div>
                <div className="booking-info-label">{copy.booking.directCallLabel}</div>
                <a href={BRAND.phoneTel} className="booking-info-value">
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="booking-info-row">
              <div className="booking-info-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div>
                <div className="booking-info-label">{copy.booking.areaLabel}</div>
                <div className="booking-info-value">{copy.booking.areaValue}</div>
              </div>
            </div>

            {/* Live WhatsApp Message Preview — builds instant trust */}
            <div className="wa-preview-box">
              <div className="wa-preview-head">
                <MessageCircle size={15} />
                <span>{isHi ? 'व्हाट्सऐप संदेश प्रीव्यू' : 'WhatsApp Message Preview'}</span>
              </div>
              <div className="wa-preview-bubble">
                <p>
                  {isHi
                    ? 'नमस्ते Solar Expert, मुझे सोलर पैनल सफाई बुक करनी है:'
                    : 'Hello Solar Expert, I would like to book solar panel cleaning:'}
                </p>
                <ul>
                  <li>
                    <strong>{isHi ? 'नाम' : 'Name'}:</strong>{' '}
                    {form.name || (isHi ? 'आपका नाम' : 'Your name')}
                  </li>
                  <li>
                    <strong>{isHi ? 'शहर' : 'City'}:</strong>{' '}
                    {form.city || (isHi ? 'नोएडा / लखनऊ / ...' : 'Noida / Lucknow / ...')}
                  </li>
                  <li>
                    <strong>{isHi ? 'प्लांट' : 'Plant'}:</strong> {previewPlant}
                    {form.size ? ` • ${form.size}` : ''}
                  </li>
                  <li>
                    <strong>{isHi ? 'तारीख' : 'Date'}:</strong> {form.date}
                  </li>
                </ul>
              </div>
            </div>
          </aside>

          <form
            className="booking-form-card reveal"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-grid">
              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="bk-name">
                  {copy.booking.form.name}
                  <span className="req">*</span>
                </label>
                <input
                  id="bk-name"
                  type="text"
                  autoComplete="name"
                  placeholder={copy.booking.form.namePh}
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                <label htmlFor="bk-phone">
                  {copy.booking.form.phone}
                  <span className="req">*</span>
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder={copy.booking.form.phonePh}
                  value={form.phone}
                  onChange={(e) => setField('phone', e.target.value)}
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>

              <div className={`field ${errors.city ? 'has-error' : ''}`}>
                <label htmlFor="bk-city">
                  {copy.booking.form.city}
                  <span className="req">*</span>
                </label>
                <input
                  id="bk-city"
                  type="text"
                  placeholder={copy.booking.form.cityPh}
                  value={form.city}
                  onChange={(e) => setField('city', e.target.value)}
                />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </div>

              <div className={`field ${errors.date ? 'has-error' : ''}`}>
                <label htmlFor="bk-date">
                  {copy.booking.form.date}
                  <span className="req">*</span>
                </label>
                <input
                  id="bk-date"
                  type="date"
                  min={todayStr}
                  value={form.date}
                  onChange={(e) => setField('date', e.target.value)}
                />
                {errors.date && <span className="field-error">{errors.date}</span>}
              </div>

              <div className="field span-2">
                <span className="field-label">
                  {copy.booking.form.plantType}
                  <span className="req">*</span>
                </span>
                <div
                  className="plant-radio-group"
                  role="radiogroup"
                  aria-label={copy.booking.form.plantType}
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.plantType === 'Residential'}
                    className={`plant-radio-btn ${
                      form.plantType === 'Residential' ? 'selected' : ''
                    }`}
                    onClick={() => setField('plantType', 'Residential')}
                  >
                    <Home size={16} />
                    <span>{copy.booking.form.residential}</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.plantType === 'Commercial'}
                    className={`plant-radio-btn ${
                      form.plantType === 'Commercial' ? 'selected' : ''
                    }`}
                    onClick={() => setField('plantType', 'Commercial')}
                  >
                    <Building2 size={16} />
                    <span>{copy.booking.form.commercial}</span>
                  </button>
                </div>
              </div>

              <div className={`field span-2 ${errors.size ? 'has-error' : ''}`}>
                <label htmlFor="bk-size">
                  {copy.booking.form.size}
                  <span className="req">*</span>
                </label>
                <input
                  id="bk-size"
                  type="text"
                  placeholder={copy.booking.form.sizePh}
                  value={form.size}
                  onChange={(e) => setField('size', e.target.value)}
                />
                {errors.size && <span className="field-error">{errors.size}</span>}
              </div>

              <div className="field span-2">
                <label htmlFor="bk-notes">{copy.booking.form.notes}</label>
                <textarea
                  id="bk-notes"
                  rows={2}
                  placeholder={copy.booking.form.notesPh}
                  value={form.notes}
                  onChange={(e) => setField('notes', e.target.value)}
                />
              </div>
            </div>

            <div className="form-submit-row">
              <button type="submit" className="btn btn-whatsapp btn-lg">
                <MessageCircle size={19} />
                <span>{copy.booking.form.submit}</span>
              </button>
              <p className="form-hint">{copy.booking.form.hint}</p>
            </div>

            {lastWhatsappUrl && (
              <div className="form-sent-banner" role="status">
                <strong style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <CheckCircle2 size={18} />
                  {copy.booking.form.sentTitle}
                </strong>
                <span>{copy.booking.form.sentFallback}</span>
                <a
                  href={lastWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                  style={{ alignSelf: 'flex-start' }}
                >
                  <MessageCircle size={15} />
                  <span>{copy.booking.form.openAgain}</span>
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
