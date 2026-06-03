import { create } from 'zustand';
import { Agency, SearchFilters } from '@/types';

interface AppStore {
  agencies: Agency[];
  filteredAgencies: Agency[];
  selectedAgency: Agency | null;
  searchFilters: SearchFilters;
  isSearching: boolean;
  searchProgress: number;
  currentSource: string;
  completedSources: string[];
  activeTab: string;
  tableSearch: string;

  setAgencies: (agencies: Agency[]) => void;
  setFilteredAgencies: (agencies: Agency[]) => void;
  setSelectedAgency: (agency: Agency | null) => void;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  setIsSearching: (v: boolean) => void;
  setSearchProgress: (v: number) => void;
  setCurrentSource: (v: string) => void;
  addCompletedSource: (s: string) => void;
  resetSearch: () => void;
  setActiveTab: (tab: string) => void;
  setTableSearch: (s: string) => void;

  // Computed
  getFounders: () => Agency['founders'][0][];
  getHRContacts: () => Agency['hrContacts'][0][];
  getDecisionMakers: () => Agency['decisionMakers'][0][];
  getVerifiedEmails: () => { email: string; person: string; company: string; role: string; status: string; riskScore: number; }[];
  getWhatsAppNumbers: () => Agency['whatsappNumbers'][0][];
  getOutreachReadyLeads: () => Agency[];
  getSpamData: () => Agency[];
}

const defaultFilters: SearchFilters = {
  country: 'United States',
  state: '',
  city: '',
  zipCode: '',
  radius: '50',
  agencyType: '',
  serviceType: '',
  employeeCount: '',
  niche: 'Dental',
  minConfidence: 0,
};

export const useAppStore = create<AppStore>((set, get) => ({
  agencies: [],
  filteredAgencies: [],
  selectedAgency: null,
  searchFilters: defaultFilters,
  isSearching: false,
  searchProgress: 0,
  currentSource: '',
  completedSources: [],
  activeTab: 'dashboard',
  tableSearch: '',

  setAgencies: (agencies) => set({ agencies, filteredAgencies: agencies }),
  setFilteredAgencies: (filteredAgencies) => set({ filteredAgencies }),
  setSelectedAgency: (selectedAgency) => set({ selectedAgency }),
  setSearchFilters: (filters) => set(s => ({ searchFilters: { ...s.searchFilters, ...filters } })),
  setIsSearching: (v) => set({ isSearching: v }),
  setSearchProgress: (v) => set({ searchProgress: v }),
  setCurrentSource: (v) => set({ currentSource: v }),
  addCompletedSource: (s) => set(st => ({ completedSources: [...st.completedSources, s] })),
  resetSearch: () => set({ searchProgress: 0, currentSource: '', completedSources: [], isSearching: false }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setTableSearch: (s) => set({ tableSearch: s }),

  getFounders: () => {
    const { filteredAgencies } = get();
    return filteredAgencies.flatMap(a =>
      a.founders.map(f => ({ ...f, companyName: a.companyName, companyDomain: a.websiteUrl }))
    );
  },

  getHRContacts: () => {
    const { filteredAgencies } = get();
    return filteredAgencies.flatMap(a =>
      a.hrContacts.map(h => ({ ...h, companyName: a.companyName }))
    );
  },

  getDecisionMakers: () => {
    const { filteredAgencies } = get();
    return filteredAgencies.flatMap(a =>
      a.decisionMakers.map(d => ({ ...d, companyName: a.companyName }))
    );
  },

  getVerifiedEmails: () => {
    const { filteredAgencies } = get();
    const emails: ReturnType<AppStore['getVerifiedEmails']> = [];
    filteredAgencies.forEach(a => {
      a.founders.forEach(f => {
        if (f.emailStatus !== 'invalid') {
          emails.push({ email: f.email, person: f.name, company: a.companyName, role: f.role, status: f.emailStatus, riskScore: Math.round((1 - f.confidence / 100) * 50) });
        }
      });
      a.hrContacts.forEach(h => {
        if (h.emailStatus !== 'invalid') {
          emails.push({ email: h.email, person: h.name, company: a.companyName, role: h.title, status: h.emailStatus, riskScore: Math.round((1 - h.confidence / 100) * 50) });
        }
      });
      a.decisionMakers.forEach(d => {
        if (d.emailStatus !== 'invalid') {
          emails.push({ email: d.email, person: d.name, company: a.companyName, role: d.title, status: d.emailStatus, riskScore: Math.round((1 - d.confidence / 100) * 50) });
        }
      });
    });
    return emails;
  },

  getWhatsAppNumbers: () => {
    const { filteredAgencies } = get();
    return filteredAgencies.flatMap(a =>
      a.whatsappNumbers.map(w => ({ ...w, companyName: a.companyName }))
    );
  },

  getOutreachReadyLeads: () => {
    return get().filteredAgencies.filter(a => a.outreachReady);
  },

  getSpamData: () => {
    return get().filteredAgencies.filter(a => a.spamCheck);
  },
}));
