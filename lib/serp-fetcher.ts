// Real SERP.dev API fetcher for dental marketing agencies

export interface SerpResult {
  title: string;
  link: string;
  snippet: string;
  displayLink: string;
}

export interface SerpLocalResult {
  title: string;
  address: string;
  phone: string;
  website: string;
  rating: number;
  reviews: number;
  placeId: string;
  type: string;
}

// Search Google via SERP.dev for dental marketing agencies
export async function searchSerpDev(query: string, apiKey: string, num: number = 10): Promise<SerpResult[]> {
  const params = new URLSearchParams({
    api_key: apiKey,
    q: query,
    num: String(num),
    gl: 'us',
    hl: 'en',
  });

  const res = await fetch(`https://serpapi.com/search.json?${params.toString()}`);
  if (!res.ok) throw new Error(`SERP API error: ${res.status}`);
  const data = await res.json();

  const organic = data.organic_results || [];
  return organic.map((r: any) => ({
    title: r.title || '',
    link: r.link || '',
    snippet: r.snippet || '',
    displayLink: r.displayed_link || r.link || '',
  }));
}

// Search Google Maps / Local Pack via SERP.dev
export async function searchSerpLocalPack(query: string, location: string, apiKey: string): Promise<SerpLocalResult[]> {
  const params = new URLSearchParams({
    api_key: apiKey,
    q: query,
    location: location,
    num: '20',
    gl: 'us',
    hl: 'en',
  });

  const res = await fetch(`https://serpapi.com/search.json?${params.toString()}`);
  if (!res.ok) throw new Error(`SERP local error: ${res.status}`);
  const data = await res.json();

  const local = data.local_results || [];
  return local.map((r: any) => ({
    title: r.title || '',
    address: r.address || '',
    phone: r.phone || '',
    website: r.website || '',
    rating: r.rating || 0,
    reviews: r.reviews || 0,
    placeId: r.place_id || '',
    type: r.type || '',
  }));
}

// Build search queries for a given location
export function buildSearchQueries(country: string, state: string, city: string): string[] {
  const location = city ? `${city} ${state}` : state ? `${state} ${country}` : country;
  const queries = [
    `dental marketing agency ${location}`,
    `dental SEO agency ${location}`,
    `dental digital marketing company ${location}`,
    `dental advertising agency ${location}`,
    `dental PPC agency ${location}`,
    `dental social media marketing ${location}`,
    `dental web design agency ${location}`,
    `dental reputation management ${location}`,
    `site:clutch.co dental marketing agency ${location}`,
    `site:designrush.com dental marketing ${location}`,
    `site:upcity.com dental marketing agency ${location}`,
    `dental marketing agency near ${location}`,
    `best dental marketing companies ${location}`,
    `dental practice marketing agency ${location}`,
    `dental growth marketing ${location}`,
  ];
  return queries;
}
