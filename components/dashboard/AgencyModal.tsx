'use client';
import { useState } from 'react';
import { Agency } from '@/types';
import { EmailBadge, SpamBadge, ConfidenceBar, Badge } from '@/components/ui';

interface Props { agency: Agency; onClose: () => void; }

export default function AgencyModal({ agency, onClose }: Props) {
  const [tab, setTab] = useState('overview');
  const [generating, setGenerating] = useState(false);
  const [outreach, setOutreach] = useState<{ subject?: string; body?: string; message?: string } | null>(null);

  const generateOutreach = async (type: string) => {
    setGenerating(true);
    try {
      const res = await fetch('/api/generate-outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agency: { companyName: agency.companyName, websiteUrl: agency.websiteUrl, city: agency.city, state: agency.state, opportunities: agency.opportunities },
          contact: agency.founders[0] || agency.decisionMakers[0],
          type,
          angle: agency.opportunities[0]?.type || 'digital marketing gap',
        }),
      });
      const data = await res.json();
      setOutreach(data);
    } catch {
      setOutreach({ body: `Hi ${agency.founders[0]?.name?.split(' ')[0] || 'there'},\n\nI was researching dental marketing agencies in ${agency.city} and found ${agency.companyName}.\n\nWe help agencies like yours fill key gaps in local SEO and Google visibility for dental clients.\n\nWould you be open to a 15-minute call?\n\nBest,\n[Your Name]\n\nP.S. Reply STOP to unsubscribe.`, subject: `Quick question about ${agency.companyName}'s local SEO strategy` });
    }
    setGenerating(false);
  };

  const tabs = ['overview', 'founders', 'hr', 'decision-makers', 'emails', 'opportunities', 'outreach'];

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: '#fff', borderRadius: 16, width: '100%', maxWidth: 760, maxHeight: '90vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 80px rgba(0,0,0,.2)' }}>
        {/* Header */}
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#FAFAFA' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: '#0091D1', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>
              {agency.companyName.split(' ').slice(0, 2).map(w => w[0]).join('')}
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>{agency.companyName}</div>
              <div style={{ fontSize: 12, color: '#0091D1' }}>{agency.websiteUrl}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 11, color: agency.outreachReady ? '#10B981' : '#9CA3AF', background: agency.outreachReady ? '#D1FAE5' : '#F3F4F6', padding: '4px 12px', borderRadius: 20, fontWeight: 600 }}>
              {agency.outreachReady ? '✓ Outreach Ready' : '— Not Ready'}
            </span>
            <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid #E5E7EB', background: '#fff', cursor: 'pointer', fontSize: 16, color: '#6B7280' }}>✕</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #E5E7EB', background: '#fff', overflowX: 'auto' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '10px 16px', border: 'none', background: 'none', cursor: 'pointer',
              fontSize: 12, fontFamily: 'Poppins', fontWeight: tab === t ? 600 : 400,
              color: tab === t ? '#0091D1' : '#6B7280',
              borderBottom: tab === t ? '2px solid #0091D1' : '2px solid transparent',
              textTransform: 'capitalize', whiteSpace: 'nowrap',
            }}>{t.replace('-', ' ')}</button>
          ))}
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
          {tab === 'overview' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                {[
                  ['Website', agency.websiteUrl],
                  ['Location', `${agency.address}, ${agency.city}, ${agency.state}, ${agency.country}`],
                  ['Phone', agency.phone],
                  ['WhatsApp', agency.whatsapp || '—'],
                  ['Employees', agency.employeeCount],
                  ['Tech Stack', agency.techStack],
                  ['Agency Type', agency.agencyType],
                  ['Data Source', agency.dataSource],
                  ['LinkedIn', agency.linkedinPage],
                  ['Facebook', agency.facebookPage || '—'],
                ].map(([k, v]) => (
                  <div key={k} style={{ background: '#F8FAFC', borderRadius: 8, padding: '10px 14px' }}>
                    <div style={{ fontSize: 10, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '.3px', marginBottom: 3 }}>{k}</div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: '#111827', wordBreak: 'break-all' }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: '#F8FAFC', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 8 }}>Services</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {agency.services.map(s => <Badge key={s} variant="blue">{s}</Badge>)}
                </div>
              </div>
            </div>
          )}

          {tab === 'founders' && (
            <div>
              {agency.founders.map((f, i) => (
                <div key={i} style={{ background: '#F8FAFC', borderRadius: 10, padding: 16, marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{f.name}</div>
                      <Badge variant="blue">{f.role}</Badge>
                    </div>
                    <ConfidenceBar value={f.confidence} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[
                      ['Verified Email', f.email],
                      ['Email Status', ''],
                      ['LinkedIn', f.linkedinUrl],
                      ['WhatsApp', f.whatsapp || '—'],
                      ['Phone', f.phone || '—'],
                      ['Source', f.sourceUrl],
                    ].map(([k, v]) => (
                      <div key={k} style={{ background: '#fff', borderRadius: 7, padding: '8px 12px' }}>
                        <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 2 }}>{k}</div>
                        {k === 'Email Status' ? <EmailBadge status={f.emailStatus} /> : <div style={{ fontSize: 12, fontWeight: 500, color: k === 'Verified Email' ? '#0091D1' : '#111827', wordBreak: 'break-all' }}>{v}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'hr' && (
            <div>
              {agency.hrContacts.map((h, i) => (
                <div key={i} style={{ background: '#F8FAFC', borderRadius: 10, padding: 16, marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{h.name}</div>
                      <Badge variant="green">{h.title}</Badge>
                    </div>
                    <ConfidenceBar value={h.confidence} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[['Email', h.email], ['LinkedIn', h.linkedinUrl], ['Phone', h.phone || '—']].map(([k, v]) => (
                      <div key={k} style={{ background: '#fff', borderRadius: 7, padding: '8px 12px' }}>
                        <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 2 }}>{k}</div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: '#111827' }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'decision-makers' && (
            <div>
              {agency.decisionMakers.map((d, i) => (
                <div key={i} style={{ background: '#F8FAFC', borderRadius: 10, padding: 16, marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{d.name}</div>
                      <div style={{ fontSize: 12, color: '#6B7280' }}>{d.title}</div>
                    </div>
                    <ConfidenceBar value={d.confidence} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[['Email', d.email], ['Status', ''], ['LinkedIn', d.linkedinUrl], ['WhatsApp', d.whatsapp || '—'], ['Phone', d.phone || '—'], ['Source', d.sourceUrl]].map(([k, v]) => (
                      <div key={k} style={{ background: '#fff', borderRadius: 7, padding: '8px 12px' }}>
                        <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 2 }}>{k}</div>
                        {k === 'Status' ? <EmailBadge status={d.emailStatus} /> : <div style={{ fontSize: 12, fontWeight: 500, color: '#111827', wordBreak: 'break-all' }}>{v}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'emails' && (
            <div>
              <div style={{ background: '#F8FAFC', borderRadius: 10, padding: 16, marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#111827', marginBottom: 10 }}>Email Verification Results</div>
                {[...agency.founders, ...agency.hrContacts, ...agency.decisionMakers].map((p, i) => (
                  <div key={i} style={{ background: '#fff', borderRadius: 8, padding: 12, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: '#0091D1' }}>{p.email}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <EmailBadge status={p.emailStatus} />
                      <span style={{ fontSize: 11, color: '#6B7280' }}>Conf: {p.confidence}%</span>
                    </div>
                  </div>
                ))}
              </div>
              {agency.spamCheck && (
                <div style={{ background: '#F8FAFC', borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 10 }}>Spam Check Results</div>
                  {[
                    ['SPF Record', agency.spamCheck.spf],
                    ['DKIM Record', agency.spamCheck.dkim],
                    ['DMARC Record', agency.spamCheck.dmarc],
                    ['Blacklisted', agency.spamCheck.blacklisted ? 'Yes ⚠' : 'No ✓'],
                    ['Domain Reputation', agency.spamCheck.domainReputation],
                    ['Sender Reputation', agency.spamCheck.senderReputation + '/100'],
                  ].map(([k, v]) => (
                    <div key={String(k)} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #E5E7EB', fontSize: 12 }}>
                      <span style={{ color: '#374151' }}>{k}</span>
                      <span style={{ fontWeight: 600, color: String(v).includes('pass') || String(v) === 'No ✓' || String(v) === 'good' ? '#10B981' : String(v).includes('fail') || String(v) === 'Yes ⚠' ? '#EF4444' : '#F59E0B' }}>{String(v).charAt(0).toUpperCase() + String(v).slice(1)}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>Overall Spam Risk</span>
                    <SpamBadge risk={agency.spamCheck.spamRisk} />
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'opportunities' && (
            <div>
              <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 16 }}>Detected growth opportunities for {agency.companyName}'s dental clients</div>
              {agency.opportunities.map((o, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: '#F8FAFC', borderRadius: 10, padding: 14, marginBottom: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0,
                    background: o.severity === 'high' ? '#FEE2E2' : o.severity === 'medium' ? '#FFEDD5' : '#FEF9C3',
                    color: o.severity === 'high' ? '#DC2626' : o.severity === 'medium' ? '#EA580C' : '#CA8A04',
                  }}>
                    {o.severity === 'high' ? '🔴' : o.severity === 'medium' ? '🟡' : '🟢'}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 3 }}>{o.type}</div>
                    <div style={{ fontSize: 12, color: '#6B7280' }}>{o.description}</div>
                  </div>
                  <Badge variant={o.severity === 'high' ? 'red' : o.severity === 'medium' ? 'orange' : 'blue'}>{o.severity}</Badge>
                </div>
              ))}
            </div>
          )}

          {tab === 'outreach' && (
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                {['cold-email', 'linkedin', 'whatsapp'].map(type => (
                  <button key={type} onClick={() => generateOutreach(type)} disabled={generating} style={{
                    background: '#0091D1', color: '#fff', border: 'none', padding: '8px 16px',
                    borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500
                  }}>
                    {generating ? '⟳ Generating...' : type === 'cold-email' ? '✉ Generate Cold Email' : type === 'linkedin' ? '🔗 LinkedIn Message' : '💬 WhatsApp Message'}
                  </button>
                ))}
              </div>
              {outreach && (
                <div>
                  {outreach.subject && (
                    <div style={{ marginBottom: 14 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', marginBottom: 6 }}>Subject Line</div>
                      <div style={{ background: '#EFF8FF', borderRadius: 8, padding: 12, fontSize: 13, fontWeight: 500, color: '#111827' }}>{outreach.subject}</div>
                    </div>
                  )}
                  {(outreach.body || outreach.message) && (
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', marginBottom: 6 }}>Message</div>
                      <div style={{ background: '#F8FAFC', borderRadius: 8, padding: 16, fontSize: 13, color: '#111827', lineHeight: 1.8, whiteSpace: 'pre-wrap', fontFamily: 'Poppins' }}>
                        {outreach.body || outreach.message}
                      </div>
                      <button onClick={() => {
                        navigator.clipboard?.writeText(outreach.body || outreach.message || '');
                      }} style={{ marginTop: 10, background: '#fff', color: '#0091D1', border: '1px solid #0091D1', padding: '6px 14px', borderRadius: 7, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins' }}>
                        📋 Copy to Clipboard
                      </button>
                    </div>
                  )}
                </div>
              )}
              {!outreach && !generating && (
                <div style={{ background: '#F8FAFC', borderRadius: 10, padding: 24, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>
                  Click a button above to generate personalized AI outreach copy
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
