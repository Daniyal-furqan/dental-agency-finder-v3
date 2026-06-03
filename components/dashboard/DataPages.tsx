'use client';
import { useState, useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { TableWrap, EmailBadge, SpamBadge, ConfidenceBar, Badge, SearchInput, CompanyAvatar, StatCard } from '@/components/ui';
import { exportToCSV } from '@/lib/utils';

// ---- FOUNDERS PAGE ----
export function FoundersPage() {
  const { filteredAgencies } = useAppStore();
  const [search, setSearch] = useState('');
  const allFounders = useMemo(() =>
    filteredAgencies.flatMap(a => a.founders.map(f => ({ ...f, companyName: a.companyName, websiteUrl: a.websiteUrl }))),
    [filteredAgencies]);
  const filtered = allFounders.filter(f => !search || f.name.toLowerCase().includes(search.toLowerCase()) || f.companyName.toLowerCase().includes(search.toLowerCase()));

  return (
    <TableWrap title="★ Founders & Owners" count={filtered.length}
      actions={
        <>
          <SearchInput value={search} onChange={setSearch} placeholder="Search founders..." />
          <button onClick={() => exportToCSV(filtered.map(f => ({ Name: f.name, Role: f.role, Company: f.companyName, Email: f.email, 'Email Status': f.emailStatus, LinkedIn: f.linkedinUrl, WhatsApp: f.whatsapp || '', Phone: f.phone || '', 'Source URL': f.sourceUrl, Confidence: f.confidence + '%' })), 'founders.csv')} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500 }}>⇩ Export</button>
        </>
      }>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>{['Name', 'Role', 'Company', 'Verified Email', 'Email Status', 'LinkedIn', 'WhatsApp', 'Confidence'].map(h => (
            <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {filtered.length === 0 && <tr><td colSpan={8} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No founders found. Run a search first.</td></tr>}
          {filtered.map((f, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #F9FAFB' }}>
              <td style={{ padding: '10px 14px', fontWeight: 600, fontSize: 12 }}>{f.name}</td>
              <td style={{ padding: '10px 14px' }}><Badge variant="blue">{f.role}</Badge></td>
              <td style={{ padding: '10px 14px', fontSize: 12 }}>{f.companyName}</td>
              <td style={{ padding: '10px 14px', fontSize: 12, color: '#0091D1' }}>{f.email}</td>
              <td style={{ padding: '10px 14px' }}><EmailBadge status={f.emailStatus} /></td>
              <td style={{ padding: '10px 14px', fontSize: 11 }}>{f.linkedinUrl ? <a href="#" style={{ color: '#0A66C2' }}>View ↗</a> : '—'}</td>
              <td style={{ padding: '10px 14px', fontSize: 12, color: f.whatsapp ? '#25D366' : '#9CA3AF' }}>{f.whatsapp || '—'}</td>
              <td style={{ padding: '10px 14px', minWidth: 110 }}><ConfidenceBar value={f.confidence} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  );
}

// ---- HR CONTACTS PAGE ----
export function HRPage() {
  const { filteredAgencies } = useAppStore();
  const [search, setSearch] = useState('');
  const allHR = useMemo(() =>
    filteredAgencies.flatMap(a => a.hrContacts.map(h => ({ ...h, companyName: a.companyName }))),
    [filteredAgencies]);
  const filtered = allHR.filter(h => !search || h.name.toLowerCase().includes(search.toLowerCase()) || h.companyName.toLowerCase().includes(search.toLowerCase()));

  return (
    <TableWrap title="⚇ HR Contacts" count={filtered.length}
      actions={
        <>
          <SearchInput value={search} onChange={setSearch} placeholder="Search HR..." />
          <button onClick={() => exportToCSV(filtered.map(h => ({ Name: h.name, Title: h.title, Company: h.companyName, Email: h.email, 'Email Status': h.emailStatus, LinkedIn: h.linkedinUrl, Phone: h.phone || '', Confidence: h.confidence + '%' })), 'hr_contacts.csv')} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500 }}>⇩ Export</button>
        </>
      }>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>{['Name', 'Title', 'Company', 'Verified Email', 'Email Status', 'LinkedIn', 'Phone', 'Confidence'].map(h => (
            <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {filtered.length === 0 && <tr><td colSpan={8} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No HR contacts found. Run a search first.</td></tr>}
          {filtered.map((h, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #F9FAFB' }}>
              <td style={{ padding: '10px 14px', fontWeight: 600, fontSize: 12 }}>{h.name}</td>
              <td style={{ padding: '10px 14px' }}><Badge variant="green">{h.title}</Badge></td>
              <td style={{ padding: '10px 14px', fontSize: 12 }}>{h.companyName}</td>
              <td style={{ padding: '10px 14px', fontSize: 12, color: '#0091D1' }}>{h.email}</td>
              <td style={{ padding: '10px 14px' }}><EmailBadge status={h.emailStatus} /></td>
              <td style={{ padding: '10px 14px', fontSize: 11 }}>{h.linkedinUrl ? <a href="#" style={{ color: '#0A66C2' }}>View ↗</a> : '—'}</td>
              <td style={{ padding: '10px 14px', fontSize: 12 }}>{h.phone || '—'}</td>
              <td style={{ padding: '10px 14px', minWidth: 110 }}><ConfidenceBar value={h.confidence} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  );
}

// ---- DECISION MAKERS PAGE ----
export function DecisionMakersPage() {
  const { filteredAgencies } = useAppStore();
  const [search, setSearch] = useState('');
  const allDM = useMemo(() =>
    filteredAgencies.flatMap(a => a.decisionMakers.map(d => ({ ...d, companyName: a.companyName }))),
    [filteredAgencies]);
  const filtered = allDM.filter(d => !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.companyName.toLowerCase().includes(search.toLowerCase()));

  return (
    <TableWrap title="◈ Decision Makers" count={filtered.length}
      actions={
        <>
          <SearchInput value={search} onChange={setSearch} placeholder="Search decision makers..." />
          <button onClick={() => exportToCSV(filtered.map(d => ({ Name: d.name, Title: d.title, 'Role Type': d.roleType, Company: d.companyName, Email: d.email, 'Email Status': d.emailStatus, LinkedIn: d.linkedinUrl, WhatsApp: d.whatsapp || '', Phone: d.phone || '', Confidence: d.confidence + '%' })), 'decision_makers.csv')} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500 }}>⇩ Export</button>
        </>
      }>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>{['Name', 'Job Title', 'Role Type', 'Company', 'Verified Email', 'Status', 'LinkedIn', 'WhatsApp', 'Confidence'].map(h => (
            <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {filtered.length === 0 && <tr><td colSpan={9} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No decision makers found. Run a search first.</td></tr>}
          {filtered.map((d, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #F9FAFB' }}>
              <td style={{ padding: '10px 14px', fontWeight: 600, fontSize: 12 }}>{d.name}</td>
              <td style={{ padding: '10px 14px', fontSize: 12 }}>{d.title}</td>
              <td style={{ padding: '10px 14px' }}><Badge variant="orange">{d.roleType}</Badge></td>
              <td style={{ padding: '10px 14px', fontSize: 12 }}>{d.companyName}</td>
              <td style={{ padding: '10px 14px', fontSize: 12, color: '#0091D1' }}>{d.email}</td>
              <td style={{ padding: '10px 14px' }}><EmailBadge status={d.emailStatus} /></td>
              <td style={{ padding: '10px 14px', fontSize: 11 }}>{d.linkedinUrl ? <a href="#" style={{ color: '#0A66C2' }}>View ↗</a> : '—'}</td>
              <td style={{ padding: '10px 14px', fontSize: 12, color: d.whatsapp ? '#25D366' : '#9CA3AF' }}>{d.whatsapp || '—'}</td>
              <td style={{ padding: '10px 14px', minWidth: 110 }}><ConfidenceBar value={d.confidence} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  );
}

// ---- VERIFIED EMAILS PAGE ----
export function EmailsPage() {
  const { filteredAgencies } = useAppStore();
  const [search, setSearch] = useState('');
  const allEmails = useMemo(() => {
    const emails: { email: string; person: string; company: string; role: string; emailStatus: string; confidence: number }[] = [];
    filteredAgencies.forEach(a => {
      a.founders.forEach(f => { if (f.emailStatus !== 'invalid') emails.push({ email: f.email, person: f.name, company: a.companyName, role: f.role, emailStatus: f.emailStatus, confidence: f.confidence }); });
      a.hrContacts.forEach(h => { if (h.emailStatus !== 'invalid') emails.push({ email: h.email, person: h.name, company: a.companyName, role: h.title, emailStatus: h.emailStatus, confidence: h.confidence }); });
      a.decisionMakers.forEach(d => { if (d.emailStatus !== 'invalid') emails.push({ email: d.email, person: d.name, company: a.companyName, role: d.title, emailStatus: d.emailStatus, confidence: d.confidence }); });
    });
    return emails;
  }, [filteredAgencies]);

  const filtered = allEmails.filter(e => !search || e.email.toLowerCase().includes(search.toLowerCase()) || e.person.toLowerCase().includes(search.toLowerCase()));
  const validCount = allEmails.filter(e => e.emailStatus === 'valid').length;

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
        <StatCard label="Total Emails" value={allEmails.length} color="#0091D1" />
        <StatCard label="Valid" value={validCount} sub={allEmails.length > 0 ? `${Math.round(validCount / allEmails.length * 100)}% rate` : '—'} subUp color="#10B981" />
        <StatCard label="Risky" value={allEmails.filter(e => e.emailStatus === 'risky').length} color="#F59E0B" />
        <StatCard label="Catch-All" value={allEmails.filter(e => e.emailStatus === 'catch-all').length} color="#8B5CF6" />
      </div>
      <TableWrap title="✉ Verified Emails" count={filtered.length}
        actions={
          <>
            <SearchInput value={search} onChange={setSearch} placeholder="Search emails..." />
            <button onClick={() => exportToCSV(filtered.map(e => ({ Email: e.email, Person: e.person, Company: e.company, Role: e.role, Status: e.emailStatus, Confidence: e.confidence + '%' })), 'verified_emails.csv')} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500 }}>⇩ Export</button>
          </>
        }>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>{['Email Address', 'Person', 'Company', 'Role', 'Status', 'Confidence'].map(h => (
              <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {filtered.length === 0 && <tr><td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No emails found.</td></tr>}
            {filtered.map((e, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #F9FAFB' }}>
                <td style={{ padding: '10px 14px', fontSize: 12, color: '#0091D1', fontWeight: 500 }}>{e.email}</td>
                <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600 }}>{e.person}</td>
                <td style={{ padding: '10px 14px', fontSize: 12 }}>{e.company}</td>
                <td style={{ padding: '10px 14px' }}><Badge variant="blue">{e.role}</Badge></td>
                <td style={{ padding: '10px 14px' }}><EmailBadge status={e.emailStatus as any} /></td>
                <td style={{ padding: '10px 14px', minWidth: 110 }}><ConfidenceBar value={e.confidence} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>
    </div>
  );
}

// ---- WHATSAPP PAGE ----
export function WhatsAppPage() {
  const { filteredAgencies } = useAppStore();
  const allWA = useMemo(() =>
    filteredAgencies.flatMap(a => a.whatsappNumbers.map(w => ({ ...w, companyName: a.companyName }))),
    [filteredAgencies]);

  return (
    <TableWrap title="◉ WhatsApp Numbers" count={allWA.length}
      actions={<button onClick={() => exportToCSV(allWA.map(w => ({ Number: w.number, Person: w.person, Company: w.companyName, Type: w.isPersonal ? 'Personal' : 'Business', Source: w.sourceUrl, Confidence: w.confidence + '%' })), 'whatsapp_numbers.csv')} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500 }}>⇩ Export</button>}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>{['WhatsApp Number', 'Person', 'Company', 'Type', 'Source URL', 'Confidence'].map(h => (
            <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {allWA.length === 0 && <tr><td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No WhatsApp numbers found. Run a search first.</td></tr>}
          {allWA.map((w, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #F9FAFB' }}>
              <td style={{ padding: '10px 14px', fontSize: 13, fontWeight: 700, color: '#25D366' }}>{w.number}</td>
              <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600 }}>{w.person}</td>
              <td style={{ padding: '10px 14px', fontSize: 12 }}>{w.companyName}</td>
              <td style={{ padding: '10px 14px' }}><Badge variant={w.isPersonal ? 'blue' : 'green'}>{w.isPersonal ? 'Personal' : 'Business'}</Badge></td>
              <td style={{ padding: '10px 14px', fontSize: 11, color: '#0091D1' }}>{w.sourceUrl}</td>
              <td style={{ padding: '10px 14px', minWidth: 110 }}><ConfidenceBar value={w.confidence} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  );
}

// ---- LINKEDIN PAGE ----
export function LinkedInPage() {
  const { filteredAgencies } = useAppStore();
  const allLinkedIn = useMemo(() => {
    const profiles: { name: string; role: string; company: string; url: string; type: string }[] = [];
    filteredAgencies.forEach(a => {
      if (a.linkedinPage) profiles.push({ name: a.companyName, role: '—', company: a.companyName, url: a.linkedinPage, type: 'Company Page' });
      a.founders.forEach(f => { if (f.linkedinUrl) profiles.push({ name: f.name, role: f.role, company: a.companyName, url: f.linkedinUrl, type: 'Person' }); });
      a.hrContacts.forEach(h => { if (h.linkedinUrl) profiles.push({ name: h.name, role: h.title, company: a.companyName, url: h.linkedinUrl, type: 'Person' }); });
      a.decisionMakers.forEach(d => { if (d.linkedinUrl) profiles.push({ name: d.name, role: d.title, company: a.companyName, url: d.linkedinUrl, type: 'Person' }); });
    });
    return profiles;
  }, [filteredAgencies]);

  return (
    <TableWrap title="⊕ LinkedIn Profiles" count={allLinkedIn.length}
      actions={<button onClick={() => exportToCSV(allLinkedIn.map(l => ({ Name: l.name, Role: l.role, Company: l.company, 'LinkedIn URL': l.url, Type: l.type })), 'linkedin_profiles.csv')} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500 }}>⇩ Export</button>}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>{['Name', 'Role', 'Company', 'LinkedIn URL', 'Profile Type'].map(h => (
            <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {allLinkedIn.length === 0 && <tr><td colSpan={5} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No LinkedIn profiles found. Run a search first.</td></tr>}
          {allLinkedIn.map((l, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #F9FAFB' }}>
              <td style={{ padding: '10px 14px', fontWeight: 600, fontSize: 12 }}>{l.name}</td>
              <td style={{ padding: '10px 14px', fontSize: 12 }}>{l.role}</td>
              <td style={{ padding: '10px 14px', fontSize: 12 }}>{l.company}</td>
              <td style={{ padding: '10px 14px', fontSize: 11 }}><a href="#" style={{ color: '#0A66C2' }}>{l.url}</a></td>
              <td style={{ padding: '10px 14px' }}><Badge variant={l.type === 'Company Page' ? 'purple' : 'blue'}>{l.type}</Badge></td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  );
}

// ---- SPAM RISK PAGE ----
export function SpamPage() {
  const { filteredAgencies } = useAppStore();
  const withSpam = filteredAgencies.filter(a => a.spamCheck);
  const safe = withSpam.filter(a => a.spamCheck?.spamRisk === 'safe').length;
  const medium = withSpam.filter(a => a.spamCheck?.spamRisk === 'medium').length;
  const high = withSpam.filter(a => a.spamCheck?.spamRisk === 'high').length;
  const doNotSend = withSpam.filter(a => a.spamCheck?.spamRisk === 'do-not-send').length;

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
        <StatCard label="Safe to Send" value={safe} color="#10B981" />
        <StatCard label="Medium Risk" value={medium} color="#F59E0B" />
        <StatCard label="High Risk" value={high} color="#EF4444" />
        <StatCard label="Do Not Send" value={doNotSend} color="#6B7280" />
      </div>
      <TableWrap title="⛨ Spam Risk Checker" count={withSpam.length}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>{['Company', 'Email', 'SPF', 'DKIM', 'DMARC', 'Blacklist', 'Domain Rep', 'Score', 'Spam Risk'].map(h => (
              <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {withSpam.length === 0 && <tr><td colSpan={9} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No data. Run a search first.</td></tr>}
            {withSpam.map((a, i) => {
              const s = a.spamCheck!;
              const passColor = '#10B981', failColor = '#EF4444', noneColor = '#F59E0B';
              const statusColor = (v: string) => v === 'pass' || v === 'good' ? passColor : v === 'fail' || v === 'poor' ? failColor : noneColor;
              return (
                <tr key={i} style={{ borderBottom: '1px solid #F9FAFB' }}>
                  <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600 }}>{a.companyName}</td>
                  <td style={{ padding: '10px 14px', fontSize: 11, color: '#0091D1' }}>{s.email}</td>
                  <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600, color: statusColor(s.spf) }}>{s.spf.toUpperCase()}</td>
                  <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600, color: statusColor(s.dkim) }}>{s.dkim.toUpperCase()}</td>
                  <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600, color: statusColor(s.dmarc) }}>{s.dmarc.toUpperCase()}</td>
                  <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600, color: s.blacklisted ? failColor : passColor }}>{s.blacklisted ? 'Listed ⚠' : 'Clean ✓'}</td>
                  <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600, color: statusColor(s.domainReputation) }}>{s.domainReputation.charAt(0).toUpperCase() + s.domainReputation.slice(1)}</td>
                  <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600, color: s.senderReputation >= 70 ? passColor : s.senderReputation >= 40 ? noneColor : failColor }}>{s.senderReputation}/100</td>
                  <td style={{ padding: '10px 14px' }}><SpamBadge risk={s.spamRisk} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableWrap>
    </div>
  );
}

// ---- OUTREACH READY LEADS PAGE ----
export function LeadsPage() {
  const { filteredAgencies, setSelectedAgency } = useAppStore();
  const [search, setSearch] = useState('');
  const leads = useMemo(() =>
    filteredAgencies.filter(a => a.outreachReady)
      .filter(a => !search || a.companyName.toLowerCase().includes(search.toLowerCase()) || (a.founders[0]?.name || '').toLowerCase().includes(search.toLowerCase())),
    [filteredAgencies, search]);

  const totalEmails = filteredAgencies.length;
  const readyPct = totalEmails > 0 ? Math.round(leads.length / totalEmails * 100) : 0;

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 20 }}>
        <StatCard label="Outreach Ready" value={leads.length} sub={`${readyPct}% of all found`} subUp color="#10B981" />
        <StatCard label="Daily Send Limit" value={50} sub="Safe cap per day" color="#FF7A10" />
        <StatCard label="Est. Responses" value={Math.round(leads.length * 0.12)} sub="~12% response rate" subUp color="#0091D1" />
      </div>
      <TableWrap title="↗ Outreach Ready Leads" count={leads.length}
        actions={
          <>
            <SearchInput value={search} onChange={setSearch} placeholder="Search leads..." />
            <button onClick={() => exportToCSV(leads.map(a => ({
              'Company': a.companyName, 'Website': a.websiteUrl, 'City': a.city, 'State': a.state,
              'Founder Name': a.founders[0]?.name || '', 'Founder Email': a.founders[0]?.email || '',
              'Founder LinkedIn': a.founders[0]?.linkedinUrl || '', 'Founder WhatsApp': a.founders[0]?.whatsapp || '',
              'Spam Risk': a.spamCheck?.spamRisk || '', 'Confidence': a.overallConfidence + '%',
              'Opportunities': a.opportunities.map(o => o.type).join('; '),
            })), 'outreach_leads.csv')} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500 }}>⇩ Export All</button>
          </>
        }>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>{['Contact', 'Role', 'Company', 'Email', 'Spam Risk', 'LinkedIn', 'Opportunities', 'Conf.', 'Action'].map(h => (
              <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {leads.length === 0 && <tr><td colSpan={9} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No outreach-ready leads found. Run a search first.</td></tr>}
            {leads.map((a, i) => (
              <tr key={a.id} style={{ borderBottom: '1px solid #F9FAFB' }}>
                <td style={{ padding: '10px 14px', fontWeight: 600, fontSize: 12 }}>{a.founders[0]?.name || a.decisionMakers[0]?.name || '—'}</td>
                <td style={{ padding: '10px 14px' }}><Badge variant="blue">{a.founders[0]?.role || a.decisionMakers[0]?.title || '—'}</Badge></td>
                <td style={{ padding: '10px 14px', fontSize: 12 }}>{a.companyName}</td>
                <td style={{ padding: '10px 14px', fontSize: 12, color: '#0091D1' }}>{a.founders[0]?.email || '—'}</td>
                <td style={{ padding: '10px 14px' }}>{a.spamCheck ? <SpamBadge risk={a.spamCheck.spamRisk} /> : '—'}</td>
                <td style={{ padding: '10px 14px', fontSize: 11 }}>{a.founders[0]?.linkedinUrl ? <a href="#" style={{ color: '#0A66C2' }}>View ↗</a> : '—'}</td>
                <td style={{ padding: '10px 14px', fontSize: 11, color: '#FF7A10', maxWidth: 200 }}>{a.opportunities[0]?.type || '—'}</td>
                <td style={{ padding: '10px 14px', minWidth: 100 }}><ConfidenceBar value={a.overallConfidence} /></td>
                <td style={{ padding: '10px 14px' }}>
                  <button onClick={() => setSelectedAgency(a)} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 11, fontFamily: 'Poppins', fontWeight: 500 }}>✍ Craft</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>
    </div>
  );
}

// ---- EXPORT PAGE ----
export function ExportPage() {
  const { filteredAgencies } = useAppStore();
  const [selected, setSelected] = useState('CSV');
  const [done, setDone] = useState(false);

  const exportCols = [
    'Company Name', 'Website', 'City', 'State', 'Country', 'Phone', 'WhatsApp',
    'Founder Name', 'Founder Email', 'Founder Email Status', 'Founder LinkedIn', 'Founder WhatsApp',
    'HR Name', 'HR Email', 'HR LinkedIn',
    'DM Name', 'DM Title', 'DM Email', 'DM LinkedIn', 'DM WhatsApp',
    'Confidence Score', 'Spam Risk', 'Outreach Ready', 'Data Source',
  ];

  const doExport = () => {
    const rows = filteredAgencies.map(a => ({
      'Company Name': a.companyName,
      'Website': a.websiteUrl,
      'City': a.city,
      'State': a.state,
      'Country': a.country,
      'Phone': a.phone,
      'WhatsApp': a.whatsapp || '',
      'Founder Name': a.founders[0]?.name || '',
      'Founder Email': a.founders[0]?.email || '',
      'Founder Email Status': a.founders[0]?.emailStatus || '',
      'Founder LinkedIn': a.founders[0]?.linkedinUrl || '',
      'Founder WhatsApp': a.founders[0]?.whatsapp || '',
      'HR Name': a.hrContacts[0]?.name || '',
      'HR Email': a.hrContacts[0]?.email || '',
      'HR LinkedIn': a.hrContacts[0]?.linkedinUrl || '',
      'DM Name': a.decisionMakers[0]?.name || '',
      'DM Title': a.decisionMakers[0]?.title || '',
      'DM Email': a.decisionMakers[0]?.email || '',
      'DM LinkedIn': a.decisionMakers[0]?.linkedinUrl || '',
      'DM WhatsApp': a.decisionMakers[0]?.whatsapp || '',
      'Confidence Score': a.overallConfidence + '%',
      'Spam Risk': a.spamCheck?.spamRisk || '',
      'Outreach Ready': a.outreachReady ? 'Yes' : 'No',
      'Data Source': a.dataSource,
    }));
    exportToCSV(rows, `dental_agencies_${Date.now()}.csv`);
    setDone(true);
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <div>
      <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: 24, marginBottom: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 20 }}>⇩ Export Options</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
          {['CSV', 'Excel (.xlsx)', 'Google Sheets'].map(type => (
            <div key={type} onClick={() => setSelected(type)} style={{
              border: `1.5px solid ${selected === type ? '#0091D1' : '#E5E7EB'}`,
              background: selected === type ? '#EFF8FF' : '#fff',
              borderRadius: 12, padding: 20, textAlign: 'center', cursor: 'pointer', transition: 'all .15s'
            }}>
              <div style={{ fontSize: 26, marginBottom: 8 }}>{type === 'CSV' ? '📄' : type.includes('Excel') ? '📊' : '📋'}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: selected === type ? '#0091D1' : '#111827' }}>{type}</div>
              <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 3 }}>{type === 'CSV' ? 'Universal format' : type.includes('Excel') ? 'Multi-tab spreadsheet' : 'Direct to Drive'}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '.3px', marginBottom: 12 }}>Export Columns ({exportCols.length})</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {exportCols.map(col => (
            <label key={col} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, cursor: 'pointer', background: '#F3F4F6', padding: '5px 12px', borderRadius: 6 }}>
              <input type="checkbox" defaultChecked style={{ accentColor: '#0091D1' }} /> {col}
            </label>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button onClick={doExport} style={{
            background: done ? '#10B981' : '#0091D1', color: '#fff', border: 'none',
            padding: '10px 24px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontFamily: 'Poppins', fontWeight: 600
          }}>
            {done ? '✓ Exported!' : `⇩ Export ${filteredAgencies.length.toLocaleString()} Agencies`}
          </button>
          <span style={{ fontSize: 12, color: '#6B7280' }}>Format: {selected}</span>
        </div>
      </div>

      <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 14 }}>📦 Export Summary</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            ['Companies', filteredAgencies.length],
            ['Founders', filteredAgencies.flatMap(a => a.founders).length],
            ['HR Contacts', filteredAgencies.flatMap(a => a.hrContacts).length],
            ['Decision Makers', filteredAgencies.flatMap(a => a.decisionMakers).length],
            ['Valid Emails', filteredAgencies.flatMap(a => [...a.founders, ...a.hrContacts, ...a.decisionMakers]).filter(p => p.emailStatus === 'valid').length],
            ['WhatsApp Numbers', filteredAgencies.flatMap(a => a.whatsappNumbers).length],
            ['LinkedIn Profiles', filteredAgencies.flatMap(a => [...a.founders]).filter(f => f.linkedinUrl).length],
            ['Outreach Ready', filteredAgencies.filter(a => a.outreachReady).length],
          ].map(([label, value]) => (
            <div key={String(label)} style={{ background: '#F8FAFC', borderRadius: 8, padding: '10px 14px' }}>
              <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>{Number(value).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- SETTINGS PAGE ----
export function SettingsPage() {
  const [toggles, setToggles] = useState({ spf: true, dkim: true, dmarc: true, blockGeneric: true, blockHighRisk: true, unsubscribe: true });
  const toggle = (k: keyof typeof toggles) => setToggles(p => ({ ...p, [k]: !p[k] }));

  const Toggle = ({ k }: { k: keyof typeof toggles }) => (
    <div onClick={() => toggle(k)} style={{ width: 42, height: 24, background: toggles[k] ? '#0091D1' : '#D1D5DB', borderRadius: 20, position: 'relative', cursor: 'pointer', transition: 'background .2s', flexShrink: 0 }}>
      <div style={{ width: 18, height: 18, background: '#fff', borderRadius: '50%', position: 'absolute', top: 3, left: toggles[k] ? 21 : 3, transition: 'left .2s' }} />
    </div>
  );

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: 20, marginBottom: 16 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid #E5E7EB' }}>{title}</div>
      {children}
    </div>
  );

  const Row = ({ label, sub, right }: { label: string; sub?: string; right: React.ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #F9FAFB' }}>
      <div><div style={{ fontSize: 13, fontWeight: 500, color: '#111827' }}>{label}</div>{sub && <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{sub}</div>}</div>
      {right}
    </div>
  );

  return (
    <div>
      <Section title="🔑 API Integrations">
        {[
          ['Google Custom Search API', 'Agency discovery across the web', 'Connected'],
          ['Google Places API', 'Location-based agency lookup', 'Connected'],
          ['Email Verification API', 'Deliverability & MX record checking', 'Trial — Upgrade'],
          ['OpenAI / Claude API', 'AI matching, scoring & outreach copy', 'Connected'],
        ].map(([label, sub, status]) => (
          <Row key={String(label)} label={String(label)} sub={String(sub)} right={
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Badge variant={status === 'Connected' ? 'green' : 'orange'}>{status}</Badge>
              <button style={{ background: '#fff', border: '1px solid #E5E7EB', padding: '4px 10px', borderRadius: 6, cursor: 'pointer', fontSize: 11, fontFamily: 'Poppins' }}>Edit Key</button>
            </div>
          } />
        ))}
      </Section>

      <Section title="📧 Outreach Safety Settings">
        <Row label="Daily Email Sending Limit" sub="Maximum safe send cap per day" right={<input defaultValue={50} style={{ width: 70, padding: '5px 10px', border: '1px solid #E5E7EB', borderRadius: 6, fontSize: 13, fontFamily: 'Poppins', textAlign: 'center' }} />} />
        <Row label="Require SPF Before Sending" sub="Block send if SPF record missing" right={<Toggle k="spf" />} />
        <Row label="Require DKIM Before Sending" sub="Block send if DKIM not set up" right={<Toggle k="dkim" />} />
        <Row label="Require DMARC Before Sending" sub="Enforce DMARC policy check" right={<Toggle k="dmarc" />} />
        <Row label="Auto-block Generic Emails" sub="Filter info@, hello@, support@, contact@, admin@, sales@" right={<Toggle k="blockGeneric" />} />
        <Row label="Block High Spam Risk Leads" sub="Never allow high-risk sending" right={<Toggle k="blockHighRisk" />} />
        <Row label="Require Unsubscribe Line" sub="All emails must include opt-out" right={<Toggle k="unsubscribe" />} />
      </Section>

      <Section title="🚫 Blocked Generic Prefixes">
        <div style={{ marginBottom: 10, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['info@', 'hello@', 'support@', 'contact@', 'admin@', 'sales@', 'team@', 'noreply@', 'webmaster@'].map(e => (
            <span key={e} style={{ background: '#FEE2E2', color: '#991B1B', fontSize: 11, padding: '4px 12px', borderRadius: 20, fontWeight: 500 }}>{e} ✕</span>
          ))}
          <button style={{ background: '#EFF8FF', color: '#0091D1', fontSize: 11, padding: '4px 12px', borderRadius: 20, fontWeight: 500, border: 'none', cursor: 'pointer', fontFamily: 'Poppins' }}>+ Add Prefix</button>
        </div>
      </Section>
    </div>
  );
}
