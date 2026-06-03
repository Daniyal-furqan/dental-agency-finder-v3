'use client';
import { useAppStore } from '@/store/useAppStore';
import { StatCard, CompanyAvatar, EmailBadge, Btn } from '@/components/ui';

export default function DashboardPage() {
  const { agencies, filteredAgencies, setActiveTab } = useAppStore();

  const totalFounders = filteredAgencies.flatMap(a => a.founders).length;
  const totalEmails = filteredAgencies.flatMap(a => [...a.founders, ...a.hrContacts, ...a.decisionMakers]).length;
  const validEmails = filteredAgencies.flatMap(a => [...a.founders, ...a.hrContacts, ...a.decisionMakers]).filter(p => p.emailStatus === 'valid').length;
  const outreadyReady = filteredAgencies.filter(a => a.outreachReady).length;
  const highRisk = filteredAgencies.filter(a => a.spamCheck?.spamRisk === 'high' || a.spamCheck?.spamRisk === 'do-not-send').length;
  const totalWA = filteredAgencies.flatMap(a => a.whatsappNumbers).length;
  const totalLinkedIn = filteredAgencies.flatMap(a => [...a.founders, ...a.hrContacts, ...a.decisionMakers]).filter(p => p.linkedinUrl).length;

  const recentAgencies = filteredAgencies.slice(0, 8);

  return (
    <div>
      {filteredAgencies.length === 0 && (
        <div style={{ background: 'linear-gradient(135deg, #EFF8FF, #F0FDF4)', border: '1px solid #BAE6FD', borderRadius: 12, padding: 28, marginBottom: 24, textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🦷</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 8 }}>Welcome to Dental Agency Finder Pro</div>
          <div style={{ fontSize: 14, color: '#6B7280', marginBottom: 20, maxWidth: 480, margin: '0 auto 20px' }}>
            Find 500+ dental marketing agencies with verified founder emails, LinkedIn profiles, WhatsApp numbers, and decision maker contacts.
          </div>
          <button
            onClick={() => setActiveTab('search')}
            style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
          >
            ⌕ Start Your First Search →
          </button>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard label="Total Agencies" value={filteredAgencies.length} sub={filteredAgencies.length > 0 ? `↑ ${filteredAgencies.length} found` : 'Run a search to start'} subUp />
        <StatCard label="Verified Emails" value={validEmails} sub={totalEmails > 0 ? `${Math.round(validEmails / totalEmails * 100)}% verify rate` : '—'} subUp color="#FF7A10" />
        <StatCard label="Outreach Ready" value={outreadyReady} sub="Safe to contact" subUp color="#10B981" />
        <StatCard label="Spam Risk" value={highRisk} sub="High risk leads" color="#EF4444" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard label="Founders Found" value={totalFounders} color="#8B5CF6" />
        <StatCard label="WhatsApp Numbers" value={totalWA} color="#25D366" />
        <StatCard label="LinkedIn Profiles" value={totalLinkedIn} color="#0A66C2" />
        <StatCard label="Total Contacts" value={filteredAgencies.flatMap(a => [...a.founders, ...a.hrContacts, ...a.decisionMakers]).length} color="#06B6D4" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18, marginBottom: 18 }}>
        {/* Recent agencies table */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid #E5E7EB', background: '#FAFAFA', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>🏢 Recently Found Agencies</div>
            <button onClick={() => setActiveTab('companies')} style={{ fontSize: 11, color: '#0091D1', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Poppins' }}>View All →</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Company', 'Location', 'Founder', 'Email Status', 'Ready'].map(h => (
                    <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentAgencies.length === 0 && (
                  <tr><td colSpan={5} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>Run a search to see agencies here</td></tr>
                )}
                {recentAgencies.map((a, i) => (
                  <tr key={a.id} style={{ borderBottom: i < recentAgencies.length - 1 ? '1px solid #F9FAFB' : 'none' }}>
                    <td style={{ padding: '10px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CompanyAvatar name={a.companyName} />
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 600, color: '#111827' }}>{a.companyName}</div>
                          <div style={{ fontSize: 10, color: '#0091D1' }}>{a.websiteUrl.replace('https://', '')}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '10px 14px', fontSize: 11, color: '#6B7280', whiteSpace: 'nowrap' }}>{a.city}, {a.state}</td>
                    <td style={{ padding: '10px 14px', fontSize: 12 }}>{a.founders[0]?.name || '—'}</td>
                    <td style={{ padding: '10px 14px' }}><EmailBadge status={a.founders[0]?.emailStatus || 'unknown'} /></td>
                    <td style={{ padding: '10px 14px' }}>
                      <span style={{ fontSize: 11, color: a.outreachReady ? '#10B981' : '#9CA3AF', fontWeight: 600 }}>
                        {a.outreachReady ? '✓ Ready' : '— Not yet'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Email breakdown */}
          <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '12px 18px', borderBottom: '1px solid #E5E7EB', background: '#FAFAFA', fontSize: 13, fontWeight: 600, color: '#111827' }}>📊 Email Breakdown</div>
            <div style={{ padding: 16 }}>
              {[
                { label: 'Valid', pct: totalEmails > 0 ? Math.round(validEmails / totalEmails * 100) : 72, color: '#10B981' },
                { label: 'Risky', pct: 13, color: '#F59E0B' },
                { label: 'Catch-All', pct: 9, color: '#8B5CF6' },
                { label: 'Invalid', pct: 6, color: '#EF4444' },
              ].map(item => (
                <div key={item.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 12 }}>
                    <span style={{ color: '#374151' }}>{item.label}</span>
                    <span style={{ color: item.color, fontWeight: 600 }}>{item.pct}%</span>
                  </div>
                  <div style={{ background: '#F3F4F6', borderRadius: 20, height: 5 }}>
                    <div style={{ width: `${item.pct}%`, height: '100%', background: item.color, borderRadius: 20 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick stats */}
          <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 12 }}>🛡 Spam Safety</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: '50%', border: `3px solid ${outreadyReady > 0 ? '#10B981' : '#E5E7EB'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#10B981' }}>
                {filteredAgencies.length > 0 ? `${Math.round(outreadyReady / filteredAgencies.length * 100)}%` : '—'}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{outreadyReady.toLocaleString()} Safe to Send</div>
                <div style={{ fontSize: 11, color: '#6B7280' }}>{highRisk} leads flagged high risk</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
