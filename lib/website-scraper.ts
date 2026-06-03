// Scrape company websites for founder/team/contact data

export interface ScrapedContact {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  sourceUrl: string;
  sourceType: 'about' | 'team' | 'contact' | 'homepage' | 'footer';
}

export interface ScrapedCompanyData {
  description: string;
  emails: string[];
  phones: string[];
  linkedinCompany: string;
  facebookPage: string;
  instagramPage: string;
  twitterPage: string;
  teamMembers: ScrapedContact[];
  services: string[];
  technologies: string[];
  contactPageUrl: string;
  aboutPageUrl: string;
  teamPageUrl: string;
}

const BLOCKED_EMAIL_PREFIXES = [
  'info', 'hello', 'support', 'contact', 'admin', 'sales',
  'team', 'noreply', 'no-reply', 'webmaster', 'office', 'enquiries',
  'enquiry', 'mail', 'email', 'help', 'billing', 'general',
];

export function isGenericEmail(email: string): boolean {
  const prefix = email.split('@')[0].toLowerCase();
  return BLOCKED_EMAIL_PREFIXES.some(b => prefix === b || prefix.startsWith(b + '.'));
}

export function isDecisionMakerEmail(email: string): boolean {
  return !isGenericEmail(email) && email.includes('@') && !email.includes('example.com');
}

export function extractEmailsFromText(text: string): string[] {
  const emailRegex = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g;
  const found = text.match(emailRegex) || [];
  return [...new Set(found)].filter(e =>
    !e.includes('example.com') &&
    !e.includes('domain.com') &&
    !e.includes('email.com') &&
    e.length < 80
  );
}

export function extractPhonesFromText(text: string): string[] {
  const phoneRegex = /(\+?1?\s?)?(\(?\d{3}\)?[\s.\-]?\d{3}[\s.\-]?\d{4})/g;
  const found = text.match(phoneRegex) || [];
  return [...new Set(found)].slice(0, 5);
}

export function extractLinkedInFromText(text: string): { company: string; people: string[] } {
  const companyRegex = /linkedin\.com\/company\/([a-zA-Z0-9\-_]+)/g;
  const personRegex = /linkedin\.com\/in\/([a-zA-Z0-9\-_.]+)/g;

  const companies: string[] = [];
  const people: string[] = [];
  let m;

  while ((m = companyRegex.exec(text)) !== null) companies.push(`linkedin.com/company/${m[1]}`);
  while ((m = personRegex.exec(text)) !== null) people.push(`linkedin.com/in/${m[1]}`);

  return { company: companies[0] || '', people: [...new Set(people)] };
}

export function extractSocialFromText(text: string) {
  const fbMatch = text.match(/facebook\.com\/([a-zA-Z0-9.\-_]+)/);
  const igMatch = text.match(/instagram\.com\/([a-zA-Z0-9.\-_]+)/);
  const twMatch = text.match(/twitter\.com\/([a-zA-Z0-9.\-_]+)/);
  return {
    facebook: fbMatch ? `https://facebook.com/${fbMatch[1]}` : '',
    instagram: igMatch ? `https://instagram.com/${igMatch[1]}` : '',
    twitter: twMatch ? `https://twitter.com/${twMatch[1]}` : '',
  };
}

// Try to fetch a page (with timeout)
export async function fetchPageText(url: string, timeoutMs = 8000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; DentalAgencyFinder/1.0)',
        'Accept': 'text/html,application/xhtml+xml',
      },
    });
    clearTimeout(timer);
    if (!res.ok) return '';
    const html = await res.text();
    // Strip HTML tags for text extraction
    return html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  } catch {
    clearTimeout(timer);
    return '';
  }
}

// Guess common page URLs
export function guessPageUrls(baseUrl: string): { about: string; team: string; contact: string } {
  const base = baseUrl.replace(/\/$/, '');
  return {
    about: `${base}/about`,
    team: `${base}/team`,
    contact: `${base}/contact`,
  };
}

// Detect tech stack from HTML
export function detectTechStack(html: string): string {
  if (html.includes('wp-content') || html.includes('wordpress')) return 'WordPress';
  if (html.includes('webflow.io') || html.includes('data-wf-')) return 'Webflow';
  if (html.includes('hubspot') || html.includes('hs-scripts')) return 'HubSpot';
  if (html.includes('squarespace.com') || html.includes('sqsp')) return 'Squarespace';
  if (html.includes('wix.com') || html.includes('wixsite')) return 'Wix';
  if (html.includes('shopify')) return 'Shopify';
  if (html.includes('next.js') || html.includes('__NEXT_DATA__')) return 'Next.js';
  if (html.includes('react')) return 'React';
  if (html.includes('duda')) return 'Duda';
  return 'Custom';
}
