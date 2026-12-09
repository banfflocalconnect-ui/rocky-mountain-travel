import type { Locale } from "@/lib/i18n";
import type { PhotoId } from "@/lib/photos";

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteContent {
  locale: Locale;
  brand: {
    parentBrand: string;
    travelBrand: string;
    fullName: string;
    chineseTagline: string;
    englishTagline: string;
    corePhilosophy: string;
    privatePhilosophy: string;
    email: string;
    regionBadge: string;
  };
  nav: {
    items: NavItem[];
    languageSwitchLabel: string;
    contactCta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    serviceScopeTitle: string;
    serviceScopes: string[];
    contactTitle: string;
    locationLabel: string;
    copyright: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroDescription: string;
    primaryCta: string;
    secondaryCta: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    pillars: {
      id: string;
      tag: string;
      title: string;
      summary: string;
      points: string[];
      href: string;
      linkLabel: string;
    }[];
    destinationsEyebrow: string;
    destinationsTitle: string;
    destinationsDescription: string;
    destinations: {
      name: string;
      role: string;
      detail: string;
      photoId: PhotoId;
    }[];
    privateBanner: {
      eyebrow: string;
      title: string;
      quote: string;
      description: string;
      cta: string;
    };
    processEyebrow: string;
    processTitle: string;
    processSteps: {
      step: string;
      title: string;
      detail: string;
    }[];
    processCta: string;
    finalCta: {
      title: string;
      description: string;
      button: string;
    };
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    architectureTitle: string;
    architectureCards: {
      badge: string;
      title: string;
      subtitle: string;
      description: string;
    }[];
    philosophyTitle: string;
    philosophyQuote: string;
    philosophyParagraphs: string[];
    principlesTitle: string;
    principles: {
      title: string;
      description: string;
    }[];
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  services: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    noteBanner: string;
    categories: {
      id: string;
      badge: string;
      title: string;
      subtitle: string;
      description: string;
      highlights: string[];
      suitableFor: string;
      inquiryTopic: string;
      ctaLabel: string;
    }[];
    transparencyTitle: string;
    transparencyPoints: string[];
  };
  privateTravel: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    slogan: string;
    lead: string;
    audiencesTitle: string;
    audiences: {
      title: string;
      subtitle: string;
      description: string;
      focuses: string[];
    }[];
    dimensionsTitle: string;
    dimensions: {
      title: string;
      description: string;
    }[];
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  howItWorks: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    steps: {
      number: string;
      title: string;
      description: string;
      details: string[];
    }[];
    checklistTitle: string;
    checklistIntro: string;
    checklist: string[];
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    directCard: {
      title: string;
      description: string;
      emailLabel: string;
      copyEmail: string;
      copiedEmail: string;
      regionLabel: string;
      regionValue: string;
      expectationsTitle: string;
      expectations: string[];
    };
    form: {
      title: string;
      subtitle: string;
      fields: {
        name: { label: string; placeholder: string };
        email: { label: string; placeholder: string };
        secondaryContact: { label: string; placeholder: string };
        serviceType: {
          label: string;
          options: { value: string; label: string }[];
        };
        travelWindow: { label: string; placeholder: string };
        groupType: {
          label: string;
          options: { value: string; label: string }[];
        };
        groupSize: { label: string; placeholder: string };
        destinations: {
          label: string;
          options: string[];
        };
        message: { label: string; placeholder: string };
      };
      submitButton: string;
      noticeTitle: string;
      noticeText: string;
      generatedPanel: {
        title: string;
        description: string;
        openMailto: string;
        copyBody: string;
        copiedBody: string;
      };
      validationError: string;
    };
  };
}
