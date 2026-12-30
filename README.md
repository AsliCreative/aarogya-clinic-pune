# Premium Maharashtra Clinic Website — AsliCreative

A complete, production-quality, fully responsive clinic website template for private
clinics, individual doctors, hospitals and diagnostic centres in Maharashtra, India.

Built with **HTML5 + CSS3 + Vanilla JavaScript (ES6+)** — no frameworks, no build step.
Trilingual throughout: **English (default) · मराठी (Marathi) · हिन्दी (Hindi)**.

**Live demo:** https://aarogya-clinic-demo-theta.vercel.app

All details are filled in — clinic name, address, phone/WhatsApp, doctors,
rates, bill and FAQs — so the site looks complete out of the box. These are
sample details for demonstration: replace them with the real clinic's verified
details in `CLINIC_CONFIG` (see below) before going live.

> **Important:** This is a clinic website and digital transparency solution. It is
> **NOT** a government website, legal registration portal or official government
> compliance certification. Displaying information online does not by itself
> guarantee legal compliance.

---

## Quick start

**Option 1 — just open it**
Double-click `index.html`. Everything — icons and fonts included — works fully
offline; there are no external requests at all.

**Option 2 — local server (recommended for testing)**

```bash
cd clinic-website
python3 -m http.server 8000
# open http://localhost:8000
```

## Project structure

```
clinic-website/
├── index.html          Semantic page structure + SEO + MedicalClinic JSON-LD
├── styles.css          Design system, responsive layout, print styles
├── script.js           ★ CLINIC_CONFIG (edit here) + translations + app logic
├── assets/
│   ├── logo.svg
│   ├── favicon.svg
│   ├── hero-clinic.webp
│   ├── doctor-1.webp
│   ├── doctor-2.webp
│   ├── clinic-interior.webp
│   ├── gallery-reception.webp
│   ├── gallery-consultation.webp
│   ├── gallery-care.webp
│   └── fonts/          Self-hosted Inter + Noto Sans Devanagari (woff2)
└── README.md
```

---

## Customising for a real clinic (step by step)

**Edit ONE place only:** the `CLINIC_CONFIG` object at the top of `script.js`.
Every name, price, doctor, timing and link on the page is rendered from it —
nothing is hardcoded in the HTML.

### 1. Clinic identity & contact

```js
clinicName: "Your Clinic Name",
tagline: "Quality Healthcare, With Transparency.",
logo: "assets/logo.svg",                 // replace the file or point to your logo
specialty: "General & Internal Medicine",
city: "Baner, Pune, Maharashtra",
address: "Shop 4, MG Road, Pune 411001",  // real address
phone: "+919876543210",                  // dialable, for tel: links
phoneDisplay: "+91 98765 43210",         // as shown to patients
whatsapp: "919876543210",                // country code + number, digits only
email: "care@yourclinic.in",
mapUrl: "https://maps.app.goo.gl/…",     // Google Maps share/directions link
openingHours: "Mon–Sat, 10 AM – 2 PM & 5 PM – 9 PM",
weeklyClosingDay: "Sunday",
defaultLanguage: "en",                   // "en" | "mr" | "hi"
lastRateUpdate: "15 December 2026",
```

### 2. Doctors

Add/remove objects in `doctors: []`. Use **verified** details only — never invent
qualifications, experience or registration numbers.

```js
{
  name: "Dr. Full Name",
  photo: "assets/doctor-1.webp",
  photoAlt: "Portrait of Dr. Full Name",
  title: { mr: "…", hi: "…", en: "Consultant Physician" },
  qualifications: "MBBS, MD (Internal Medicine)",
  specialization: { mr: "…", hi: "…", en: "Internal Medicine" },
  experience: { mr: "…", hi: "…", en: "12 years of experience" },
  council: "Maharashtra Medical Council",
  registrationNo: "MMC-2011/08472",      // verified registration number
  availability: { mr: "…", hi: "…", en: "Mon–Sat, 10 AM–2 PM & 5–9 PM" }
}
```

### 3. Services & rates (single source of truth for prices)

- Edit prices in `rates: []` — the rate card, service cards and itemised bill all
  update automatically. Prices are identical in all three languages; only labels
  translate.
- `services: []` cards link to a rate via `rateId`, so a price lives in one place.
- List **only services the clinic actually offers**.
- Update `lastRateUpdate` whenever rates change.

### 4. Appointment form

- `timeSlots: []` — selectable preferred times.
- `appointmentTypes: []` — trilingual appointment categories.
- On submit, the form validates inputs and opens WhatsApp
  (`https://wa.me/<whatsapp>`) with a prefilled enquiry. The appointment is
  confirmed only when the clinic replies — this is stated on the form.
- No medical history is collected and nothing is stored in the browser
  (only the chosen language is remembered for the session).

### 5. Social links

```js
socialLinks: { instagram: "https://instagram.com/yourclinic", facebook: "" }
```
Empty values are hidden automatically.

### 6. SEO before going live

In `index.html`, update: `<title>`, meta description, the canonical URL,
Open Graph tags, and the `MedicalClinic` JSON-LD block (name, phone, address,
hours) to match the clinic's real domain and details.

### 7. Photos

Replace the WebP files in `assets/` (keep the same filenames, or update paths in
`CLINIC_CONFIG` / `index.html`). Recommended sizes: hero 1400×933, doctors
800×1000 (portrait), interior/gallery 1000–1200px wide, WebP quality ~80.

---

## Features included

- Sticky responsive header, mobile hamburger menu, language switcher (English default | मराठी | हिन्दी), mobile-fitted layout with no horizontal overflow
- Premium hero with trust strip (no invented awards/testimonials)
- About + facilities + photo gallery
- Doctor profile cards rendered from config
- Services grid linked to rate-card prices; "View Details" highlights the rate row
- **Multilingual rate card** with its own language tabs, category groups,
  last-updated date and Print/Download (print CSS shows only the rate card)
- Itemised bill (₹500 + ₹800 + ₹300 = ₹1,600) with Print Bill
- Transparent-pricing cards and 11 Patient Rights cards (trilingual) with
  patient-information modal
- WhatsApp appointment enquiry with validation (required fields, Indian mobile
  pattern, date not in the past), privacy notice, no sensitive data collected
- Floating WhatsApp button with tooltip, back-to-top, FAQ accordion
- Contact section with Google Maps directions link
- Privacy / Terms / Appointment / Patient Information modals, filled with the
  clinic's details (review and customise for the real clinic)
- AsliCreative promotional card immediately before the footer + footer credit
- Accessibility: semantic HTML, aria labels, focus states, keyboard navigation,
  `prefers-reduced-motion` support, skip link
- SEO: title/meta/canonical/Open Graph/favicon/`MedicalClinic` JSON-LD
- Inline Lucide SVG icons (works offline), lazy-loaded WebP images

## Sample details — replace before going live

The shipped content is **filled sample data for demonstration**: "Aarogya
Clinic, Baner, Pune", doctors "Dr. Ananya Sharma" and "Dr. Rohit Patil" with
sample registration numbers, sample rates (₹500 / ₹300 / ₹1,000 etc.), a sample
bill and the sample number +91 98220 45678. Nothing on the page is left blank,
but **all** of it must be replaced with the real clinic's verified details in
`CLINIC_CONFIG` (and the SEO/JSON-LD block in `index.html`) before any
real-world use.

## Deployment

This is a static site — deploy the `clinic-website` folder as-is to any static
host: **Cloudflare Pages**, Netlify, Vercel, GitHub Pages, or classic web
hosting. No build command, no environment variables, no API keys. Serve over
HTTPS and point the clinic's domain at the host.

## Credits

- Website designed & developed by [AsliCreative](https://aslicreative.in) —
  the promotional card and footer credit are part of the template; please keep
  them in place.
- Icons: [Lucide](https://lucide.dev) (ISC licence), inlined as SVG.
- Photography: [Unsplash](https://unsplash.com) (converted to WebP).
- Fonts: Inter + Noto Sans Devanagari, self-hosted variable woff2 in `assets/fonts/`.
