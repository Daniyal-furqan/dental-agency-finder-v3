export interface SearchFilters {
  country: string;
  state: string;
  city: string;
  zipCode: string;
  radius: string;
  agencyType: string;
  serviceType: string;
  employeeCount: string;
  niche: string;
  minConfidence: number;
}

export interface FounderData {
  name: string;
  role: 'Founder' | 'CEO' | 'Owner' | 'Co-Founder' | 'Managing Director';
  email: string;
  emailStatus: EmailStatus;
  linkedinUrl: string;
  whatsapp: string;
  phone: string;
  sourceUrl: string;
  confidence: number;
}

export interface HRContact {
  name: string;
  title: string;
  email: string;
  emailStatus: EmailStatus;
  linkedinUrl: string;
  phone: string;
  sourceUrl: string;
  confidence: number;
}

export interface DecisionMaker {
  name: string;
  title: string;
  roleType: string;
  email: string;
  emailStatus: EmailStatus;
  linkedinUrl: string;
  whatsapp: string;
  phone: string;
  sourceUrl: string;
  confidence: number;
}

export type EmailStatus = 'valid' | 'risky' | 'catch-all' | 'invalid' | 'unknown';
export type SpamRisk = 'safe' | 'medium' | 'high' | 'do-not-send';

export interface EmailVerification {
  email: string;
  status: EmailStatus;
  formatValid: boolean;
  domainExists: boolean;
  mxRecordExists: boolean;
  smtpResponse: boolean;
  catchAll: boolean;
  disposable: boolean;
  roleBased: boolean;
  riskScore: number;
  deliverabilityScore: number;
}

export interface SpamCheck {
  email: string;
  spf: 'pass' | 'fail' | 'none';
  dkim: 'pass' | 'fail' | 'none';
  dmarc: 'pass' | 'fail' | 'none';
  blacklisted: boolean;
  domainReputation: 'good' | 'fair' | 'poor';
  senderReputation: number;
  spamRisk: SpamRisk;
}

export interface WhatsAppNumber {
  number: string;
  person: string;
  isPersonal: boolean;
  sourceUrl: string;
  confidence: number;
}

export interface OpportunitySignal {
  type: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
}

export interface Agency {
  id: string;
  companyName: string;
  websiteUrl: string;
  linkedinPage: string;
  facebookPage: string;
  instagramPage: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  whatsapp: string;
  contactPageUrl: string;
  aboutPageUrl: string;
  teamPageUrl: string;
  employeeCount: string;
  techStack: string;
  agencyType: string;
  services: string[];
  founders: FounderData[];
  hrContacts: HRContact[];
  decisionMakers: DecisionMaker[];
  whatsappNumbers: WhatsAppNumber[];
  spamCheck?: SpamCheck;
  opportunities: OpportunitySignal[];
  overallConfidence: number;
  dataSource: string;
  scrapedAt: string;
  outreachReady: boolean;
}

export interface SearchState {
  isSearching: boolean;
  progress: number;
  currentSource: string;
  foundCount: number;
  results: Agency[];
  completedSources: string[];
}
