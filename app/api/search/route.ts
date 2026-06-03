import { NextRequest, NextResponse } from 'next/server';
import { searchSerpDev, searchSerpLocalPack, buildSearchQueries } from '@/lib/serp-fetcher';
import { searchPlaces, getPlaceDetails } from '@/lib/google-places';
import { fetchPageText, extractEmailsFromText, extractPhonesFromText, extractLinkedInFromText, extractSocialFromText, guessPageUrls, detectTechStack, isDecisionMakerEmail, isGenericEmail } from '@/lib/website-scraper';
import { extractWithClaude } from '@/lib/claude-extractor';
import { verifyEmail, checkSpamRisk } from '@/lib/email-verifier';
import { Agency, FounderData, HRContact, DecisionMaker, EmailStatus, SpamRisk } from '@/types';

const SERP_KEY = process.env.SERPAPI_KEY || '';
const PLACES_KEY = process.env.GOOGLE_PLACES_KEY || '';
const CLAUDE_KEY = process.env.ANTHROPIC_API_KEY || '';

// Send SSE progress events
function createSSEStream() {
  const encoder = new TextEncoder();
  let controller: ReadableStreamDefaultController;

  const stream = new ReadableStream({
    start(c) { controller = c; }
  });

  const send = (data: object) => {
    try {
      controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
    } catch {}
  };

  const close = () => { try { controller.close(); } catch {} };

  return { stream, send, close };
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { country = 'United States', state = '', city = '', zipCode = '', streaming = false } = body;

  // Build location string
  const locationParts = [city, state, country].filter(Boolean);
  const locationStr = locationParts.join(', ');

  if (streaming) {
    // SSE streaming response
    const { stream, send, close } = createSSEStream();

    (async () => {
      const agencies: Agency[] = [];
      const seenDomains = new Set<string>();

      try {
        // ─── STEP 1: Google Places search ───────────────────────
        send({ type: 'progress', source: 'Google Maps / Places', step: 1, total: 8 });

        const placeQueries = [
          `dental marketing agency ${city || state || country}`,
          `dental SEO agency ${city || state || country}`,
          `dental digital marketing ${city || state || country}`,
          `dental advertising agency ${city || state || country}`,
        ];

        const placeResults: any[] = [];
        for (const q of placeQueries.slice(0, PLACES_KEY ? 4 : 0)) {
          try {
            const results = await searchPlaces(q, locationStr, PLACES_KEY);
            placeResults.push(...results);
            await sleep(300);
          } catch {}
        }

        // Deduplicate and get details
        for (const place of placeResults.slice(0, 40)) {
          if (!place.website || seenDomains.has(getDomain(place.website))) continue;
          try {
            const details = PLACES_KEY ? await getPlaceDetails(place.placeId, PLACES_KEY) : null;
            const website = details?.website || place.website;
            if (!website) continue;
            const domain = getDomain(website);
            if (seenDomains.has(domain)) continue;
            seenDomains.add(domain);

            const agency = await buildAgency({
              name: details?.name || place.name,
              website,
              address: details?.address || place.address,
              city: details?.city || extractCity(place.address),
              state: details?.state || state,
              country: details?.country || country,
              phone: details?.phone || details?.internationalPhone || '',
              placeId: place.placeId,
              googleMapsUrl: place.googleMapsUrl,
              dataSource: 'Google Maps',
            });

            if (agency) {
              agencies.push(agency);
              send({ type: 'agency', agency, count: agencies.length });
            }
          } catch {}
        }

        // ─── STEP 2: SERP.dev organic search ────────────────────
        send({ type: 'progress', source: 'SERP.dev / Google Search', step: 2, total: 8 });

        const searchQueries = buildSearchQueries(country, state, city);
        const serpResults: any[] = [];

        for (const query of searchQueries.slice(0, SERP_KEY ? 8 : 0)) {
          try {
            const results = await searchSerpDev(query, SERP_KEY, 10);
            serpResults.push(...results);
            await sleep(400);
          } catch {}
        }

        // Process SERP results
        for (const result of serpResults) {
          const domain = getDomain(result.link);
          if (!domain || seenDomains.has(domain)) continue;
          if (!isDentalAgency(result.title, result.snippet)) continue;
          seenDomains.add(domain);

          try {
            const agency = await buildAgency({
              name: extractCompanyName(result.title),
              website: result.link,
              address: '',
              city: city || extractCityFromText(result.snippet),
              state: state,
              country: country,
              phone: '',
              dataSource: 'Google Search',
            });
            if (agency) {
              agencies.push(agency);
              send({ type: 'agency', agency, count: agencies.length });
            }
          } catch {}
        }

        // ─── STEP 3: Directory searches via SERP ─────────────────
        const directories = [
          { name: 'Clutch.co', query: `site:clutch.co dental marketing agency ${locationStr}` },
          { name: 'DesignRush', query: `site:designrush.com dental marketing agency ${locationStr}` },
          { name: 'UpCity', query: `site:upcity.com dental marketing ${locationStr}` },
          { name: 'BBB', query: `site:bbb.org dental marketing agency ${locationStr}` },
        ];

        for (const dir of directories) {
          send({ type: 'progress', source: dir.name, step: 4, total: 8 });
          if (!SERP_KEY) continue;
          try {
            const results = await searchSerpDev(dir.query, SERP_KEY, 10);
            for (const r of results) {
              // These are directory listing pages — extract linked agency websites
              const domain = getDomain(r.link);
              if (!domain || seenDomains.has(domain)) continue;
              // For directory pages, use title/snippet as agency data
              if (isDentalAgency(r.title, r.snippet)) {
                seenDomains.add(domain);
                const agency = await buildAgency({
                  name: extractCompanyName(r.title),
                  website: r.link,
                  address: '',
                  city: city,
                  state: state,
                  country: country,
                  phone: '',
                  dataSource: dir.name,
                });
                if (agency) {
                  agencies.push(agency);
                  send({ type: 'agency', agency, count: agencies.length });
                }
              }
            }
            await sleep(300);
          } catch {}
        }

        // ─── STEP 4: LinkedIn search via SERP ────────────────────
        send({ type: 'progress', source: 'LinkedIn Public Search', step: 6, total: 8 });
        if (SERP_KEY) {
          try {
            const liResults = await searchSerpDev(
              `site:linkedin.com/company dental marketing agency ${locationStr}`,
              SERP_KEY, 10
            );
            for (const r of liResults) {
              if (!r.link.includes('linkedin.com/company')) continue;
              const name = extractCompanyName(r.title.replace(' | LinkedIn', '').replace(' - LinkedIn', ''));
              // We'll add LinkedIn company data but need website - skip for now unless website in snippet
              const websiteMatch = r.snippet.match(/https?:\/\/([a-zA-Z0-9.\-]+)/);
              if (websiteMatch) {
                const domain = websiteMatch[1];
                if (!seenDomains.has(domain)) {
                  seenDomains.add(domain);
                  const agency = await buildAgency({
                    name,
                    website: `https://${domain}`,
                    address: '',
                    city: city,
                    state: state,
                    country: country,
                    phone: '',
                    dataSource: 'LinkedIn',
                    linkedinPage: r.link,
                  });
                  if (agency) {
                    agencies.push(agency);
                    send({ type: 'agency', agency, count: agencies.length });
                  }
                }
              }
            }
          } catch {}
        }

        // ─── STEP 5: Additional targeted searches ─────────────────
        send({ type: 'progress', source: 'Crunchbase / Press Search', step: 7, total: 8 });
        if (SERP_KEY) {
          const extraQueries = [
            `"dental marketing" agency founder ${locationStr} site:crunchbase.com`,
            `dental marketing agency ${locationStr} "about us" founder CEO`,
          ];
          for (const q of extraQueries) {
            try {
              const results = await searchSerpDev(q, SERP_KEY, 5);
              for (const r of results) {
                const domain = getDomain(r.link);
                if (!domain || seenDomains.has(domain)) continue;
                seenDomains.add(domain);
                const agency = await buildAgency({
                  name: extractCompanyName(r.title),
                  website: r.link,
                  address: '',
                  city: city,
                  state: state,
                  country: country,
                  phone: '',
                  dataSource: 'Crunchbase / Search',
                });
                if (agency) {
                  agencies.push(agency);
                  send({ type: 'agency', agency, count: agencies.length });
                }
              }
              await sleep(300);
            } catch {}
          }
        }

        send({ type: 'progress', source: 'Finalizing results', step: 8, total: 8 });
        send({ type: 'done', total: agencies.length, agencies });

      } catch (err) {
        send({ type: 'error', message: String(err) });
      } finally {
        close();
      }
    })();

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  }

  // Non-streaming fallback
  return NextResponse.json({ success: false, error: 'Use streaming=true' }, { status: 400 });
}

// ─── Helper: Build a full Agency object from raw data ──────────────────────
async function buildAgency(raw: {
  name: string;
  website: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  phone?: string;
  placeId?: string;
  googleMapsUrl?: string;
  dataSource?: string;
  linkedinPage?: string;
}): Promise<Agency | null> {
  if (!raw.website || !raw.name || raw.name.length < 3) return null;

  const website = raw.website.startsWith('http') ? raw.website : `https://${raw.website}`;
  const domain = getDomain(website);
  if (!domain) return null;

  // Fetch pages
  const pages = guessPageUrls(website);
  const [homeText, aboutText, teamText, contactText] = await Promise.all([
    fetchPageText(website),
    fetchPageText(pages.about),
    fetchPageText(pages.team),
    fetchPageText(pages.contact),
  ]);

  const allText = [homeText, aboutText, teamText, contactText].join(' ');

  // Detect tech
  const techStack = detectTechStack(homeText);

  // Extract raw emails (exclude generic)
  const rawEmails = extractEmailsFromText(allText);
  const businessEmails = rawEmails.filter(e => isDecisionMakerEmail(e) && e.includes(domain.split('.')[0]));

  // Extract phones
  const phones = extractPhonesFromText(allText);
  const phone = raw.phone || phones[0] || '';

  // Extract LinkedIn
  const linkedinData = extractLinkedInFromText(allText);
  const social = extractSocialFromText(allText);

  // Claude AI extraction
  let claudeData = null;
  if (CLAUDE_KEY && allText.length > 100) {
    claudeData = await extractWithClaude(allText, raw.name, website, CLAUDE_KEY);
  }

  // Build founders from Claude data or raw email heuristics
  const founders: FounderData[] = [];
  const hrContacts: HRContact[] = [];
  const decisionMakers: DecisionMaker[] = [];
  const opportunities = [];

  if (claudeData) {
    // Use Claude-extracted data
    for (const f of claudeData.founders || []) {
      if (!f.name) continue;
      const emailV = f.email ? await verifyEmail(f.email) : null;
      founders.push({
        name: f.name,
        role: (f.role as any) || 'Founder',
        email: f.email || '',
        emailStatus: emailV?.status || 'unknown',
        linkedinUrl: f.linkedin || linkedinData.people[0] || '',
        whatsapp: '',
        phone: f.phone || '',
        sourceUrl: pages.about,
        confidence: f.confidence || 75,
      });
    }
    for (const h of claudeData.hrContacts || []) {
      if (!h.name) continue;
      const emailV = h.email ? await verifyEmail(h.email) : null;
      hrContacts.push({
        name: h.name,
        title: h.title || 'HR Manager',
        email: h.email || '',
        emailStatus: emailV?.status || 'unknown',
        linkedinUrl: h.linkedin || '',
        phone: h.phone || '',
        sourceUrl: pages.team,
        confidence: h.confidence || 65,
      });
    }
    for (const d of claudeData.decisionMakers || []) {
      if (!d.name) continue;
      const emailV = d.email ? await verifyEmail(d.email) : null;
      decisionMakers.push({
        name: d.name,
        title: d.title || '',
        roleType: d.roleType || 'Decision Maker',
        email: d.email || '',
        emailStatus: emailV?.status || 'unknown',
        linkedinUrl: d.linkedin || '',
        whatsapp: '',
        phone: d.phone || '',
        sourceUrl: pages.team,
        confidence: d.confidence || 65,
      });
    }
    opportunities.push(...(claudeData.opportunities || []));
  }

  // If no founders found, try to guess from business emails
  if (founders.length === 0 && businessEmails.length > 0) {
    for (const email of businessEmails.slice(0, 3)) {
      const emailV = await verifyEmail(email);
      if (emailV.status === 'invalid') continue;
      founders.push({
        name: guessNameFromEmail(email),
        role: 'Owner',
        email,
        emailStatus: emailV.status,
        linkedinUrl: '',
        whatsapp: '',
        phone: '',
        sourceUrl: website,
        confidence: 60,
      });
    }
  }

  // If still no founders, return null (no value without contacts)
  if (founders.length === 0 && decisionMakers.length === 0) {
    // Still include company, just with empty contacts
  }

  // Default opportunities if none found
  if (opportunities.length === 0) {
    const defaultOpps = [
      { type: 'Verify SEO Strategy', severity: 'medium' as const, description: 'Review local SEO implementation for dental clients' },
      { type: 'Check GBP Optimization', severity: 'medium' as const, description: 'Google Business Profile may need attention' },
    ];
    opportunities.push(...defaultOpps);
  }

  // Spam check on primary domain
  let spamCheck = undefined;
  const primaryEmail = founders[0]?.email || decisionMakers[0]?.email || '';
  if (primaryEmail && domain) {
    try {
      const spam = await checkSpamRisk(domain);
      const spamRisk: SpamRisk = spam.spf === 'pass' && spam.dmarc === 'pass' ? 'safe'
        : spam.spf === 'pass' ? 'medium' : 'high';
      spamCheck = { email: primaryEmail, ...spam, spamRisk };
    } catch {}
  }

  const overallConf = Math.round(
    ([...founders, ...hrContacts, ...decisionMakers].reduce((s, p) => s + p.confidence, 0) /
      Math.max([...founders, ...hrContacts, ...decisionMakers].length, 1))
  ) || 55;

  const bestEmailStatus = founders[0]?.emailStatus || decisionMakers[0]?.emailStatus || 'unknown';
  const outreachReady = bestEmailStatus === 'valid' && (spamCheck?.spamRisk === 'safe' || !spamCheck) && overallConf >= 65;

  // Address parsing
  const addrParts = (raw.address || '').split(',').map(s => s.trim());
  const city = raw.city || addrParts[1] || '';
  const state = raw.state || (addrParts[2] || '').split(' ')[0] || '';

  return {
    id: `${domain}-${Date.now()}`,
    companyName: raw.name,
    websiteUrl: website,
    linkedinPage: raw.linkedinPage || linkedinData.company || '',
    facebookPage: social.facebook || '',
    instagramPage: social.instagram || '',
    address: raw.address || '',
    city,
    state,
    country: raw.country || 'United States',
    phone,
    whatsapp: '',
    contactPageUrl: pages.contact,
    aboutPageUrl: pages.about,
    teamPageUrl: pages.team,
    employeeCount: claudeData?.employeeCount || '1-50',
    techStack,
    agencyType: claudeData?.agencyType || 'Dental Marketing',
    services: claudeData?.services || ['Dental Marketing'],
    founders,
    hrContacts,
    decisionMakers,
    whatsappNumbers: [],
    spamCheck,
    opportunities,
    overallConfidence: overallConf,
    dataSource: raw.dataSource || 'Web Search',
    scrapedAt: new Date().toISOString(),
    outreachReady,
  };
}

// ─── Utils ────────────────────────────────────────────────────────────────
function getDomain(url: string): string {
  try {
    return new URL(url.startsWith('http') ? url : `https://${url}`).hostname.replace('www.', '');
  } catch { return ''; }
}

function extractCompanyName(title: string): string {
  return title
    .replace(/\s*[\|\-–—]\s*.+$/, '')
    .replace(/\s*(LLC|Inc\.|Ltd\.|Corp\.?)\s*/gi, '')
    .trim()
    .slice(0, 60);
}

function isDentalAgency(title: string, snippet: string): boolean {
  const text = (title + ' ' + snippet).toLowerCase();
  const dentalKeywords = ['dental', 'dentist', 'orthodontic', 'implant', 'smile', 'oral'];
  const agencyKeywords = ['marketing', 'agency', 'seo', 'digital', 'advertising', 'branding', 'media'];
  return dentalKeywords.some(k => text.includes(k)) && agencyKeywords.some(k => text.includes(k));
}

function extractCity(address: string): string {
  const parts = address.split(',');
  return parts.length >= 2 ? parts[parts.length - 3]?.trim() || '' : '';
}

function extractCityFromText(text: string): string {
  const match = text.match(/in ([A-Z][a-z]+(?: [A-Z][a-z]+)?),/);
  return match ? match[1] : '';
}

function guessNameFromEmail(email: string): string {
  const prefix = email.split('@')[0];
  const parts = prefix.replace(/[._\-]/g, ' ').split(' ');
  return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}

function sleep(ms: number) { return new Promise(r => setTimeout(r, ms)); }
