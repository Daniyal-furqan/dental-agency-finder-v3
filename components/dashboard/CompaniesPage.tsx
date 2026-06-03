'use client';
import { useState, useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { TableWrap, CompanyAvatar, EmailBadge, ConfidenceBar, Badge, Btn, SearchInput } from '@/components/ui';
import { exportToCSV } from '@/lib/utils';
import AgencyModal from './AgencyModal';
import { Agency } from '@/types';

export default function CompaniesPage() {
  const { filteredAgencies, setSelectedAgency, selectedAgency } = useAppStore();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 50;

  const filtered = useMemo(() =>
    filteredAgencies.filter(a =>
      !search || a.companyName.toLowerCase().includes(search.toLowerCase()) ||
      a.city.toLowerCase().includes(search.toLowerCase()) ||
      a.state.toLowerCase().includes(search.toLowerCase()) ||
      a.websiteUrl.toLowerCase().includes(search.toLowerCase())
    ), [filteredAgencies, search]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  const doExport = () => {
    const rows = filteredAgencies.map(a => ({
      'Company Name': a.companyName,
      'Website': a.websiteUrl,
      'City': a.city,
      'State': a.state,
      'Country': a.country,
      'Phone': a.phone,
      'WhatsApp': a.whatsapp,
      'Employees': a.employeeCount,
      'Agency Type': a.agencyType,
      'Tech Stack': a.techStack,
      'LinkedIn': a.linkedinPage,
      'Founder Name': a.founders[0]?.name || '',
      'Founder Email': a.founders[0]?.email || '',
      'Founder Email Status': a.founders[0]?.emailStatus || '',
      'Founder LinkedIn': a.founders[0]?.linkedinUrl || '',
      'Founder WhatsApp': a.founders[0]?.whatsapp || '',
      'HR Name': a.hrContacts[0]?.name || '',
      'HR Email': a.hrContacts[0]?.email || '',
      'DM Name': a.decisionMakers[0]?.name || '',
      'DM Title': a.decisionMakers[0]?.title || '',
      'DM Email': a.decisionMakers[0]?.email || '',
      'Confidence': a.overallConfidence + '%',
      'Outreach Ready': a.outreachReady ? 'Yes' : 'No',
      'Data Source': a.dataSource,
    }));
    exportToCSV(rows, 'dental_agencies.csv');
  };

  return (
    <>
      {selectedAgency && <AgencyModal agency={selectedAgency} onClose={() => setSelectedAgency(null)} />}
      <TableWrap
        title={<>🏢 All Companies</>}
        count={filtered.length}
        actions={
          <>
            <SearchInput value={search} onChange={v => { setSearch(v); setPage(1); }} placeholder="Search companies..." />
            <button onClick={doExport} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>⇩ Export CSV</button>
          </>
        }
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Company', 'Location', 'Founder', 'Founder Email', 'Phone', 'Employees', 'Type', 'LinkedIn', 'Conf.', 'Ready'].map(h => (
                <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 && (
              <tr><td colSpan={10} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF', fontSize: 13 }}>No companies found. Run a search first.</td></tr>
            )}
            {paginated.map((a, i) => (
              <tr key={a.id} onClick={() => setSelectedAgency(a)} style={{ borderBottom: '1px solid #F9FAFB', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#F8FAFC')}
                onMouseLeave={e => (e.currentTarget.style.background = '')}>
                <td style={{ padding: '10px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <CompanyAvatar name={a.companyName} />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#111827' }}>{a.companyName}</div>
                      <div style={{ fontSize: 10, color: '#0091D1' }}>{a.websiteUrl.replace('https://', '')}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '10px 14px', fontSize: 11, color: '#374151', whiteSpace: 'nowrap' }}>{a.city}, {a.state}</td>
                <td style={{ padding: '10px 14px', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap' }}>{a.founders[0]?.name || '—'}</td>
                <td style={{ padding: '10px 14px' }}>
                  {a.founders[0] ? <EmailBadge status={a.founders[0].emailStatus} /> : '—'}
                </td>
                <td style={{ padding: '10px 14px', fontSize: 11, color: '#374151', whiteSpace: 'nowrap' }}>{a.phone}</td>
                <td style={{ padding: '10px 14px' }}>
                  <Badge variant="blue">{a.employeeCount}</Badge>
                </td>
                <td style={{ padding: '10px 14px' }}>
                  <Badge>{a.agencyType}</Badge>
                </td>
                <td style={{ padding: '10px 14px', fontSize: 11 }}>
                  {a.linkedinPage ? <a href="#" style={{ color: '#0A66C2' }} onClick={e => e.stopPropagation()}>View ↗</a> : '—'}
                </td>
                <td style={{ padding: '10px 14px', minWidth: 110 }}>
                  <ConfidenceBar value={a.overallConfidence} />
                </td>
                <td style={{ padding: '10px 14px', whiteSpace: 'nowrap' }}>
                  <span style={{ fontSize: 11, color: a.outreachReady ? '#10B981' : '#9CA3AF', fontWeight: 600 }}>
                    {a.outreachReady ? '✓ Ready' : '—'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ padding: '14px 20px', borderTop: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#FAFAFA' }}>
            <span style={{ fontSize: 12, color: '#6B7280' }}>
              Showing {((page - 1) * pageSize) + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length.toLocaleString()}
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '5px 12px', borderRadius: 6, border: '1px solid #E5E7EB', background: '#fff', cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins' }}>← Prev</button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                return (
                  <button key={p} onClick={() => setPage(p)} style={{ padding: '5px 10px', borderRadius: 6, border: '1px solid #E5E7EB', background: p === page ? '#0091D1' : '#fff', color: p === page ? '#fff' : '#374151', cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins', fontWeight: p === page ? 600 : 400 }}>{p}</button>
                );
              })}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '5px 12px', borderRadius: 6, border: '1px solid #E5E7EB', background: '#fff', cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins' }}>Next →</button>
            </div>
          </div>
        )}
      </TableWrap>
    </>
  );
}
