'use client';
import { useAppStore } from '@/store/useAppStore';
import Sidebar from '@/components/dashboard/Sidebar';
import SearchPage from '@/components/dashboard/SearchPage';
import DashboardPage from '@/components/dashboard/DashboardPage';
import CompaniesPage from '@/components/dashboard/CompaniesPage';
import AgencyModal from '@/components/dashboard/AgencyModal';
import {
  FoundersPage, HRPage, DecisionMakersPage, EmailsPage,
  WhatsAppPage, LinkedInPage, SpamPage, LeadsPage, ExportPage, SettingsPage
} from '@/components/dashboard/DataPages';

export default function Home() {
  const { activeTab, selectedAgency, setSelectedAgency } = useAppStore();

  const pageTitles: Record<string, string> = {
    dashboard: 'Dashboard',
    search: 'Agency Search',
    companies: 'Companies',
    founders: 'Founders',
    hr: 'HR Contacts',
    'decision-makers': 'Decision Makers',
    emails: 'Verified Emails',
    whatsapp: 'WhatsApp Numbers',
    linkedin: 'LinkedIn Profiles',
    spam: 'Spam Risk',
    leads: 'Outreach Ready Leads',
    export: 'Export Data',
    settings: 'Settings',
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Poppins, sans-serif' }}>
      <Sidebar />
      <main style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Topbar */}
        <div style={{
          background: '#FFFFFF', borderBottom: '1px solid #E5E7EB',
          padding: '0 24px', height: 60, display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>
            {pageTitles[activeTab] || activeTab}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => useAppStore.getState().setActiveTab('search')}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 8, border: '1px solid #E5E7EB', background: '#fff', cursor: 'pointer', fontSize: 13, fontFamily: 'Poppins, sans-serif', color: '#374151' }}
            >
              ⌕ New Search
            </button>
            <button
              onClick={() => useAppStore.getState().setActiveTab('leads')}
              style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
            >
              ↗ Outreach Ready
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: 24, flex: 1, background: '#F8FAFC' }}>
          {activeTab === 'dashboard' && <DashboardPage />}
          {activeTab === 'search' && <SearchPage />}
          {activeTab === 'companies' && <CompaniesPage />}
          {activeTab === 'founders' && <FoundersPage />}
          {activeTab === 'hr' && <HRPage />}
          {activeTab === 'decision-makers' && <DecisionMakersPage />}
          {activeTab === 'emails' && <EmailsPage />}
          {activeTab === 'whatsapp' && <WhatsAppPage />}
          {activeTab === 'linkedin' && <LinkedInPage />}
          {activeTab === 'spam' && <SpamPage />}
          {activeTab === 'leads' && <LeadsPage />}
          {activeTab === 'export' && <ExportPage />}
          {activeTab === 'settings' && <SettingsPage />}
        </div>
      </main>

      {selectedAgency && <AgencyModal agency={selectedAgency} onClose={() => setSelectedAgency(null)} />}
    </div>
  );
}
