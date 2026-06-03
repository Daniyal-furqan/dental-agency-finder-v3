'use client';
import { useAppStore } from '@/store/useAppStore';

const navItems = [
  { id: 'dashboard', icon: '⊞', label: 'Dashboard', section: 'Main' },
  { id: 'search', icon: '⌕', label: 'Agency Search', section: null },
  { id: 'companies', icon: '⬡', label: 'Companies', section: 'Data', badgeKey: 'companies' },
  { id: 'founders', icon: '★', label: 'Founders', section: null, badgeKey: 'founders' },
  { id: 'hr', icon: '⚇', label: 'HR Contacts', section: null, badgeKey: 'hr' },
  { id: 'decision-makers', icon: '◈', label: 'Decision Makers', section: null, badgeKey: 'dm' },
  { id: 'emails', icon: '✉', label: 'Verified Emails', section: 'Verification', badgeKey: 'emails' },
  { id: 'whatsapp', icon: '◉', label: 'WhatsApp Numbers', section: null, badgeKey: 'whatsapp' },
  { id: 'linkedin', icon: '⊕', label: 'LinkedIn Profiles', section: null, badgeKey: 'linkedin' },
  { id: 'spam', icon: '⛨', label: 'Spam Risk', section: null },
  { id: 'leads', icon: '↗', label: 'Outreach Ready', section: 'Outreach', badgeKey: 'leads' },
  { id: 'export', icon: '⇩', label: 'Export Data', section: null },
  { id: 'settings', icon: '⚙', label: 'Settings', section: 'Account' },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, agencies, filteredAgencies } = useAppStore();

  const counts: Record<string, number> = {
    companies: filteredAgencies.length,
    founders: filteredAgencies.flatMap(a => a.founders).length,
    hr: filteredAgencies.flatMap(a => a.hrContacts).length,
    dm: filteredAgencies.flatMap(a => a.decisionMakers).length,
    emails: filteredAgencies.flatMap(a => [...a.founders, ...a.hrContacts, ...a.decisionMakers]).filter(p => p.emailStatus !== 'invalid').length,
    whatsapp: filteredAgencies.flatMap(a => a.whatsappNumbers).length,
    linkedin: filteredAgencies.flatMap(a => [...a.founders, ...a.hrContacts, ...a.decisionMakers]).filter(p => p.linkedinUrl).length,
    leads: filteredAgencies.filter(a => a.outreachReady).length,
  };

  return (
    <aside style={{
      width: 240,
      background: '#FFFFFF',
      borderRight: '1px solid #E5E7EB',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      height: '100vh',
      left: 0,
      top: 0,
      zIndex: 100,
      fontFamily: 'Poppins, sans-serif',
    }}>
      {/* Logo */}
      <div style={{ padding: '18px 16px', borderBottom: '1px solid #E5E7EB' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, background: 'linear-gradient(135deg, #0091D1, #0066A1)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, color: '#fff', flexShrink: 0
          }}>🦷</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', lineHeight: 1.2 }}>Dental Agency</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ fontSize: 11, color: '#6B7280' }}>Finder Pro</div>
              <span style={{ background: 'linear-gradient(90deg,#6366F1,#0091D1)', color: '#fff', fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 20 }}>AI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '8px 0', overflowY: 'auto' }}>
        {navItems.map((item) => (
          <div key={item.id}>
            {item.section && (
              <div style={{ padding: '8px 16px 3px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '.5px', marginTop: 6 }}>
                {item.section}
              </div>
            )}
            <div
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '9px 14px',
                cursor: 'pointer', fontSize: 13, borderLeft: activeTab === item.id ? '3px solid #0091D1' : '3px solid transparent',
                background: activeTab === item.id ? '#EFF8FF' : 'transparent',
                color: activeTab === item.id ? '#0091D1' : '#374151',
                fontWeight: activeTab === item.id ? 600 : 400,
                transition: 'all .15s', margin: '1px 0',
              }}
            >
              <span style={{ fontSize: 14, width: 18, textAlign: 'center' }}>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badgeKey && counts[item.badgeKey] > 0 && (
                <span style={{
                  background: '#EFF8FF', color: '#0091D1', fontSize: 10, fontWeight: 600,
                  padding: '2px 7px', borderRadius: 20, minWidth: 28, textAlign: 'center'
                }}>
                  {counts[item.badgeKey].toLocaleString()}
                </span>
              )}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '12px 14px', borderTop: '1px solid #E5E7EB' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#0091D1', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>AK</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#111827' }}>Alex Khan</div>
            <div style={{ fontSize: 10, color: '#6B7280' }}>Pro Plan · {agencies.length.toLocaleString()} found</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
