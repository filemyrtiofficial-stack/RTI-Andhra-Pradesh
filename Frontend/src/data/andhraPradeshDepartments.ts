/**
 * Andhra Pradesh Departments organized by sections
 * Used for RTI department listing page
 * Structure matches other states format for consistent rendering
 */

export interface AndhraPradeshDepartmentSection {
  category: string;
  items: string[];
}

// Type alias for consistent naming
export type DepartmentSection = AndhraPradeshDepartmentSection;

export const andhraPradeshDepartments: AndhraPradeshDepartmentSection[] = [
  {
    category: 'RTI Andhra Pradesh General Administration & Home Affairs',
    items: [
      'RTI Andhra Pradesh General Administration Department',
      'RTI Andhra Pradesh Home Department',
      'RTI Andhra Pradesh Police Department',
      'RTI Andhra Pradesh Prisons Department',
      'RTI Andhra Pradesh Law, Justice & Parliamentary Affairs Department',
      'RTI Andhra Pradesh Disaster Management, Relief, Rehabilitation & Reconstruction Department',
      'RTI Andhra Pradesh Election Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Finance, Planning & Revenue',
    items: [
      'RTI Andhra Pradesh Finance Department',
      'RTI Andhra Pradesh Planning, Development & Monitoring Department',
      'RTI Andhra Pradesh Revenue Department',
      'RTI Andhra Pradesh Excise & Taxation Department',
      'RTI Andhra Pradesh Registration & Stamps Department',
      'RTI Andhra Pradesh Treasuries & Accounts Department',
      'RTI Andhra Pradesh Estates Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Education & Skill Development',
    items: [
      'RTI Andhra Pradesh School Education Department',
      'RTI Andhra Pradesh Higher Education Department',
      'RTI Andhra Pradesh Technical Education Department',
      'RTI Andhra Pradesh Skill Development Department',
      'RTI Andhra Pradesh Youth Services & Sports Department',
      'RTI Andhra Pradesh Science & Technology Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Health & Medical Services',
    items: [
      'RTI Andhra Pradesh Health & Medical Education Department',
      'RTI Andhra Pradesh AYUSH Department',
      'RTI Andhra Pradesh Food, Civil Supplies & Consumer Affairs Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Infrastructure & Development',
    items: [
      'RTI Andhra Pradesh Public Works (R&B) Department',
      'RTI Andhra Pradesh Housing & Urban Development Department',
      'RTI Andhra Pradesh Transport Department',
      'RTI Andhra Pradesh Power Development Department',
      'RTI Andhra Pradesh Jal Shakti Department',
      'RTI Andhra Pradesh Rural Development Department',
      'RTI Andhra Pradesh Panchayati Raj Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Agriculture & Rural Economy',
    items: [
      'RTI Andhra Pradesh Agriculture Production & Farmer Welfare Department',
      'RTI Andhra Pradesh Horticulture Department',
      'RTI Andhra Pradesh Animal & Sheep Husbandry Department',
      'RTI Andhra Pradesh Cooperative Department',
      'RTI Andhra Pradesh Fisheries Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Industries, Commerce & Tourism',
    items: [
      'RTI Andhra Pradesh Industries & Commerce Department',
      'RTI Andhra Pradesh Handloom & Handicrafts Department',
      'RTI Andhra Pradesh Tourism Department',
      'RTI Andhra Pradesh Geology & Mining Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Environment & Forest',
    items: [
      'RTI Andhra Pradesh Forest, Ecology & Environment Department',
      'RTI Andhra Pradesh Wildlife Protection Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Social Welfare & Employment',
    items: [
      'RTI Andhra Pradesh Social Welfare Department',
      'RTI Andhra Pradesh Labour & Employment Department',
      'RTI Andhra Pradesh Tribal Affairs Department',
      'RTI Andhra Pradesh Backward Classes & Minorities Department',
    ],
  },
  {
    category: 'RTI Andhra Pradesh Information Technology & Culture',
    items: [
      'RTI Andhra Pradesh Information Technology Department',
      'RTI Andhra Pradesh e-Governance Department',
      'RTI Andhra Pradesh Information & Public Relations Department',
      'RTI Andhra Pradesh Culture Department',
      'RTI Andhra Pradesh Archives, Archaeology & Museums Department',
    ],
  },
];

