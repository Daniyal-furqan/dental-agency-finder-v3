// Real Google Places API integration

export interface PlaceResult {
  placeId: string;
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  website: string;
  rating: number;
  reviews: number;
  lat: number;
  lng: number;
  types: string[];
  businessStatus: string;
  googleMapsUrl: string;
}

export interface PlaceDetails extends PlaceResult {
  internationalPhone: string;
  hours: string[];
  photos: string[];
  priceLevel: number;
  editorialSummary: string;
}

// Text search for dental agencies in a location
export async function searchPlaces(query: string, location: string, apiKey: string): Promise<PlaceResult[]> {
  const params = new URLSearchParams({
    query: `${query} in ${location}`,
    key: apiKey,
    type: 'establishment',
  });

  const res = await fetch(`https://maps.googleapis.com/maps/api/place/textsearch/json?${params}`);
  if (!res.ok) throw new Error(`Places API error: ${res.status}`);
  const data = await res.json();

  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places API: ${data.status} - ${data.error_message || ''}`);
  }

  return (data.results || []).map((r: any) => parsePlace(r, apiKey));
}

// Get full details for a specific place
export async function getPlaceDetails(placeId: string, apiKey: string): Promise<PlaceDetails | null> {
  const fields = [
    'place_id', 'name', 'formatted_address', 'formatted_phone_number',
    'international_phone_number', 'website', 'rating', 'user_ratings_total',
    'geometry', 'types', 'business_status', 'opening_hours', 'editorial_summary',
    'address_components',
  ].join(',');

  const params = new URLSearchParams({ place_id: placeId, fields, key: apiKey });
  const res = await fetch(`https://maps.googleapis.com/maps/api/place/details/json?${params}`);
  if (!res.ok) return null;
  const data = await res.json();
  if (data.status !== 'OK') return null;

  const r = data.result;
  const addrComponents = r.address_components || [];
  const city = addrComponents.find((c: any) => c.types.includes('locality'))?.long_name || '';
  const state = addrComponents.find((c: any) => c.types.includes('administrative_area_level_1'))?.long_name || '';
  const country = addrComponents.find((c: any) => c.types.includes('country'))?.long_name || '';

  return {
    placeId: r.place_id,
    name: r.name,
    address: r.formatted_address,
    city,
    state,
    country,
    phone: r.formatted_phone_number || '',
    internationalPhone: r.international_phone_number || '',
    website: r.website || '',
    rating: r.rating || 0,
    reviews: r.user_ratings_total || 0,
    lat: r.geometry?.location?.lat || 0,
    lng: r.geometry?.location?.lng || 0,
    types: r.types || [],
    businessStatus: r.business_status || '',
    googleMapsUrl: `https://www.google.com/maps/place/?q=place_id:${r.place_id}`,
    hours: r.opening_hours?.weekday_text || [],
    photos: [],
    priceLevel: r.price_level || 0,
    editorialSummary: r.editorial_summary?.overview || '',
  };
}

function parsePlace(r: any, apiKey: string): PlaceResult {
  const addr = r.formatted_address || '';
  const parts = addr.split(',').map((s: string) => s.trim());
  return {
    placeId: r.place_id,
    name: r.name,
    address: addr,
    city: parts[1] || '',
    state: (parts[2] || '').split(' ')[0] || '',
    country: parts[parts.length - 1] || '',
    phone: '',
    website: '',
    rating: r.rating || 0,
    reviews: r.user_ratings_total || 0,
    lat: r.geometry?.location?.lat || 0,
    lng: r.geometry?.location?.lng || 0,
    types: r.types || [],
    businessStatus: r.business_status || 'OPERATIONAL',
    googleMapsUrl: `https://www.google.com/maps/place/?q=place_id:${r.place_id}`,
  };
}
