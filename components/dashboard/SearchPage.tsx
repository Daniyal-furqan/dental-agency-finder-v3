'use client';
import { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { getCountries, getStatesForCountry, getCitiesForState } from '@/lib/location-data';

const SOURCE_LABELS = [
  'Google Maps / Places',
  'SERP.dev / Google Search',
  'Clutch.co',
  'DesignRush',
  'UpCity',
  'BBB',
  'LinkedIn Public Search',
  'Crunchbase / Press Search',
  'Finalizing results',
];

export default function SearchPage() {
  const {
    searchFilters, setSearchFilters, setAgencies, setFilteredAgencies,
    isSearching, setIsSearching, searchProgress, setSearchProgress,
    currentSource, setCurrentSource, completedSources, addCompletedSource,
    resetSearch, agencies, setActiveTab,
  } = useAppStore();

  const [states, setStates] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [foundCount, setFoundCount] = useState(0);
  const [error, setError] = useState('');
  const abortRef = useRef<(() => void) | null>(null);

  // API key status — checked from server
  const [keyStatus, setKeyStatus] = useState<{ serpapi: boolean; googlePlaces: boolean; anthropic: boolean; allReady: boolean } | null>(null);

  useEffect(() => {
    fetch('/api/status')
      .then(r => r.json())
      .then(d => setKeyStatus(d))
      .catch(() => setKeyStatus({ serpapi: false, googlePlaces: false, anthropic: false, allReady: false }));
  }, []);

  useEffect(() => {
    setStates(getStatesForCountry(searchFilters.country));
    setSearchFilters({ state: '', city: '' });
    setCities([]);
  }, [searchFilters.country]);

  useEffect(() => {
    if (searchFilters.state) {
      setCities(getCitiesForState(searchFilters.country, searchFilters.state));
      setSearchFilters({ city: '' });
    } else setCities([]);
  }, [searchFilters.state]);

  const handleSearch = async () => {
    setIsSearching(true);
    resetSearch();
    setFoundCount(0);
    setError('');
    const liveAgencies: any[] = [];

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          country: searchFilters.country,
          state: searchFilters.state,
          city: searchFilters.city,
          zipCode: searchFilters.zipCode,
          streaming: true,
        }),
      });

      if (!res.ok || !res.body) throw new Error('Search request failed');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      abortRef.current = () => reader.cancel();

      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const ev = JSON.parse(line.slice(6));
            if (ev.type === 'progress') {
              setCurrentSource(ev.source);
              setSearchProgress(Math.round((ev.step / ev.total) * 100));
              addCompletedSource(ev.source);
            } else if (ev.type === 'agency') {
              liveAgencies.push(ev.agency);
              setFoundCount(ev.count);
              setAgencies([...liveAgencies]);
              setFilteredAgencies([...liveAgencies]);
            } else if (ev.type === 'done') {
              setAgencies(ev.agencies || liveAgencies);
              setFilteredAgencies(ev.agencies || liveAgencies);
              setFoundCount(ev.total);
            } else if (ev.type === 'error') {
              setError(ev.message);
            }
          } catch {}
        }
      }
    } catch (e: any) {
      setError(e.message || 'Search failed');
    } finally {
      setIsSearching(false);
    }
  };

  const inp: React.CSSProperties = {
    padding: '9px 12px', border: '1px solid #E5E7EB', borderRadius: 8,
    fontSize: 13, fontFamily: 'Poppins,sans-serif', color: '#111827',
    background: '#fff', width: '100%', outline: 'none',
  };
  const lbl: React.CSSProperties = {
    fontSize: 11, fontWeight: 600, color: '#6B7280',
    textTransform: 'uppercase', letterSpacing: '.3px', marginBottom: 5, display: 'block',
  };

  return (
    <div>
      {/* API Key Status Banner — only show if keys missing */}
      {keyStatus && !keyStatus.allReady && (
        <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 10, padding: '12px 16px', marginBottom: 16, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <span style={{ fontSize: 16, flexShrink: 0 }}>⚙️</span>
          <div style={{ fontSize: 12, color: '#92400E' }}>
            <strong>API Keys missing on server:</strong>
            <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
              <span style={{ padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: keyStatus.serpapi ? '#D1FAE5' : '#FEE2E2', color: keyStatus.serpapi ? '#065F46' : '#991B1B' }}>
                {keyStatus.serpapi ? '✓' : '✗'} SERPAPI_KEY
              </span>
              <span style={{ padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: keyStatus.googlePlaces ? '#D1FAE5' : '#FEE2E2', color: keyStatus.googlePlaces ? '#065F46' : '#991B1B' }}>
                {keyStatus.googlePlaces ? '✓' : '✗'} GOOGLE_PLACES_KEY
              </span>
              <span style={{ padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: keyStatus.anthropic ? '#D1FAE5' : '#FEE2E2', color: keyStatus.anthropic ? '#065F46' : '#991B1B' }}>
                {keyStatus.anthropic ? '✓' : '✗'} ANTHROPIC_API_KEY
              </span>
            </div>
            <div style={{ marginTop: 6, fontSize: 11 }}>Vercel → dental-agency-finder → Settings → Environment Variables → Add missing keys → Redeploy</div>
          </div>
        </div>
      )}

      {/* All keys ready banner */}
      {keyStatus && keyStatus.allReady && (
        <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: 10, padding: '10px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 15 }}>✅</span>
          <span style={{ fontSize: 12, color: '#166534', fontWeight: 600 }}>All API keys connected — Ready to fetch real live data</span>
        </div>
      )}

      {/* Filters */}
      <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: 24, marginBottom: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 20 }}>⌕ Search Dental Marketing Agencies — Real Live Data</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 14 }}>
          <div>
            <label style={lbl}>Country *</label>
            <select style={inp} value={searchFilters.country} onChange={e => setSearchFilters({ country: e.target.value })}>
              {getCountries().map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>State / Province</label>
            <select style={inp} value={searchFilters.state} onChange={e => setSearchFilters({ state: e.target.value })}>
              <option value="">All States</option>
              {states.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>City</label>
            <select style={inp} value={searchFilters.city} onChange={e => setSearchFilters({ city: e.target.value })} disabled={!searchFilters.state}>
              <option value="">All Cities</option>
              {cities.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>Zip Code</label>
            <input style={inp} placeholder="e.g. 78701" value={searchFilters.zipCode} onChange={e => setSearchFilters({ zipCode: e.target.value })} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 14 }}>
          <div>
            <label style={lbl}>Search Radius</label>
            <select style={inp} value={searchFilters.radius} onChange={e => setSearchFilters({ radius: e.target.value })}>
              <option value="10">10 miles</option>
              <option value="25">25 miles</option>
              <option value="50">50 miles</option>
              <option value="100">100 miles</option>
              <option value="national">Nationwide</option>
            </select>
          </div>
          <div>
            <label style={lbl}>Agency Type</label>
            <select style={inp} value={searchFilters.agencyType} onChange={e => setSearchFilters({ agencyType: e.target.value })}>
              <option value="">All Types</option>
              <option>Full Service</option><option>SEO Specialist</option>
              <option>PPC / Ads</option><option>Social Media</option>
              <option>Web Design</option><option>Local SEO</option>
            </select>
          </div>
          <div>
            <label style={lbl}>Service Type</label>
            <select style={inp}>
              <option value="">All Services</option>
              <option>Dental SEO</option><option>Google Ads</option>
              <option>Social Media Ads</option><option>Content Marketing</option>
            </select>
          </div>
          <div>
            <label style={lbl}>Employee Count</label>
            <select style={inp}>
              <option value="">Any Size</option>
              <option>1-10</option><option>11-50</option><option>51-200</option><option>200+</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={handleSearch}
            disabled={isSearching}
            style={{
              background: isSearching ? '#93C5FD' : '#0091D1', color: '#fff', border: 'none',
              padding: '11px 28px', borderRadius: 8,
              cursor: isSearching ? 'not-allowed' : 'pointer',
              fontSize: 14, fontFamily: 'Poppins,sans-serif', fontWeight: 700,
            }}
          >
            {isSearching ? `⟳ Searching... ${foundCount} found` : '⌕ Find Real Dental Agencies'}
          </button>

          {isSearching && (
            <button
              onClick={() => { abortRef.current?.(); setIsSearching(false); }}
              style={{ background: '#FEE2E2', color: '#991B1B', border: '1px solid #FECACA', padding: '10px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontFamily: 'Poppins,sans-serif' }}
            >
              ✕ Stop
            </button>
          )}

          {!isSearching && agencies.length > 0 && (
            <span style={{ marginLeft: 'auto', fontSize: 13, color: '#10B981', fontWeight: 700 }}>
              ✓ {agencies.length} agencies found —{' '}
              <span style={{ cursor: 'pointer', color: '#0091D1', textDecoration: 'underline' }} onClick={() => setActiveTab('companies')}>
                View All →
              </span>
            </span>
          )}
        </div>

        {error && (
          <div style={{ marginTop: 10, padding: '10px 14px', background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 8, fontSize: 12, color: '#991B1B' }}>
            ⚠ {error}
          </div>
        )}
      </div>

      {/* Progress */}
      {isSearching && (
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>🔍 {currentSource || 'Initializing...'}</div>
              <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>
                Searching: {[searchFilters.city, searchFilters.state, searchFilters.country].filter(Boolean).join(', ')}
              </div>
            </div>
            <span style={{ background: '#EFF8FF', color: '#0091D1', fontSize: 13, padding: '5px 14px', borderRadius: 20, fontWeight: 700 }}>
              {foundCount} found
            </span>
          </div>
          <div style={{ background: '#F3F4F6', borderRadius: 20, height: 8, overflow: 'hidden', marginBottom: 14 }}>
            <div style={{ width: `${searchProgress}%`, height: '100%', background: 'linear-gradient(90deg,#0091D1,#06B6D4)', borderRadius: 20, transition: 'width .4s ease' }} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {completedSources.map(s => (
              <span key={s} style={{ background: '#D1FAE5', color: '#065F46', fontSize: 10, padding: '3px 10px', borderRadius: 20, fontWeight: 600 }}>✓ {s}</span>
            ))}
          </div>
        </div>
      )}

      {/* Live results preview */}
      {agencies.length > 0 && (
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid #E5E7EB', background: '#FAFAFA', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>
              🏢 Live Results{' '}
              <span style={{ background: '#EFF8FF', color: '#0091D1', fontSize: 11, padding: '2px 9px', borderRadius: 20, marginLeft: 6 }}>{agencies.length}</span>
            </div>
            <button onClick={() => setActiveTab('companies')} style={{ background: '#0091D1', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Poppins,sans-serif', fontWeight: 600 }}>
              View All →
            </button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Company', 'Location', 'Website', 'Founder', 'Email', 'Source'].map(h => (
                    <th key={h} style={{ padding: '9px 14px', fontSize: 10, fontWeight: 600, color: '#9CA3AF', textAlign: 'left', background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {agencies.slice(0, 15).map((a) => (
                  <tr key={a.id} style={{ borderBottom: '1px solid #F9FAFB' }}>
                    <td style={{ padding: '10px 14px', fontWeight: 600, fontSize: 12 }}>{a.companyName}</td>
                    <td style={{ padding: '10px 14px', fontSize: 11, color: '#6B7280' }}>{[a.city, a.state].filter(Boolean).join(', ') || '—'}</td>
                    <td style={{ padding: '10px 14px', fontSize: 11 }}>
                      <a href={a.websiteUrl} target="_blank" rel="noreferrer" style={{ color: '#0091D1' }}>
                        {a.websiteUrl.replace('https://', '').slice(0, 28)}
                      </a>
                    </td>
                    <td style={{ padding: '10px 14px', fontSize: 12 }}>{a.founders[0]?.name || '—'}</td>
                    <td style={{ padding: '10px 14px', fontSize: 11, color: '#10B981' }}>{a.founders[0]?.email || '—'}</td>
                    <td style={{ padding: '10px 14px' }}>
                      <span style={{ background: '#EFF8FF', color: '#0091D1', fontSize: 10, padding: '2px 8px', borderRadius: 20 }}>{a.dataSource}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Source info when no results */}
      {!isSearching && agencies.length === 0 && (
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#111827', marginBottom: 12 }}>📡 Real Data Sources</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {['Google Maps (Places API)', 'Google Search (SERP.dev)', 'Clutch.co', 'DesignRush', 'UpCity', 'BBB', 'LinkedIn Public', 'Crunchbase', 'Company About Pages', 'Team Pages', 'Contact Pages', 'Footer Links', 'Claude AI Extraction'].map(s => (
              <span key={s} style={{ background: '#EFF8FF', color: '#0369A1', fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 500 }}>✓ {s}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
