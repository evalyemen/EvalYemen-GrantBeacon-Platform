
export type GrantStatus = 'Interested' | 'Preparing' | 'Applied' | 'Awarded' | 'Closed';
export type UserRole = 'Admin' | 'Editor' | 'Viewer';
export type Language = 'en' | 'ar';

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: UserRole;
  createdAt: number;
}

export interface Grant {
  id: string;
  title: string;
  donor: string;
  amount: string;
  deadline: string;
  type: 'Financial' | 'Technical' | 'Assets' | 'Training' | 'Capacity Building' | 'Development' | 'Humanitarian' | 'Peace' | 'Youth Empowerment' | 'Other';
  description: string;
  eligibility: string;
  url: string;
  location?: string;
  tags: string[];
  isVerified?: boolean;
  status?: GrantStatus;
  savedAt?: number;
}

export interface SearchResult {
  grants: Grant[];
  sources: Array<{ title: string; uri: string }>;
  aiSummary: string;
}

export enum GrantCategory {
  ALL = 'All',
  FINANCIAL = 'Financial',
  TECHNICAL = 'Technical',
  ASSETS = 'Assets',
  TRAINING = 'Training',
  CAPACITY_BUILDING = 'Capacity Building',
  DEVELOPMENT = 'Development',
  HUMANITARIAN = 'Humanitarian',
  PEACE = 'Peace',
  YOUTH_EMPOWERMENT = 'Youth Empowerment'
}

export enum Region {
  GLOBAL = 'Global',
  YEMEN = 'Yemen',
  MENA = 'MENA',
  WEST_ASIA = 'West Asia',
  AFRICA = 'Africa',
  ASIA = 'Asia',
  GLOBAL_SOUTH = 'Global South',
  ODA = 'ODA Recipients'
}
