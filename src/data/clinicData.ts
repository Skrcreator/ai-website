export interface ServiceItem {
  id: string;
  name: string;
  category: 'Skin Care' | 'Hair & Scalp' | 'Laser Treatments' | 'Acne & Scars' | 'Anti-Aging' | 'Pediatric & Clinical';
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  conditionsTreated: string[];
  durationMinutes: number;
  priceEstimate: string;
  isPopular?: boolean;
  iconName: string;
}

export interface GoogleReview {
  id: string;
  patientName: string;
  rating: number;
  relativeTime: string;
  comment: string;
  treatmentReceived: string;
  verifiedOnGoogle: boolean;
  patientAvatarUrl?: string;
  doctorReply?: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: string;
  description: string;
  treatmentDuration: string;
  sessionsCount: number;
  patientAgeGroup: string;
  satisfactionScore: number;
  resultSummary: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Appointments & Fees' | 'Treatments' | 'Location & Parking' | 'General';
}

export interface OperatingHours {
  dayRange: string;
  timing: string;
  isClosed?: boolean;
}

export interface ClinicData {
  clinicName: string;
  clinicTagline: string;
  doctorName: string;
  degrees: string;
  designation: string;
  experienceYears: number;
  aiimsAlumni: boolean;
  medicalRegistrationNo: string;
  doctorPhotoUrl: string;
  clinicPhotoUrl: string;
  
  // Google Maps Metrics
  googleRating: number;
  totalReviews: number;
  googleMapsPlaceId: string;
  googleMapsEmbedUrl: string;
  googleMapsListingUrl: string;
  
  // Contact & Location
  contactNumber: string;
  alternateNumber: string;
  whatsappNumber: string; // Plain digits with country code, e.g., '919876543210'
  clinicEmail: string;
  clinicAddress: string;
  locality: string;
  city: string;
  pinCode: string;
  landmark: string;
  nearestMetro: string;
  parkingAvailable: boolean;
  wheelchairAccessible: boolean;

  // Consultation Details
  consultationFee: string;
  followUpPolicy: string;
  operatingHours: OperatingHours[];
  
  // Highlights & Stats
  patientsTreatedCount: string;
  laserTreatmentsCount: string;
  satisfactionRate: string;
  
  // Clinical Specializations & Arrays
  awardsAndMemberships: string[];
  servicesList: ServiceItem[];
  reviewsData: GoogleReview[];
  beforeAfterCases: BeforeAfterCase[];
  faqs: FAQItem[];
}

export const initialClinicData: ClinicData = {
  clinicName: "AuraSkin Dermatology & Laser Center",
  clinicTagline: "Delhi NCR's Trusted Center for Advanced Skin, Hair & Aesthetic Care",
  doctorName: "Dr. Radhika Sen",
  degrees: "MBBS, MD (Dermatology, Venereology & Leprosy - AIIMS New Delhi)",
  designation: "Senior Consultant Dermatologist & Hair Transplant Specialist",
  experienceYears: 15,
  aiimsAlumni: true,
  medicalRegistrationNo: "DMC/R/14298",
  doctorPhotoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800",
  clinicPhotoUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200",
  
  // Google Maps Metrics
  googleRating: 4.9,
  totalReviews: 1420,
  googleMapsPlaceId: "ChIJN1t_tDeuEmsRUsoyG83frY4",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.0218765421!2d77.2345123!3d28.5521456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3d21b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sGreater%20Kailash%201%2C%20New%20Delhi%2C%20Delhi%20110048!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  googleMapsListingUrl: "https://maps.google.com/?q=AuraSkin+Dermatology+Greater+Kailash+1+Delhi",

  // Contact Info
  contactNumber: "+91 88746 71730",
  alternateNumber: "+91 88746 71730",
  whatsappNumber: "918874671730",
  clinicEmail: "appointments@auraskinclinic.in",
  
  // Address & Metro
  clinicAddress: "C-45, Main Market Road, Greater Kailash Part 1 (GK-1)",
  locality: "Greater Kailash Part 1",
  city: "New Delhi, Delhi NCR",
  pinCode: "110048",
  landmark: "Opposite Starbucks & M-Block Market Entry Gate 2",
  nearestMetro: "Greater Kailash Metro Station (Magenta Line) - 300 meters (4 min walk)",
  parkingAvailable: true,
  wheelchairAccessible: true,

  // Fees & Timings
  consultationFee: "₹800 (First Consultation) | ₹500 (Follow-up within 15 Days)",
  followUpPolicy: "1 Complimentary Follow-up Review within 14 Days",
  operatingHours: [
    { dayRange: "Monday - Saturday", timing: "10:00 AM - 01:30 PM & 04:30 PM - 08:00 PM" },
    { dayRange: "Sunday", timing: "11:00 AM - 02:00 PM (Prior Appointment Only)" }
  ],

  // Highlights
  patientsTreatedCount: "25,000+",
  laserTreatmentsCount: "8,500+",
  satisfactionRate: "99.2%",

  // Certifications
  awardsAndMemberships: [
    "Life Member - Indian Association of Dermatologists, Venereologists and Leprologists (IADV)",
    "International Fellow - American Academy of Dermatology (AAD)",
    "Former Senior Resident - All India Institute of Medical Sciences (AIIMS, New Delhi)",
    "Awarded 'Best Aesthetic Dermatologist Delhi NCR' - Healthcare Excellence Awards 2024",
    "Certified Specialist in US-FDA Approved Laser Technologies & PRP Therapy"
  ],

  // Services
  servicesList: [
    {
      id: "srv-acne-scars",
      name: "Acne & Acne Scar Revision",
      category: "Acne & Scars",
      shortDesc: "Comprehensive clinical acne treatment combined with Fractional CO2 Laser & Subcision for deep scar leveling.",
      fullDesc: "Target active inflammatory acne and stubborn ice-pick, boxcar, and rolling scars using US-FDA approved laser skin resurfacing, TCA cross chemical peels, and microneedling.",
      benefits: ["Reduces active breakouts by up to 85%", "Smoothes uneven skin texture", "Minimizes enlarged pores", "Prevents long-term post-acne hyperpigmentation"],
      conditionsTreated: ["Cystic Acne", "Ice-pick Scars", "Boxcar Scars", "Post-Inflammatory Hyperpigmentation (PIH)"],
      durationMinutes: 45,
      priceEstimate: "Starts at ₹2,500 / Session",
      isPopular: true,
      iconName: "Sparkles"
    },
    {
      id: "srv-hair-prp",
      name: "PRP & GFC Hair Growth Therapy",
      category: "Hair & Scalp",
      shortDesc: "Autologous Growth Factor Concentrate (GFC) & Platelet-Rich Plasma to reverse hair thinning and stimulate follicles.",
      fullDesc: "Advanced non-surgical hair restoration using concentrated growth factors extracted from your own blood to strengthen hair roots, stop hair fall, and densify thinning scalp areas.",
      benefits: ["Reduces hair shedding within 3 sessions", "Increases hair strand thickness", "100% Natural with zero downtime", "Stimulates dormant follicles"],
      conditionsTreated: ["Androgenetic Alopecia (Male/Female Pattern)", "Telogen Effluvium", "Scalp Thinning", "Post-COVID Hair Loss"],
      durationMinutes: 60,
      priceEstimate: "Starts at ₹3,800 / Session",
      isPopular: true,
      iconName: "Zap"
    },
    {
      id: "srv-laser-hair",
      name: "Triple-Wavelength Diode Laser Hair Removal",
      category: "Laser Treatments",
      shortDesc: "Painless US-FDA approved Alma Soprano Titanium Diode Laser suitable for Indian skin tones (Fitzpatrick IV-VI).",
      fullDesc: "Advanced motion laser cooling technology that destroys hair follicles safely without burning or spotty dark marks. Permanent hair reduction for face, underarms, arms, legs, and full body.",
      benefits: ["Up to 90-95% permanent hair reduction", "In-built ICE cooling mechanism for virtually painless treatment", "Safe for dark Indian skin tones", "Prevents painful ingrown hairs"],
      conditionsTreated: ["Hirsutism / Facial Hair", "PCOS Hair Growth", "Ingrown Hair", "Unwanted Body Hair"],
      durationMinutes: 30,
      priceEstimate: "Starts at ₹1,800 / Session",
      isPopular: true,
      iconName: "Sun"
    },
    {
      id: "srv-pigmentation",
      name: "Melasma & Pigmentation Q-Switched Laser",
      category: "Skin Care",
      shortDesc: "Advanced Q-Switched Nd:YAG Laser & Glutathione Peels for stubborn melasma, dark spots, and tan removal.",
      fullDesc: "Deep dermal pigmentation targeting that breaks down excess melanin clusters into micro-particles for natural body clearance. Achieves uniform tone and healthy radiance.",
      benefits: ["Fades stubborn melasma patches", "Removes sun damage & stubborn tan", "Evens out hyperpigmented neck/underarms", "Non-invasive with zero recovery period"],
      conditionsTreated: ["Melasma", "Freckles & Sun Spots", "Tanning & Uneven Skin Tone", "Macular Amyloidosis"],
      durationMinutes: 40,
      priceEstimate: "Starts at ₹2,800 / Session",
      isPopular: false,
      iconName: "ShieldCheck"
    },
    {
      id: "srv-botox-fillers",
      name: "Anti-Aging, Botox & Dermal Fillers",
      category: "Anti-Aging",
      shortDesc: "US-FDA approved Botox® & Juvederm® fillers for natural wrinkle reduction, jawline contouring & lip augmentation.",
      fullDesc: "Expert anti-aging facial rejuvenation administered by Dr. Radhika Sen. Softens forehead lines, crow's feet, laugh lines, restores lost mid-face volume, and defines structural features.",
      benefits: ["Natural, subtle results without frozen expressions", "Immediate volume restoration with HA fillers", "Long-lasting effect (6 to 18 months)", "Quick 30-minute procedure"],
      conditionsTreated: ["Forehead Wrinkles", "Crow's Feet", "Deep Smile Lines (Nasolabial)", "Under-eye Hollows"],
      durationMinutes: 45,
      priceEstimate: "Consultation Required",
      isPopular: false,
      iconName: "Activity"
    },
    {
      id: "srv-hydra-facial",
      name: "Medical HydraFacial & Medi-Peels",
      category: "Skin Care",
      shortDesc: "6-in-1 Clinical HydraFacial with vortex extraction, hyaluronic infusion, and custom medical glowing peels.",
      fullDesc: "Instant deep cleansing, blackhead extraction, dead skin exfoliation, and hydration boost ideal before weddings, special occasions, or regular skin maintenance.",
      benefits: ["Instant bridal glow & skin clarity", "Deep pore extraction without bruising", "Intense hyaluronic hydration boost", "Zero redness or recovery downtime"],
      conditionsTreated: ["Dull & Dehydrated Skin", "Blackheads & Whiteheads", "Oily Congested Pores", "Pre-wedding Skin Prep"],
      durationMinutes: 60,
      priceEstimate: "Starts at ₹3,200 / Session",
      isPopular: true,
      iconName: "Heart"
    },
    {
      id: "srv-eczema-psoriasis",
      name: "Clinical Skin Diseases (Eczema, Psoriasis & Fungal)",
      category: "Pediatric & Clinical",
      shortDesc: "Evidence-based medical dermatology for chronic allergies, severe itching, skin infections, and nail disorders.",
      fullDesc: "Comprehensive diagnosis and treatment for acute and chronic dermatological conditions using allergy testing, targeted topical therapy, biologics, and systemic medications.",
      benefits: ["Rapid itch relief & inflammation control", "Customized long-term management plans", "Safe pediatric dermatology care", "Accurate fungal/allergy diagnostics"],
      conditionsTreated: ["Atopic Eczema", "Psoriasis Vulgaris", "Recurrent Fungal Infections (Ringworm)", "Urticaria / Skin Allergies"],
      durationMinutes: 30,
      priceEstimate: "₹800 Consultation Fee",
      isPopular: false,
      iconName: "Shield"
    }
  ],

  // Google Reviews (Simulated high-trust Delhi NCR Google Maps reviews)
  reviewsData: [
    {
      id: "rev-1",
      patientName: "Priya Malhotra",
      rating: 5,
      relativeTime: "1 week ago",
      comment: "I suffered from severe adult acne and deep scars for over 3 years. Dr. Radhika at AuraSkin took time to explain the root cause and put me on a 3-month customized protocol of medical peels and laser. My skin has never looked this clear and confident! Absolutely the best dermatologist in Greater Kailash.",
      treatmentReceived: "Acne & Scar Laser Protocol",
      verifiedOnGoogle: true,
      patientAvatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      doctorReply: "Thank you Priya for your trust and patience during the treatment! Consistency with skincare is key, and I am delighted to see your radiant results."
    },
    {
      id: "rev-2",
      patientName: "Rohan Kapoor",
      rating: 5,
      relativeTime: "2 weeks ago",
      comment: "Visited for hair thinning issues after noticing scalp visibility. Started GFC therapy under Dr. Radhika's guidance. After 4 sessions, the hair loss completely stopped and I can see visible baby hair growth around my hairline! Staff is super polite and clinic is extremely clean.",
      treatmentReceived: "GFC Hair Growth Therapy",
      verifiedOnGoogle: true,
      patientAvatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
      doctorReply: "Thanks Rohan! GFC works wonders when started at the right stage of hair loss. Keep up with your prescribed maintenance serum."
    },
    {
      id: "rev-3",
      patientName: "Dr. Ananya Varma",
      rating: 5,
      relativeTime: "1 month ago",
      comment: "Being a medical professional myself, I am very picky about clinical ethics. Dr. Radhika Sen is an AIIMS doctor who never pushes unnecessary cosmetic packages or expensive creams. She diagnosed my stubborn melasma accurately and gave genuine advice. Highly recommended!",
      treatmentReceived: "Melasma & Pigmentation Care",
      verifiedOnGoogle: true,
      patientAvatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
      doctorReply: "Thank you Dr. Ananya! High ethical standards and patient trust are the foundational pillars of our practice at AuraSkin."
    },
    {
      id: "rev-4",
      patientName: "Vikram Sethi",
      rating: 5,
      relativeTime: "2 months ago",
      comment: "Got laser hair removal done for my beard shaping and chest. Super comfortable Alma laser machine — no pain or burning at all! Very smooth appointment process via WhatsApp.",
      treatmentReceived: "Painless Diode Laser",
      verifiedOnGoogle: true,
      patientAvatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    },
    {
      id: "rev-5",
      patientName: "Simran Kaur",
      rating: 5,
      relativeTime: "3 months ago",
      comment: "Took my 6-year-old daughter for severe eczema itching. Dr. Radhika was extremely gentle, kind, and prescribed mild medication that gave relief within 24 hours. So grateful to find such a skilled pediatric dermatologist near GK Metro station.",
      treatmentReceived: "Pediatric Eczema Care",
      verifiedOnGoogle: true,
      patientAvatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
    }
  ],

  // Before & After Case Studies
  beforeAfterCases: [
    {
      id: "case-1",
      title: "Cystic Acne & Severe Post-Acne Scarring",
      category: "Acne Scars",
      description: "26-year-old female patient presented with grade 3 inflammatory acne and deep rolling scars.",
      treatmentDuration: "12 Weeks",
      sessionsCount: 4,
      patientAgeGroup: "20s",
      satisfactionScore: 98,
      resultSummary: "85% reduction in scar depth and complete clearance of active acne lesions."
    },
    {
      id: "case-2",
      title: "Male Pattern Hair Thinning (Norwood Grade 3)",
      category: "Hair Loss",
      description: "32-year-old male software engineer with hairline recession and crown thinning.",
      treatmentDuration: "16 Weeks",
      sessionsCount: 5,
      patientAgeGroup: "30s",
      satisfactionScore: 96,
      resultSummary: "Significant increase in hair density and stabilization of hairline shedding."
    },
    {
      id: "case-3",
      title: "Stubborn Facial Melasma & Pigmentation",
      category: "Pigmentation",
      description: "41-year-old female with hormonal hyperpigmentation on cheeks and bridge of nose.",
      treatmentDuration: "8 Weeks",
      sessionsCount: 3,
      patientAgeGroup: "40s",
      satisfactionScore: 95,
      resultSummary: "75% lightening of dark patches with uniform tone restoration."
    }
  ],

  // FAQs
  faqs: [
    {
      id: "faq-1",
      question: "How do I book an appointment via WhatsApp?",
      answer: "Click any 'Book via WhatsApp' button on this page. It will automatically pre-fill your preferred service and preferred time slot. You can send the message directly to our clinic WhatsApp number (+91 88746 71730), and our front desk will instantly confirm your exact appointment slot within 10 minutes.",
      category: "Appointments & Fees"
    },
    {
      id: "faq-2",
      question: "What is the consultation fee and follow-up policy?",
      answer: "The initial consultation fee with Dr. Radhika Sen is ₹800. This includes a detailed dermoscopy examination, diagnosis, and personalized treatment plan. Follow-up visits within 14 days are charged at ₹500 (or complimentary depending on the treatment plan).",
      category: "Appointments & Fees"
    },
    {
      id: "faq-3",
      question: "Are laser treatments and hair PRP procedures safe for Indian skin tones?",
      answer: "Yes, 100%! All procedures at AuraSkin use US-FDA approved technology specifically calibrated for Indian skin phototypes (Fitzpatrick IV to VI). Treatments are administered directly by or under the strict supervision of Dr. Radhika Sen (AIIMS MD Dermatologist).",
      category: "Treatments"
    },
    {
      id: "faq-4",
      question: "Is car parking available at the clinic location in Greater Kailash 1?",
      answer: "Yes, dedicated street parking and valet parking options are available in front of M-Block Market Entry Gate 2. The clinic is also conveniently located just 300 meters from Greater Kailash Metro Station (Magenta Line).",
      category: "Location & Parking"
    },
    {
      id: "faq-5",
      question: "Which payment options are accepted at AuraSkin?",
      answer: "We accept all major payment methods including UPI (Google Pay, PhonePe, Paytm), Credit & Debit Cards, Net Banking, Cash, and No-Cost EMI options for multi-session laser or hair PRP packages.",
      category: "General"
    }
  ]
};
