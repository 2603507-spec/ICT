/**
 * Mock content layer.
 * Every value below is placeholder/sample data for a frontend concept.
 * Swap these exports for API/database calls later — the shapes stay the same.
 */

export interface Business {
  name: string;
  tagline: string;
  industry: string;
  addressLines: string[];
  addressFull: string;
  phone: string;
  phoneHref: string;
  email: string;
  hours: { day: string; time: string }[];
  directionsUrl: string;
  mapEmbedUrl: string;
  geo: { lat: number; lng: number };
  isSampleData: true;
}

export const business: Business = {
  name: "Ocean View Dental",
  tagline: "Calm, modern dentistry on the seafront",
  industry: "Dental practice",
  addressLines: ["128 Harbour Parade, Suite 200", "Brighton BN1 2AA"],
  addressFull: "128 Harbour Parade, Suite 200, Brighton BN1 2AA",
  phone: "(555) 014-2280",
  phoneHref: "tel:+15550142280",
  email: "hello@oceanviewdental.example",
  hours: [
    { day: "Monday – Thursday", time: "8:00 – 18:00" },
    { day: "Friday", time: "8:00 – 16:00" },
    { day: "Saturday", time: "9:00 – 14:00" },
    { day: "Sunday", time: "Closed" },
  ],
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=128+Harbour+Parade+Brighton",
  mapEmbedUrl: "https://www.google.com/maps?q=Brighton+seafront&output=embed",
  geo: { lat: 50.8225, lng: -0.1372 },
  isSampleData: true,
};

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "18", label: "Years caring for local families" },
  { value: "12k+", label: "Treatments completed" },
  { value: "4.9", label: "Average patient rating" },
  { value: "24h", label: "Emergency call-back promise" },
];

export const trustBadges: string[] = [
  "GDC registered clinicians",
  "Same-week emergency slots",
  "0% interest payment plans",
  "Fully digital, low-radiation imaging",
];

export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string;
  benefits: string[];
  image: "hygiene" | "aligners" | "implants" | "whitening" | "emergency" | "children";
  priceFrom: string;
}

export const services: Service[] = [
  {
    slug: "hygiene-and-checkups",
    title: "Hygiene & Check-ups",
    summary: "Gentle preventive care that keeps problems small and costs low.",
    description:
      "A thorough examination, digital imaging and airflow polish with a hygienist who explains everything before it happens.",
    benefits: ["45-minute unhurried appointment", "Digital scans, no messy putty", "Written care plan you keep"],
    image: "hygiene",
    priceFrom: "£69",
  },
  {
    slug: "clear-aligners",
    title: "Clear Aligners",
    summary: "Straighter teeth without metal, on a plan built around your calendar.",
    description:
      "We scan, simulate and show you the final result before you commit. Most cases finish in six to nine months.",
    benefits: ["See your result before you start", "Removable for meetings and meals", "Monthly plans from £89"],
    image: "aligners",
    priceFrom: "£1,890",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    summary: "A permanent replacement that looks and chews like a natural tooth.",
    description:
      "Guided, computer-planned placement by our implant lead, with sedation available and a ten-year written warranty.",
    benefits: ["Guided surgery for precise fit", "Sedation options available", "10-year written warranty"],
    image: "implants",
    priceFrom: "£2,450",
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    summary: "Clinically supervised whitening with custom-moulded trays.",
    description:
      "Enamel-safe gel, shade-matched to your face rather than a chart, with a top-up kit included for the year ahead.",
    benefits: ["Custom trays, even results", "Sensitivity-managed protocol", "Top-up kit included"],
    image: "whitening",
    priceFrom: "£320",
  },
  {
    slug: "emergency-dentistry",
    title: "Emergency Dentistry",
    summary: "Pain today, seen today — we hold slots back every morning.",
    description:
      "Call before 10am and we will do everything we can to see you the same day, including out-of-hours triage advice.",
    benefits: ["Daily reserved emergency slots", "Clear price before treatment", "Out-of-hours triage line"],
    image: "emergency",
    priceFrom: "£95",
  },
  {
    slug: "childrens-dentistry",
    title: "Children's Dentistry",
    summary: "First visits that feel like a tour, not a treatment.",
    description:
      "Show-tell-do appointments, fluoride varnish and fissure sealants in a room designed to keep nerves low.",
    benefits: ["Free first visit under 6", "Show-tell-do approach", "Evening family appointments"],
    image: "children",
    priceFrom: "Free",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  { step: "01", title: "Book in 60 seconds", description: "Pick a date and time online or call the practice directly." },
  { step: "02", title: "Digital assessment", description: "Scans, photos and a full oral health review — no guesswork." },
  { step: "03", title: "Plan and price", description: "Options ranked by cost and longevity, in writing, before you decide." },
  { step: "04", title: "Treatment and aftercare", description: "Comfort-first appointments with follow-up checks included." },
];

export interface Reason {
  title: string;
  description: string;
}

export const reasons: Reason[] = [
  { title: "Prices agreed up front", description: "Every plan is written down and signed off before a single instrument comes out." },
  { title: "Anxiety handled properly", description: "Longer appointments, sedation options and clinicians trained in nervous-patient care." },
  { title: "One team, start to finish", description: "The clinician who plans your treatment is the one who carries it out." },
  { title: "Technology that shortens visits", description: "Intra-oral scanning and same-day crowns cut most cases to a single appointment." },
];

export interface Testimonial {
  id: string;
  initials: string;
  displayName: string;
  treatment: string;
  rating: number;
  quote: string;
  isPlaceholder: true;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    initials: "SP",
    displayName: "Sample Patient A",
    treatment: "Clear aligners",
    rating: 5,
    quote:
      "Placeholder review copy: the simulation made the decision easy, and the check-ins were quick and friendly throughout.",
    isPlaceholder: true,
  },
  {
    id: "t2",
    initials: "SP",
    displayName: "Sample Patient B",
    treatment: "Emergency appointment",
    rating: 5,
    quote: "Placeholder review copy: rang at 8am in pain and was in the chair before lunch. The price was agreed first.",
    isPlaceholder: true,
  },
  {
    id: "t3",
    initials: "SP",
    displayName: "Sample Patient C",
    treatment: "Hygiene plan",
    rating: 5,
    quote: "Placeholder review copy: the hygienist explained every step, which made an anxious appointment feel routine.",
    isPlaceholder: true,
  },
  {
    id: "t4",
    initials: "SP",
    displayName: "Sample Patient D",
    treatment: "Dental implant",
    rating: 5,
    quote: "Placeholder review copy: two visits, no surprises, and the replacement tooth matches the ones either side.",
    isPlaceholder: true,
  },
  {
    id: "t5",
    initials: "SP",
    displayName: "Sample Patient E",
    treatment: "Children's check-up",
    rating: 5,
    quote: "Placeholder review copy: my daughter got a tour of the room first and asked when we were coming back.",
    isPlaceholder: true,
  },
  {
    id: "t6",
    initials: "SP",
    displayName: "Sample Patient F",
    treatment: "Whitening",
    rating: 4,
    quote: "Placeholder review copy: results were natural rather than glaring, which is exactly what I asked for.",
    isPlaceholder: true,
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export const team: TeamMember[] = [
  { name: "Dr. A. Whitfield", role: "Principal Dentist", bio: "Sample profile: 18 years in restorative and cosmetic dentistry, leads the implant programme." },
  { name: "Dr. M. Osei", role: "Cosmetic & Aligner Lead", bio: "Sample profile: focuses on digital smile design and short-course orthodontics." },
  { name: "L. Barrett", role: "Lead Hygienist", bio: "Sample profile: preventive care specialist with an interest in gum health for over-50s." },
  { name: "J. Kowalski", role: "Practice Manager", bio: "Sample profile: handles plans, payment options and the emergency triage line." },
];

export const values: Reason[] = [
  { title: "Honesty first", description: "If a tooth needs watching rather than treating, we say so." },
  { title: "Comfort as standard", description: "Appointment lengths are set by the patient, not by a rota." },
  { title: "Prevention over repair", description: "Our success measure is fewer fillings per patient, year on year." },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  { question: "Are you accepting new patients?", answer: "Yes. New patient examinations are usually available within a week, and emergency slots are held back each morning." },
  { question: "How much does a first appointment cost?", answer: "A new patient examination with digital imaging starts at £69. Any further treatment is quoted in writing before it begins." },
  { question: "Do you offer payment plans?", answer: "Interest-free plans are available over 6 or 12 months on treatments above £500, subject to a simple affordability check." },
  { question: "I am nervous about dental treatment. What can you do?", answer: "Tell us when you book. We schedule longer appointments, talk through each step first and offer sedation for longer procedures." },
  { question: "Can I park nearby?", answer: "There is metered seafront parking directly outside and a multi-storey car park two minutes' walk away." },
  { question: "What happens in a dental emergency?", answer: "Call the practice before 10am for a same-day assessment. Out of hours, the triage line gives advice until the next working morning." },
];

export interface GalleryItem {
  id: string;
  caption: string;
  category: "Practice" | "Treatment" | "Team";
  image: "hero" | "reception" | "hygiene" | "aligners" | "implants" | "team";
}

export const gallery: GalleryItem[] = [
  { id: "g1", caption: "Seafront treatment room", category: "Practice", image: "hero" },
  { id: "g2", caption: "Reception and waiting lounge", category: "Practice", image: "reception" },
  { id: "g3", caption: "Hygiene appointment in progress", category: "Treatment", image: "hygiene" },
  { id: "g4", caption: "Custom clear aligner tray", category: "Treatment", image: "aligners" },
  { id: "g5", caption: "Guided implant planning", category: "Treatment", image: "implants" },
  { id: "g6", caption: "The clinical team", category: "Team", image: "team" },
];

export const appointmentTimes: string[] = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

export interface AppointmentRequest {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  service?: string;
  message?: string;
}