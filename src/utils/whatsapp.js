import { BRAND } from '../data/content';

export function buildGeneralWhatsAppUrl(lang = 'en', customText = '') {
  const defaultMsg =
    lang === 'hi'
      ? 'नमस्ते Solar Expert, मुझे सोलर पैनल क्लीनिंग और मेंटेनेंस सर्विस के बारे में जानकारी चाहिए।'
      : 'Hello Solar Expert, I would like to enquire about solar panel cleaning and maintenance service.';
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(customText || defaultMsg)}`;
}

export function buildBookingWhatsAppUrl(form, lang = 'en') {
  const isHi = lang === 'hi';
  const plantLabel =
    form.plantType === 'Commercial'
      ? isHi
        ? 'कमर्शियल (Commercial)'
        : 'Commercial'
      : isHi
      ? 'आवासीय (Residential)'
      : 'Residential';

  const lines = isHi
    ? [
        'नमस्ते *Solar Expert*, मैं सोलर पैनल क्लीनिंग सर्विस बुक करना चाहता/चाहती हूँ:',
        '',
        `• नाम: ${form.name}`,
        `• मोबाइल: ${form.phone}`,
        `• शहर / क्षेत्र: ${form.city}`,
        `• प्लांट प्रकार: ${plantLabel}`,
        `• पैनल संख्या / क्षमता: ${form.size}`,
        `• पसंदीदा तारीख: ${form.date}`,
        form.notes ? `• अन्य जानकारी: ${form.notes}` : null,
      ]
    : [
        'Hello *Solar Expert*, I would like to book a solar panel cleaning service:',
        '',
        `• Name: ${form.name}`,
        `• Phone: ${form.phone}`,
        `• City / Area: ${form.city}`,
        `• Plant Type: ${plantLabel}`,
        `• Panels / Capacity: ${form.size}`,
        `• Preferred Date: ${form.date}`,
        form.notes ? `• Notes: ${form.notes}` : null,
      ];

  const message = lines.filter((line) => line !== null).join('\n');
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}
