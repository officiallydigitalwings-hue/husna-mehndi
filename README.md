# Husna Mehndi Art — Premium Website

An elegant, artistic, culturally inspired, and fully responsive website crafted for **Husna Mehndi Art**. Built with React.js, Tailwind CSS, GSAP, and Lenis for a luxurious, editorial bridal aesthetic.

---

## 🌟 Key Features

1. **Four Comprehensive Pages**:
   - **Home**: Full-screen atmospheric hero, brand narrative, bespoke services grid, artistic macro highlights, portfolio preview, genuine craftsmanship strengths, booking CTA, and rich footer.
   - **About Us**: Artist introduction, personal journey, 4 pillars of artistry (Patience & Precision, 100% Organic Purity, Cultural Reverence, Personal Storytelling), 4-stage application process, and specialties.
   - **Galleries**: Interactive category filtering (*All Designs, Bridal Mehndi, Arabic Mehndi, Traditional Mehndi, Engagement, Other Designs*), responsive masonry/editorial grid, and interactive **Lightbox** with next/previous image navigation, keyboard support (Esc, Arrow keys), and direct WhatsApp enquiry per design.
   - **Contact Us**: Verified business studio details, operating hours, FAQs accordion, and an interactive **WhatsApp Enquiry Form** with live message preview and direct redirection.

2. **Pure WhatsApp Enquiry System (Zero Backend Required)**:
   - No database, no server, and no third-party email APIs needed.
   - Form validates client inputs (Full Name, Phone Number, Event Date, Location, Required Service, Additional Requirements).
   - Dynamically formats an elegant message with headings and line breaks and redirects to `https://wa.me/91XXXXXXXXXX?text=...`.
   - Persistent **Floating WhatsApp Button** with gentle pulse indicator on all pages.

3. **Curated Visual Identity**:
   - **Color Palette**:
     - Deep Mehndi Green: `#263D2C`
     - Dark Forest Green: `#18291F`
     - Warm Ivory: `#FAF6EE`
     - Cream: `#F1E8D9`
     - Muted Gold: `#B69A65`
     - Soft Beige: `#E8DCCB`
     - Dark Text: `#292821`
   - **Typography**: Cormorant Garamond & Playfair Display for editorial serif headings; Plus Jakarta Sans for clean, legible body text.
   - **Authentic Motifs**: Restrained SVG Indian crests, floral vine dividers, and delicate corner flourishes without cartoonish illustrations.

4. **Animations & Smooth Scrolling**:
   - **Lenis**: Smooth inertia scrolling synchronized with GSAP ScrollTrigger.
   - Respects `prefers-reduced-motion` for accessibility.

---

## 📁 Project Structure

```text
src/
├── assets/                  # Static assets
├── components/
│   ├── common/              # Navbar, Footer, PageHero, SectionHeading, FloatingWhatsApp, Motifs
│   ├── gallery/             # GalleryCard, Lightbox modal
│   └── contact/             # EnquiryForm with WhatsApp formatting and validation
├── config/
│   └── business.js          # Central configuration (WhatsApp number, phone, email, location)
├── data/
│   ├── gallery.js           # Central image portfolio list & categories
│   └── services.js          # Mehndi offerings list and details
├── hooks/                   # Custom React hooks
├── pages/
│   ├── Home.jsx             # Homepage
│   ├── AboutUs.jsx          # About Us page
│   ├── Galleries.jsx        # Galleries page
│   └── ContactUs.jsx        # Contact page & FAQs
├── App.jsx                  # Router & layout provider
├── index.css                # Tailwind CSS v4 configuration & theme tokens
└── main.jsx                 # Application entry point
```

---

## ⚙️ How to Configure Owner Information

All business details are centralized in one single file: [`src/config/business.js`](file:///c:/Users/Dell/Downloads/Husna%20Mehndi/src/config/business.js).

To update the owner's WhatsApp number:
```javascript
export const BUSINESS_CONFIG = {
  whatsapp: {
    rawNumber: "917304307064", // Set your 10-digit number with country code (e.g. 917304307064)
    displayNumber: "+91 73043 07064",
  },
  contact: {
    phone: "+91 73043 07064",
    email: "enquiries@husnamehndiart.com",
    location: "Mumbai, Maharashtra, India",
    serviceArea: "Available for Destination Weddings across India & Worldwide",
    workingHours: "Monday – Sunday: 9:00 AM – 8:00 PM (By Appointment)",
  },
  // ...
};
```

---

## 🖼️ How to Add or Edit Gallery Images

To add or update photos, edit [`src/data/gallery.js`](file:///c:/Users/Dell/Downloads/Husna%20Mehndi/src/data/gallery.js):
```javascript
{
  id: 13,
  title: "Your Design Name",
  category: "Bridal Mehndi", // Bridal Mehndi, Arabic Mehndi, Traditional Mehndi, Engagement, Other Designs
  caption: "Detailed description of the motifs and pattern.",
  alt: "Descriptive alt text for SEO",
  image: "https://your-image-url-or-local-path.jpg",
  aspect: "tall", // "tall" | "square" | "wide"
  featured: true, // true to preview on homepage
}
```

---

## 🚀 Running the Project Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Create optimized production build
npm run build

# Preview production build
npm run preview
```
