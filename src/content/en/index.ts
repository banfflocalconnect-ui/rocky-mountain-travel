import type { SiteContent } from "@/content/types";

export const enContent: SiteContent = {
  locale: "en",
  brand: {
    parentBrand: "Banff Local Connect",
    travelBrand: "Rocky Mountain Travel",
    fullName: "Rocky Mountain Travel by Banff Local Connect",
    chineseTagline: "畅游落基，自在探索。",
    englishTagline: "Explore More. Experience More. Travel Better.",
    corePhilosophy: "Every journey has its own way.",
    privatePhilosophy: "Your Journey. Your Way.",
    email: "banfflocalconnect@gmail.com",
    regionBadge: "Calgary · Banff · Lake Louise · Canadian Rockies",
  },
  nav: {
    items: [
      { label: "Home", href: "/en" },
      { label: "About", href: "/en/about" },
      { label: "Services", href: "/en/services" },
      { label: "Private Travel", href: "/en/private-travel" },
      { label: "How It Works", href: "/en/how-it-works" },
      { label: "Contact", href: "/en/contact" },
    ],
    languageSwitchLabel: "中文",
    contactCta: "Inquire",
    openMenuLabel: "Open navigation menu",
    closeMenuLabel: "Close navigation menu",
  },
  footer: {
    description:
      "Rocky Mountain Travel is the travel service brand of Banff Local Connect, supporting outdoor experiences, gear rentals, travel logistics, and tailored trips across the Canadian Rockies.",
    quickLinksTitle: "Navigation",
    serviceScopeTitle: "Core Focus",
    serviceScopes: [
      "Winter skiing experiences, gear rental & Mandarin-speaking instructor coordination",
      "Summer hiking, camping & outdoor gear rental",
      "Local travel convenience assistance in Calgary, Banff & Lake Louise",
      "Private custom services for individuals, families & small groups",
    ],
    contactTitle: "Contact",
    locationLabel: "Service Area: Calgary · Banff · Lake Louise · Canadian Rockies",
    copyright: `© ${new Date().getFullYear()} Banff Local Connect · Rocky Mountain Travel`,
  },
  home: {
    metaTitle: "Rocky Mountain Travel | Banff Local Connect",
    metaDescription:
      "Explore More. Experience More. Travel Better. Winter skiing and Mandarin-speaking instructor coordination, summer hiking and camping gear rentals, local travel assistance, and private custom journeys in the Canadian Rockies.",
    eyebrow: "Rocky Mountain Travel · A Banff Local Connect Service",
    heroTitle: "Explore More. Experience More. Travel Better.",
    heroSubtitle: "畅游落基，自在探索。",
    heroDescription:
      "Rooted in Calgary, Banff, and Lake Louise, we support travelers with winter skiing and gear coordination, Mandarin-speaking instructor inquiries, summer hiking and camping rentals, practical local travel assistance, and tailored trips. Every journey has its own way.",
    primaryCta: "Explore Services",
    secondaryCta: "Send an Inquiry",
    pillarsEyebrow: "Core Services",
    pillarsTitle: "Built Around Rockies Seasons and Real Traveler Needs",
    pillarsSubtitle:
      "Rather than rigid, one-size-fits-all tours, we coordinate practical local support shaped by the season, your group, and your pace.",
    pillars: [
      {
        id: "winter",
        tag: "WINTER",
        title: "Winter Skiing & Snow Experiences",
        summary: "Navigate the Canadian Rockies ski season with practical gear and instructor coordination.",
        points: [
          "Skiing & winter outdoor experience guidance",
          "Winter gear rental coordination",
          "Mandarin-speaking ski instructor inquiry & coordination",
        ],
        href: "/en/services#winter",
        linkLabel: "Explore Winter Services",
      },
      {
        id: "summer",
        tag: "SUMMER",
        title: "Summer Hiking, Camping & Gear",
        summary: "Travel lighter while staying prepared for mountain trails and alpine campgrounds.",
        points: [
          "Hiking, camping & outdoor gear rentals",
          "Practical gear pairing for your route and season",
          "Convenient local pickup & return coordination",
        ],
        href: "/en/services#summer",
        linkLabel: "Explore Summer Services",
      },
      {
        id: "convenience",
        tag: "LOCAL SUPPORT",
        title: "Rockies Travel Convenience Assistance",
        summary: "Grounded local support spanning Calgary, Banff, Lake Louise, and surrounding mountain corridors.",
        points: [
          "Calgary, Banff & Lake Louise routing context",
          "Pre-trip packing & seasonal readiness tips",
          "Practical local coordination tailored to your itinerary",
        ],
        href: "/en/services#convenience",
        linkLabel: "See Travel Support",
      },
      {
        id: "private",
        tag: "PRIVATE TRAVEL",
        title: "Individuals, Families & Small Groups",
        summary: "Your Journey. Your Way. Plans shaped around your schedule, energy, and interests.",
        points: [
          "Independent solo traveler gear & logistics support",
          "Family-paced coordination across generations",
          "Cohesive planning for friends and small groups",
        ],
        href: "/en/private-travel",
        linkLabel: "Private Travel Philosophy",
      },
    ],
    destinationsEyebrow: "Where We Operate",
    destinationsTitle: "From the Foothills Gateway to Alpine Peaks",
    destinationsDescription:
      "Our work focuses on the primary Canadian Rockies corridor, factoring in seasonal conditions, access windows, and realistic travel times.",
    destinations: [
      {
        name: "Calgary",
        role: "Gateway & Arrival Hub",
        detail: "Arrival staging, pre-mountain supply considerations, and smooth transitions west toward the Rockies.",
        photoId: "calgary",
      },
      {
        name: "Banff",
        role: "Central Mountain Base",
        detail: "Core hub for four-season outdoor activities, gear rental coordination, and day-to-day local support.",
        photoId: "banff",
      },
      {
        name: "Lake Louise",
        role: "Alpine Ski & Trail Destination",
        detail: "Key destination for winter ski coordination and classic summer alpine hiking routes.",
        photoId: "lakeLouise",
      },
      {
        name: "Canadian Rockies",
        role: "Extended Mountain Corridor",
        detail: "Seasonal route and activity ideas adapted to weather windows and group goals.",
        photoId: "moraineLake",
      },
    ],
    privateBanner: {
      eyebrow: "Private Travel Philosophy",
      title: "Every journey has its own way.",
      quote: "Your Journey. Your Way.",
      description:
        "Some travelers want focused time on winter slopes, others prefer relaxed lakeside walks with family, and small groups often balance hiking with camp nights. We start by listening, then coordinate the right support around your trip.",
      cta: "Explore Private Travel",
    },
    processEyebrow: "How It Works",
    processTitle: "A Clear Four-Step Coordination Process",
    processSteps: [
      {
        step: "01",
        title: "Share Your Plans",
        detail: "Send your travel window, group profile, and service interests via our inquiry form.",
      },
      {
        step: "02",
        title: "Clarify & Assess",
        detail: "We follow up directly to align on seasonal conditions, feasibility, and expectations.",
      },
      {
        step: "03",
        title: "Coordinate Details",
        detail: "Once agreed, we arrange gear rentals, instructor inquiries, or local convenience support.",
      },
      {
        step: "04",
        title: "Travel With Confidence",
        detail: "Arrive prepared and enjoy the Canadian Rockies at your own pace.",
      },
    ],
    processCta: "View Full Process",
    finalCta: {
      title: "Ready to Start Planning Your Rockies Trip?",
      description:
        "Whether your dates are locked in or still flexible, reach out to banfflocalconnect@gmail.com or use our structured inquiry form.",
      button: "Contact Us",
    },
  },
  about: {
    metaTitle: "About | Rocky Mountain Travel by Banff Local Connect",
    metaDescription:
      "Learn about parent brand Banff Local Connect and its travel service brand Rocky Mountain Travel, serving Calgary, Banff, and Lake Louise.",
    eyebrow: "About Us",
    title: "Local Rockies Perspective, Built for Thoughtful Exploration.",
    lead: "Rocky Mountain Travel operates under Banff Local Connect to bridge local mountain know-how with practical, human-centered travel coordination.",
    architectureTitle: "Brand Architecture",
    architectureCards: [
      {
        badge: "Parent Brand",
        title: "Banff Local Connect",
        subtitle: "Local Connection & Practical Mountain Support Platform",
        description:
          "Banff Local Connect brings together local knowledge, outdoor gear access, and practical support networks across the Banff and Canadian Rockies region.",
      },
      {
        badge: "Travel Service Brand",
        title: "Rocky Mountain Travel",
        subtitle: "Dedicated Outdoor & Custom Travel Services",
        description:
          "Rocky Mountain Travel focuses on winter skiing coordination, summer hiking and camping rentals, travel convenience assistance, and private custom journeys.",
      },
    ],
    philosophyTitle: "Our Core Philosophy",
    philosophyQuote: "Every journey has its own way. · Your Journey. Your Way.",
    philosophyParagraphs: [
      "The Canadian Rockies transform dramatically from winter powder days to summer alpine lakes and forest trails. Travelers arrive with different backgrounds, comfort levels, and expectations.",
      "Instead of forcing every guest into a rigid package, we focus on clear pre-trip communication, honest expectations around weather and seasonal availability, and practical coordination that fits how you actually want to travel.",
    ],
    principlesTitle: "How We Work",
    principles: [
      {
        title: "Honest & Transparent",
        description:
          "We only confirm what is genuinely feasible for your dates—no fabricated pricing, fake reviews, or overstated credentials.",
      },
      {
        title: "Traveler-Paced",
        description:
          "Whether traveling solo, with family, or in a small group, arrangements respect your energy, safety, and priorities.",
      },
      {
        title: "Locally Grounded",
        description:
          "Focused on practical execution across Calgary, Banff, Lake Louise, and the Canadian Rockies corridor.",
      },
    ],
    ctaTitle: "Want to Discuss How We Can Support Your Trip?",
    ctaDescription: "Share your rough timeline and interests, and we will reply based on real local availability.",
    ctaButton: "Get in Touch",
  },
  services: {
    metaTitle: "Services | Rocky Mountain Travel by Banff Local Connect",
    metaDescription:
      "Winter skiing and Mandarin-speaking instructor coordination, summer hiking and camping gear rentals, local travel convenience, and private custom services.",
    eyebrow: "Services",
    title: "Four-Season Outdoor & Travel Convenience Services",
    lead: "Modular local support designed for winter snow sports, summer trails, and smooth movement across the Canadian Rockies.",
    noteBanner:
      "Note: Because seasonal conditions, trip durations, and resource availability vary, fixed public pricing is not listed here. Specific arrangements and quotes are confirmed directly after reviewing your inquiry.",
    categories: [
      {
        id: "winter",
        badge: "WINTER",
        title: "Winter Skiing, Outdoor Experiences & Mandarin Instructor Coordination",
        subtitle: "Practical support for getting onto the snow with clarity and comfort",
        description:
          "Winter in Banff and Lake Louise brings world-class snow alongside specific gear and language considerations. We help coordinate winter outdoor experiences, rental equipment, and Mandarin-speaking ski instructor inquiries.",
        highlights: [
          "Winter skiing & snow-season outdoor experience consultation",
          "Ski & cold-weather outdoor gear rental coordination",
          "Mandarin-speaking ski instructor resource consultation & coordination (subject to availability)",
          "Thoughtful staging for first-time skiers, families, and progressing riders",
        ],
        suitableFor: "Ideal for: Solo travelers, families, and small groups visiting the Rockies during ski season.",
        inquiryTopic: "winter",
        ctaLabel: "Inquire About Winter Services",
      },
      {
        id: "summer",
        badge: "SUMMER",
        title: "Summer Hiking, Camping & Outdoor Gear Rental",
        subtitle: "Skip oversized airline baggage and rent what you need locally",
        description:
          "Summer opens up alpine lakes, backcountry trails, and campgrounds. Instead of flying across countries with bulky camping kits, coordinate reliable hiking and camping gear locally.",
        highlights: [
          "Hiking, camping & outdoor gear rental options",
          "Practical gear selection aligned with your trip length and comfort needs",
          "Pre-trip preparation pointers for Rockies summer conditions",
        ],
        suitableFor: "Ideal for: Travelers flying into Calgary to hike and camp around Banff and Lake Louise.",
        inquiryTopic: "summer",
        ctaLabel: "Inquire About Summer Gear",
      },
      {
        id: "convenience",
        badge: "TRAVEL CONVENIENCE",
        title: "Calgary, Banff & Lake Louise Travel Convenience Assistance",
        subtitle: "Reducing friction along the Rockies travel corridor",
        description:
          "Beyond gear and slopes, smooth local logistics make a major difference. Through Banff Local Connect, we assist with practical planning context and ground-level coordination.",
        highlights: [
          "Coverage across Calgary, Banff, Lake Louise & the Canadian Rockies",
          "Seasonal readiness guidance and local planning context",
          "Practical logistical coordination tailored to your arrival and stay",
        ],
        suitableFor: "Ideal for: First-time visitors and families seeking dependable local orientation and assistance.",
        inquiryTopic: "convenience",
        ctaLabel: "Inquire About Travel Support",
      },
      {
        id: "private",
        badge: "PRIVATE TRAVEL",
        title: "Individual, Family & Small-Group Custom Services",
        subtitle: "Your Journey. Your Way.",
        description:
          "When you want gear, seasonal activities, and local logistics brought together into a single cohesive plan, we offer personalized one-on-one coordination.",
        highlights: [
          "Tailored to solo travelers, multi-generation families, and small groups",
          "Balanced pacing built around your comfort and activity goals",
          "Flexible combination of winter, summer, and travel convenience support",
        ],
        suitableFor: "Ideal for: Travelers who value independence, clear communication, and flexible pacing.",
        inquiryTopic: "private",
        ctaLabel: "Explore Private Travel Inquiry",
      },
    ],
    transparencyTitle: "Service Transparency",
    transparencyPoints: [
      "Mountain activities and instructor coordination depend on weather, seasonal openings, and real-time schedules—we verify feasibility during consultation.",
      "This initial release does not take automated online payments or instant bookings; all arrangements are confirmed directly via email.",
    ],
  },
  privateTravel: {
    metaTitle: "Private Travel | Rocky Mountain Travel by Banff Local Connect",
    metaDescription:
      "Your Journey. Your Way. Custom Canadian Rockies travel coordination for individuals, families, and small groups.",
    eyebrow: "Private Travel",
    title: "Your Journey. Your Way.",
    slogan: "Every journey has its own way.",
    lead: "Private travel is not about unnecessary complexity—it is about shaping the trip around the actual people taking it, with room to explore deeply or pause when the view calls for it.",
    audiencesTitle: "Who We Design For",
    audiences: [
      {
        title: "Individuals",
        subtitle: "Independent Travelers",
        description:
          "Focused, practical support for solo travelers who want reliable gear access and clear local context without joining a large tour bus.",
        focuses: [
          "Flexible alignment with winter ski or summer trail windows",
          "Rent quality gear locally without overpacking",
          "Direct communication focused on your personal goals",
        ],
      },
      {
        title: "Families",
        subtitle: "Parents, Kids & Multi-Generation Trips",
        description:
          "Family travel calls for steady pacing, clear safety margins, and low-stress logistics across different ages and energy levels.",
        focuses: [
          "Unrushed daily rhythms with practical buffer time",
          "Mandarin-speaking ski instructor coordination options for comfort and clarity",
          "Organized pre-trip preparation so everyone travels lighter",
        ],
      },
      {
        title: "Small Groups",
        subtitle: "Friends & Focused Interest Groups",
        description:
          "Keep everyone aligned on equipment, timing, and regional flow—whether you are here for snow days, summer trails, or scenic exploration.",
        focuses: [
          "Coordinated multi-person gear and activity planning",
          "Options that accommodate varied experience levels",
          "Smooth flow between Calgary, Banff, and Lake Louise",
        ],
      },
    ],
    dimensionsTitle: "What We Tailor Together",
    dimensions: [
      {
        title: "Season & Activity Focus",
        description: "Center your trip on winter skiing and snow experiences or summer hiking and camping.",
      },
      {
        title: "Pace & Effort Level",
        description: "Calibrate daily intensity so outdoor time feels energizing rather than exhausting.",
      },
      {
        title: "Gear & Local Coordination",
        description: "Combine equipment rentals, Mandarin instructor inquiries, and local convenience support as needed.",
      },
      {
        title: "Regional Flow",
        description: "Connect arrivals in Calgary with stays and activities in Banff, Lake Louise, and the Rockies.",
      },
    ],
    ctaTitle: "Tell Us What Your Ideal Rockies Trip Looks Like",
    ctaDescription:
      "You do not need a finished itinerary to reach out—share your rough dates, group size, and interests, and we will help shape the next steps.",
    ctaButton: "Start a Custom Inquiry",
  },
  howItWorks: {
    metaTitle: "How It Works | Rocky Mountain Travel by Banff Local Connect",
    metaDescription:
      "See how our four-step consultation and coordination workflow helps you plan gear rentals, winter coaching inquiries, and custom Rockies travel.",
    eyebrow: "How It Works",
    title: "Four Straightforward Steps From Inquiry to Trailhead",
    lead: "We currently coordinate every request personally via email so expectations, seasonal realities, and availability are confirmed before you commit.",
    steps: [
      {
        number: "01",
        title: "Submit Your Inquiry",
        description:
          "Complete the structured form on our Contact page to generate a pre-formatted email addressed to banfflocalconnect@gmail.com.",
        details: [
          "Share your target travel window or season",
          "Select the service area(s) you are interested in",
          "Outline your group size and travel style",
        ],
      },
      {
        number: "02",
        title: "Direct Consultation & Feasibility Check",
        description:
          "We reply via email to clarify details and evaluate what fits best given the season and local schedules.",
        details: [
          "Align on your top priorities and comfort level",
          "Flag seasonal weather, access, or scheduling factors early",
          "Define what support we can coordinate for you",
        ],
      },
      {
        number: "03",
        title: "Confirm Arrangements & Local Resources",
        description:
          "Once both sides agree on scope and logistics, we finalize your equipment, coaching inquiries, or travel support plan.",
        details: [
          "Confirm outdoor gear requirements and rental dates",
          "Coordinate Mandarin-speaking ski instructor inquiries or local assistance",
          "Provide clear pre-arrival preparation notes",
        ],
      },
      {
        number: "04",
        title: "Arrive & Explore the Rockies",
        description: "Step into Calgary, Banff, and Lake Louise with practical details already lined up.",
        details: [
          "Spend less time troubleshooting logistics on arrival",
          "Enjoy a flexible journey built around your pace",
        ],
      },
    ],
    checklistTitle: "Helpful Details to Include (Optional)",
    checklistIntro: "Even if flights are not booked yet, feel free to reach out. Sharing any of the following helps us give a more useful first reply:",
    checklist: [
      "Approximate travel dates or season (e.g., mid-February ski trip or July hiking week)",
      "Group size and makeup (solo, family with kids, or small group of friends)",
      "Main interests (skiing & Mandarin instructor inquiry, summer camping/hiking gear, or private planning)",
      "Expected arrival/departure city (such as Calgary) and length of stay",
    ],
    ctaTitle: "Ready to Reach Out?",
    ctaDescription: "Use our 1-minute inquiry builder to prepare an email to our team.",
    ctaButton: "Go to Contact Form",
  },
  contact: {
    metaTitle: "Contact | Rocky Mountain Travel by Banff Local Connect",
    metaDescription:
      "Contact Rocky Mountain Travel by Banff Local Connect. Prepare a structured travel inquiry email to banfflocalconnect@gmail.com.",
    eyebrow: "Contact",
    title: "Start Your Rockies Travel Inquiry",
    lead: "Fill out the structured form below to generate an organized email to banfflocalconnect@gmail.com in your email client.",
    directCard: {
      title: "Direct Contact",
      description: "Prefer writing directly from your inbox? Copy our email address below and share your travel window and goals.",
      emailLabel: "Inquiry Email",
      copyEmail: "Copy Email",
      copiedEmail: "Copied",
      regionLabel: "Primary Service Region",
      regionValue: "Calgary · Banff · Lake Louise · Canadian Rockies",
      expectationsTitle: "Good to Know",
      expectations: [
        "This Phase 1 website does not process online payments or automated bookings.",
        "Submitting the form opens your email client with a structured draft—please review and hit send.",
        "All arrangements and feasibility are confirmed directly over email.",
      ],
    },
    form: {
      title: "Structured Travel Inquiry",
      subtitle: "Fields marked with * are required; share whatever else you already know.",
      fields: {
        name: { label: "Your Name *", placeholder: "e.g. Alex Lin" },
        email: { label: "Your Email *", placeholder: "name@example.com" },
        secondaryContact: {
          label: "Optional Secondary Contact (Phone / WeChat)",
          placeholder: "Optional",
        },
        serviceType: {
          label: "Service Interest *",
          options: [
            { value: "winter", label: "Winter Skiing / Gear Rental / Mandarin Instructor Inquiry" },
            { value: "summer", label: "Summer Hiking / Camping & Outdoor Gear Rental" },
            { value: "convenience", label: "Calgary / Banff / Lake Louise Travel Convenience Support" },
            { value: "private", label: "Private Custom Travel (Individual / Family / Small Group)" },
            { value: "general", label: "General Question / Not Sure Yet" },
          ],
        },
        travelWindow: { label: "Estimated Travel Dates", placeholder: "e.g. Mid-February 2027, ~5 days" },
        groupType: {
          label: "Group Type",
          options: [
            { value: "individual", label: "Individual" },
            { value: "family", label: "Family" },
            { value: "small-group", label: "Small Group / Friends" },
          ],
        },
        groupSize: { label: "Estimated Group Size", placeholder: "e.g. 2 adults, 1 child" },
        destinations: {
          label: "Destinations of Interest (Select any)",
          options: ["Calgary", "Banff", "Lake Louise", "Other Canadian Rockies Areas"],
        },
        message: {
          label: "Trip Details or Questions *",
          placeholder: "Tell us what experiences, gear, coaching support, or travel assistance you have in mind...",
        },
      },
      submitButton: "Generate Email Draft (mailto)",
      noticeTitle: "How Submission Works",
      noticeText:
        "No data is stored on a server. Clicking submit opens your local email app pre-addressed to banfflocalconnect@gmail.com so you can review and send it directly.",
      generatedPanel: {
        title: "Your Inquiry Draft Is Ready",
        description:
          "If your email app did not open automatically, click below to try again or copy the formatted text and send it manually to banfflocalconnect@gmail.com.",
        openMailto: "Open Email Client",
        copyBody: "Copy Full Inquiry Text",
        copiedBody: "Inquiry Text Copied",
      },
      validationError: "Please enter your name, email address, and trip details.",
    },
  },
};
