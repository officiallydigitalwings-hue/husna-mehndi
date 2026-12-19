/**
 * Central Configuration for Husna Mehndi Art
 * 
 * All business details, contact information, and WhatsApp settings are stored here.
 * To update the phone number or WhatsApp destination, edit the values below.
 */

export const BUSINESS_CONFIG = {
  name: "Husna Mehndi Art",
  shortName: "Husna Mehndi",
  tagline: "The Art of Traditional Mehndi",
  subtitle: "Every Detail Tells a Beautiful Story",
  description: "Exquisite bridal, Arabic, traditional, and bespoke mehndi artistry for weddings, engagements, and festive celebrations. Crafted with passion, precision, and an eye for every intricate detail.",
  
  // WhatsApp Configuration (Pure enquiry redirection - no backend required)
  // Format for WhatsApp API: Country code + Number without '+' or spaces. e.g., '917304307064'
  whatsapp: {
    rawNumber: "917304307064",
    displayNumber: "+91 73043 07064",
    defaultMessage: "Hello Husna Mehndi Art! I would like to enquire about your mehndi services.",
  },

  // Contact Details
  contact: {
    phone: "+91 73043 07064",
    email: "enquiries@husnamehndiart.com",
    location: "Mumbai, Maharashtra, India",
    serviceArea: "Available for Bridal & Destination Bookings across India & Worldwide",
    workingHours: "Monday – Sunday: 9:00 AM – 8:00 PM (By Appointment Only)",
  },

  // Social Links
  social: {
    instagram: "https://instagram.com/husnamehndiart",
    instagramHandle: "@husnamehndiart",
    pinterest: "https://pinterest.com/husnamehndiart",
    facebook: "https://facebook.com/husnamehndiart",
    youtube: "https://youtube.com/@husnamehndiart",
  },

  // Brand Values & Real Business Strengths
  strengths: [
    {
      title: "Intricate Precision",
      description: "Meticulous freehand linework with razor-sharp symmetry, delicate paisleys, and fine netting (jali).",
      icon: "Sparkles",
    },
    {
      title: "100% Organic Henna",
      description: "Triple-filtered Rajastani henna powder blended fresh with eucalyptus, tea tree, and cajeput oils for a rich dark stain.",
      icon: "Leaf",
    },
    {
      title: "Bespoke Storytelling",
      description: "Custom bridal patterns that gracefully weave couple portraits, auspicious dates, skyline memories, and love notes.",
      icon: "HeartHandshake",
    },
    {
      title: "Patient & Personalized",
      description: "Calm, gentle, and unhurried application ensuring bridal comfort during hours of joyous pre-wedding festivities.",
      icon: "Clock",
    },
    {
      title: "All Celebrations",
      description: "Versatile styles tailored for grand weddings, intimate sangeet nights, engagements, Karwa Chauth, Eid, and festivals.",
      icon: "Crown",
    },
  ],

  // Navigation Links
  navLinks: [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Galleries", path: "/gallery" },
    { label: "Contact Us", path: "/contact" },
  ],
};

/**
 * Utility to generate a formatted WhatsApp enquiry link
 */
export const buildWhatsAppUrl = (formData = {}) => {
  const { name, phone, date, location, service, details } = formData;
  
  let message = `Hello Husna Mehndi Art!\n\n`;
  message += `I would like to enquire about your mehndi services.\n\n`;
  
  if (name) message += `*Name:* ${name.trim()}\n`;
  if (phone) message += `*Phone:* ${phone.trim()}\n`;
  if (date) message += `*Event Date:* ${date}\n`;
  if (location) message += `*Event Location:* ${location.trim()}\n`;
  if (service) message += `*Required Service:* ${service}\n`;
  if (details) message += `*Additional Requirements:* ${details.trim()}\n\n`;
  
  message += `Please share more information about your availability and booking process.\n\nThank you!`;
  
  return `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(message)}`;
};

/**
 * Quick link generator for direct design enquiry
 */
export const buildDesignEnquiryUrl = (designTitle, category) => {
  const message = `Hello Husna Mehndi Art!\n\nI saw the "${designTitle}" (${category}) in your gallery and would love to enquire about booking a similar design for my upcoming celebration.\n\nPlease let me know your availability and rates. Thank you!`;
  return `https://wa.me/${BUSINESS_CONFIG.whatsapp.rawNumber}?text=${encodeURIComponent(message)}`;
};
