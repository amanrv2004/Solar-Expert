// =====================================================================
// CENTRAL MEDIA CONFIGURATION — REPLACE IMAGES & GALLERY PHOTOS HERE
// =====================================================================
// Tip: Drop your real site photos into /public/images/ and update the paths below.
// All gallery slots currently use realistic illustrative visuals so the page
// looks complete out of the box. Replace them with your real client photos
// anytime.

export const MEDIA = {
  // Before / After Interactive Comparison Slider
  // Replace `afterImage` with a real clean solar rooftop photo from your work.
  // If `beforeImage` is null, a realistic aligned dust/grime layer is drawn
  // over `afterImage` so both halves line up pixel-for-pixel.
  slider: {
    afterImage: '/images/solar-clean-demo.jpg',
    beforeImage: '/images/solar-dirty-demo.jpg',
    isDemoVisual: true, // Set to false after replacing with your real site photo
  },

  // Work Gallery — Realistic illustrative before/after pairs
  gallery: [
    {
      id: 'gallery-1',
      type: 'residential',
      cityEn: 'Residential Rooftop',
      cityHi: 'आवासीय रूफटॉप',
      systemEn: 'Home Terrace Solar Array',
      systemHi: 'घरेलू छत सोलर प्लांट',
      beforeImage: '/images/gallery-res-before.jpg',
      afterImage: '/images/gallery-res-after.jpg',
      captionEn: 'Sample visual — dust & sand film removed for clear glass reflection',
      captionHi: 'उदाहरण फोटो — साफ ग्लास चमक के लिए धूल और मिट्टी की सफाई',
    },
    {
      id: 'gallery-2',
      type: 'commercial',
      cityEn: 'Commercial Warehouse Roof',
      cityHi: 'कमर्शियल गोदाम छत',
      systemEn: 'Industrial Metal Shed Solar Plant',
      systemHi: 'इंडस्ट्रियल शेड सोलर प्लांट',
      beforeImage: '/images/gallery-com-before.jpg',
      afterImage: '/images/gallery-com-after.jpg',
      captionEn: 'Sample visual — soot and heavy pollution grime cleared across rows',
      captionHi: 'उदाहरण फोटो — सभी कतारों से धूल और प्रदूषण की परत की सफाई',
    },
    {
      id: 'gallery-3',
      type: 'residential',
      cityEn: 'Close-Up Panel Care',
      cityHi: 'पैनल ग्लास सफाई',
      systemEn: 'Dust & Bird Dropping Removal',
      systemHi: 'धूल एवं पक्षियों की गंदगी सफाई',
      beforeImage: '/images/gallery-closeup-before.jpg',
      afterImage: '/images/solar-clean-demo.jpg',
      captionEn: 'Sample visual — gentle cleaning for stubborn grime without scratches',
      captionHi: 'उदाहरण फोटो — बिना खरोंच के जमी गंदगी की सुरक्षित सफाई',
    },
    {
      id: 'gallery-4',
      type: 'commercial',
      cityEn: 'Office / Institutional Terrace',
      cityHi: 'ऑफिस / संस्थान छत',
      systemEn: 'Fresh Rinse & Glass Shine',
      systemHi: 'ताजा धुलाई एवं ग्लास चमक',
      beforeImage: '/images/gallery-inst-before.jpg',
      afterImage: '/images/gallery-inst-after.jpg',
      captionEn: 'Sample visual — morning rinse for safe cooling and spotless panels',
      captionHi: 'उदाहरण फोटो — सुबह की सुरक्षित धुलाई से चमकदार सोलर पैनल',
    },
  ],
};
