/**
 * ============================================================================
 * STATE DATA CONFIGURATION
 * ============================================================================
 * 
 * Purpose: Central configuration file containing static data for all states.
 *          Provides fallback data when backend API is unavailable.
 * 
 * State Usage: All states (Andhra Pradesh, Telangana, Delhi, etc.)
 * 
 * Architecture:
 * - Static data ensures zero blocking time
 * - Backend API enhances this data when available
 * - Each state has complete configuration (hero, departments, FAQs, etc.)
 * 
 * Key Data Structures:
 * - StateData: Complete state configuration
 * - StateHero: Hero section content
 * - StateFAQ: Frequently asked questions
 * 
 * Usage:
 * - Imported by useStateData hook
 * - Used as fallback when API fails
 * - Provides immediate data for SSR/SSG
 * 
 * Used by: useStateData hook, all state pages
 * ============================================================================
 */

// ====== TYPE DEFINITIONS ======
export interface StateHero {
  title: string;
  subtitle: string;
  image: string;
  cta: string;
}

export interface StateFAQ {
  q: string;
  a: string;
}

export interface StateData {
  name: string;
  slug: string;
  languages: string[];
  hero: StateHero;
  departments: string[];
  highlights: string[];
  faqs: StateFAQ[];
  description?: string;
  rtiPortalUrl?: string;
  process?: {
    steps: Array<{
      step: number;
      title: string;
      description: string;
    }>;
  };
  commission?: string;
  fee?: string;
  designTheme?: 'telangana' | 'default'; // Design theme for different layouts
}

export const states: Record<string, StateData> = {
  'telangana': {
    name: "Telangana",
    slug: "telangana",
    languages: ["English", "Telugu", "Urdu"],
    designTheme: "telangana",
    hero: {
      title: "File RTI Online in Telangana — Simplest Way to Get Government Information",
      subtitle: "Draft and file RTI applications to Telangana Government departments and offices without visiting in person.",
      image: "/images/telangana-banner.jpg",
      cta: "Start RTI for Telangana",
    },
    departments: [
      "Telangana Secretariat",
      "Telangana Revenue Department",
      "Telangana Police Department",
      "Telangana Education Department",
      "Telangana Health & Family Welfare Department",
      "Telangana Transport Department",
      "Telangana Public Works Department (PWD)",
      "Telangana Irrigation & CAD Department",
      "Telangana Rural Development Department",
      "Telangana Municipal Administration & Urban Development Department",
      "Telangana Registration & Stamps Department",
      "Telangana Commercial Taxes Department",
      "Telangana Labour Department",
      "Telangana Social Welfare Department",
      "Telangana Scheduled Castes Development Department",
      "Telangana Scheduled Tribes Welfare Department",
      "Telangana Women & Child Development Department",
      "Telangana Backward Classes Welfare Department",
      "Telangana Minority Welfare Department",
      "Telangana Youth & Sports Department",
      "Telangana Information & Public Relations Department",
      "Telangana Finance Department",
      "Telangana Planning Department",
      "Telangana Home Department",
      "Telangana Law Department",
      "Telangana Forest Department",
      "Telangana Environment Department",
      "Telangana Mines & Geology Department",
      "Telangana Industries & Commerce Department",
      "Telangana Information Technology Department",
      "Telangana Tourism & Culture Department",
      "Telangana Housing Department",
      "Telangana Water Resources Department",
      "Telangana Energy Department",
      "Telangana Agriculture & Cooperation Department",
      "Telangana Food & Civil Supplies Department",
      "Telangana Panchayat Raj & Rural Development Department",
      "Telangana Urban Development Department",
      "Telangana Medical & Health Department",
      "Telangana School Education Department",
      "Telangana Higher Education Department",
      "Telangana Technical Education Department",
      "Telangana Animal Husbandry Department",
      "Telangana Fisheries Department",
      "Telangana Horticulture Department",
      "Telangana Sericulture Department",
      "Telangana Handlooms & Textiles Department",
      "Telangana Endowments Department",
      "Telangana BC Welfare Department",
    ],
    highlights: [
      "Covered: Telangana Secretariat & State Departments",
      "Expert-drafted RTI questions",
      "Online filing and tracking support",
    ],
    faqs: [
      { q: "Can I file RTI to Telangana Secretariat online?", a: "Yes, you can file RTI applications to Telangana Secretariat and all state departments online through FileMyRTI. We handle drafting, submission, and tracking for you." },
      { q: "How long does RTI reply take in Telangana?", a: "As per RTI Act 2005, government departments in Telangana must respond within 30 days. In case of information concerning life or liberty, the response must be provided within 48 hours." },
      { q: "Can I file RTI for land records and property disputes in Telangana?", a: "Yes, you can file RTI applications for land records, property documents, and related information from Telangana Revenue Department, Registration & Stamps Department, and other relevant authorities." },
      { q: "Can I file RTI without visiting Meeseva or government offices?", a: "Yes, with FileMyRTI, you can file RTI applications completely online without visiting Meeseva centers or government offices. We handle all the paperwork and submission for you." },
    ],
    process: {
      steps: [
        {
          step: 1,
          title: "Share your RTI details for Telangana department or office",
          description: "Tell us what information you need from any Telangana Government department or office.",
        },
        {
          step: 2,
          title: "Our team drafts your RTI as per RTI Act, 2005 and Telangana rules",
          description: "Our experts draft a professional RTI application compliant with RTI Act 2005 and Telangana state rules.",
        },
        {
          step: 3,
          title: "We file, track, and help you with replies or appeals",
          description: "We handle submission, fee payment, tracking, and assist with first/second appeals if needed.",
        },
      ],
    },
    commission: "Telangana State Information Commission (TSIC)",
    fee: "₹10",
  },
  'andhra-pradesh': {
    name: "Andhra Pradesh",
    slug: "andhra-pradesh",
    languages: ["English", "Telugu", "Hindi"],
    designTheme: "default",
    hero: {
      title: "File RTI Online for Andhra Pradesh Government Departments",
      subtitle: "Get expert-drafted RTI applications for Revenue, Police, Education, Transport and more – without visiting offices.",
      image: "/images/hero.webp",
      cta: "File RTI for Andhra Pradesh",
    },
    departments: [
      "RTI Andhra Pradesh General Administration Department",
      "RTI Andhra Pradesh Home Department",
      "RTI Andhra Pradesh Police Department",
      "RTI Andhra Pradesh Prisons Department",
      "RTI Andhra Pradesh Law, Justice & Parliamentary Affairs Department",
      "RTI Andhra Pradesh Disaster Management, Relief, Rehabilitation & Reconstruction Department",
      "RTI Andhra Pradesh Election Department",
      "RTI Andhra Pradesh Finance Department",
      "RTI Andhra Pradesh Planning, Development & Monitoring Department",
      "RTI Andhra Pradesh Revenue Department",
      "RTI Andhra Pradesh Excise & Taxation Department",
      "RTI Andhra Pradesh Registration & Stamps Department",
      "RTI Andhra Pradesh Treasuries & Accounts Department",
      "RTI Andhra Pradesh Estates Department",
      "RTI Andhra Pradesh School Education Department",
      "RTI Andhra Pradesh Higher Education Department",
      "RTI Andhra Pradesh Technical Education Department",
      "RTI Andhra Pradesh Skill Development Department",
      "RTI Andhra Pradesh Youth Services & Sports Department",
      "RTI Andhra Pradesh Science & Technology Department",
      "RTI Andhra Pradesh Health & Medical Education Department",
      "RTI Andhra Pradesh AYUSH Department",
      "RTI Andhra Pradesh Food, Civil Supplies & Consumer Affairs Department",
      "RTI Andhra Pradesh Public Works (R&B) Department",
      "RTI Andhra Pradesh Housing & Urban Development Department",
      "RTI Andhra Pradesh Transport Department",
      "RTI Andhra Pradesh Power Development Department",
      "RTI Andhra Pradesh Jal Shakti Department",
      "RTI Andhra Pradesh Rural Development Department",
      "RTI Andhra Pradesh Panchayati Raj Department",
      "RTI Andhra Pradesh Agriculture Production & Farmer Welfare Department",
      "RTI Andhra Pradesh Horticulture Department",
      "RTI Andhra Pradesh Animal & Sheep Husbandry Department",
      "RTI Andhra Pradesh Cooperative Department",
      "RTI Andhra Pradesh Fisheries Department",
      "RTI Andhra Pradesh Industries & Commerce Department",
      "RTI Andhra Pradesh Handloom & Handicrafts Department",
      "RTI Andhra Pradesh Tourism Department",
      "RTI Andhra Pradesh Geology & Mining Department",
      "RTI Andhra Pradesh Forest, Ecology & Environment Department",
      "RTI Andhra Pradesh Wildlife Protection Department",
      "RTI Andhra Pradesh Social Welfare Department",
      "RTI Andhra Pradesh Labour & Employment Department",
      "RTI Andhra Pradesh Tribal Affairs Department",
      "RTI Andhra Pradesh Backward Classes & Minorities Department",
      "RTI Andhra Pradesh Information Technology Department",
      "RTI Andhra Pradesh e-Governance Department",
      "RTI Andhra Pradesh Information & Public Relations Department",
      "RTI Andhra Pradesh Culture Department",
      "RTI Andhra Pradesh Archives, Archaeology & Museums Department",
    ],
    highlights: [
      "Covered: Andhra Pradesh Secretariat & State Departments",
      "Expert-drafted RTI questions",
      "Online filing and tracking support",
      "Service across all districts of Andhra Pradesh",
    ],
    faqs: [
      { q: "Can I file RTI online in Andhra Pradesh?", a: "Yes, you can file RTI applications for Andhra Pradesh state departments online through FileMyRTI without visiting government offices." },
      { q: "Do I need to visit any government office to file RTI?", a: "No. The RTI filing process can be completed fully online with assistance from FileMyRTI." },
      { q: "What is the fee for filing an RTI application?", a: "The RTI application fee in Andhra Pradesh is ₹10 for state departments. BPL cardholders are exempted from paying fees." },
      { q: "How long does it take to receive a response?", a: "As per the RTI Act, the Public Information Officer must provide information within 30 days from the date of receipt. For matters concerning life and liberty, the response must be given within 48 hours." },
      { q: "Can RTI be filed for state government departments in Andhra Pradesh?", a: "Yes, RTI can be filed for Andhra Pradesh state government departments and public authorities." },
      { q: "Is RTI filing available for individual citizens?", a: "Yes, any Indian citizen can file an RTI application." },
    ],
    process: {
      steps: [
        {
          step: 1,
          title: "Share your RTI details for Andhra Pradesh department or office",
          description: "Tell us what information you need from any Andhra Pradesh Government department or office.",
        },
        {
          step: 2,
          title: "Our team drafts your RTI as per RTI Act, 2005 and Andhra Pradesh rules",
          description: "Our experts draft a professional RTI application compliant with RTI Act 2005 and Andhra Pradesh Information Commission guidelines.",
        },
        {
          step: 3,
          title: "We file, track, and help you with replies or appeals",
          description: "We handle submission, fee payment, tracking, and assist with first/second appeals to Andhra Pradesh Information Commission if needed.",
        },
      ],
    },
    commission: "Andhra Pradesh Information Commission",
    fee: "₹10",
  },
};

export const getStateBySlug = (slug: string): StateData | undefined => {
  return states[slug.toLowerCase()];
};

export const getAllStateSlugs = (): string[] => {
  return Object.keys(states);
};
