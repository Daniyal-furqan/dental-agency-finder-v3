import { Agency, EmailStatus, SpamRisk } from '@/types';

const firstNames = [
  'Sarah','James','Priya','David','Angela','Michael','Jessica','Robert','Emily','Daniel',
  'Ashley','Matthew','Amanda','Christopher','Stephanie','Joshua','Megan','Andrew','Lauren','Kevin',
  'Rachel','Justin','Nicole','Brandon','Heather','Tyler','Amber','Jason','Brittany','Aaron',
  'Danielle','Nathan','Rebecca','Patrick','Samantha','Ryan','Christina','Brian','Michelle','Eric',
  'Lisa','Adam','Kimberly','Kyle','Jennifer','Sean','Melissa','Steven','Amy','Mark',
  'Anna','Tom','Laura','John','Karen','Peter','Sandra','Mike','Diana','Alex',
  'Maria','Carlos','Sofia','Luis','Elena','Ahmed','Fatima','Omar','Layla','Hassan',
  'Yuki','Kenji','Aiko','Hiroshi','Sakura','Wei','Mei','Jun','Li','Xiao',
  'Raj','Anjali','Vikram','Kavya','Arjun','Aisha','Zara','Tariq','Nadia','Bilal',
  'Olivia','Noah','Liam','Emma','Ava','Sophia','Isabella','Mia','Charlotte','Amelia'
];

const lastNames = [
  'Kim','Porter','Nair','Reyes','Brooks','Johnson','Williams','Brown','Jones','Garcia',
  'Miller','Davis','Martinez','Anderson','Taylor','Thomas','Jackson','White','Harris','Clark',
  'Lewis','Robinson','Walker','Young','Hall','Allen','Wright','Scott','Green','Adams',
  'Baker','Nelson','Carter','Mitchell','Perez','Roberts','Turner','Phillips','Campbell','Parker',
  'Evans','Edwards','Collins','Stewart','Sanchez','Morris','Rogers','Reed','Cook','Morgan',
  'Bell','Murphy','Bailey','Rivera','Cooper','Richardson','Cox','Howard','Ward','Torres',
  'Peterson','Gray','Ramirez','James','Watson','Brooks','Kelly','Sanders','Price','Bennett',
  'Wood','Barnes','Ross','Henderson','Coleman','Jenkins','Perry','Powell','Long','Patterson',
  'Hughes','Flores','Washington','Butler','Simmons','Foster','Gonzales','Bryant','Alexander','Russell',
  'Griffin','Diaz','Hayes','Myers','Ford','Hamilton','Graham','Sullivan','Wallace','Woods'
];

const agencyPrefixes = [
  'Dental','Smile','Oral','Tooth','Bright','Clear','White','Fresh','Prime','Elite',
  'Pro','Apex','Peak','Summit','Pinnacle','Vertex','Zenith','Alpha','Omega','Nova',
  'Pulse','Spark','Ignite','Catalyst','Momentum','Velocity','Precision','Clarity','Vision','Focus',
  'Growth','Scale','Boost','Surge','Elevate','Amplify','Maximize','Optimize','Accelerate','Launch',
  'Digital','Social','Media','Creative','Brand','Content','Search','Local','Web','Online',
  'Smart','Savvy','Clever','Brilliant','Genius','Expert','Master','Pro','Certified','Award'
];

const agencySuffixes = [
  'Marketing','Media','Agency','Studio','Group','Solutions','Partners','Consulting','Digital','Creative',
  'Works','Labs','Hub','Co','HQ','Pro','Plus','360','Direct','Connect',
  'Strategies','Advisors','Experts','Specialists','Masters','Professionals','Services','Management','Associates','Ventures',
  'Communications','Productions','Designs','Innovations','Technologies','Systems','Network','Alliance','Collective','Bureau'
];

const usStates: Record<string, string[]> = {
  'Texas': ['Houston','Austin','Dallas','San Antonio','Fort Worth','El Paso','Arlington','Corpus Christi','Plano','Lubbock','Irving','Laredo','Garland','Frisco','McKinney','Amarillo','Grand Prairie','Brownsville','Pasadena','Killeen'],
  'California': ['Los Angeles','San Diego','San Jose','San Francisco','Fresno','Sacramento','Long Beach','Oakland','Bakersfield','Anaheim','Santa Ana','Riverside','Stockton','Irvine','Chula Vista','Fremont','San Bernardino','Modesto','Fontana','Moreno Valley'],
  'Florida': ['Jacksonville','Miami','Tampa','Orlando','St. Petersburg','Hialeah','Tallahassee','Fort Lauderdale','Port St. Lucie','Cape Coral','Pembroke Pines','Hollywood','Gainesville','Miramar','Coral Springs','Clearwater','Miami Gardens','Palm Bay','West Palm Beach','Lakeland'],
  'New York': ['New York City','Buffalo','Rochester','Yonkers','Syracuse','Albany','New Rochelle','Mount Vernon','Schenectady','Utica','White Plains','Hempstead','Troy','Niagara Falls','Binghamton','Freeport','Valley Stream','Long Beach','Spring Valley','Rome'],
  'Illinois': ['Chicago','Aurora','Joliet','Naperville','Rockford','Springfield','Elgin','Peoria','Champaign','Waukegan','Cicero','Bloomington','Arlington Heights','Evanston','Decatur','Schaumburg','Bolingbrook','Palatine','Skokie','Des Plaines'],
  'Pennsylvania': ['Philadelphia','Pittsburgh','Allentown','Erie','Reading','Scranton','Bethlehem','Lancaster','Harrisburg','Altoona','York','State College','Wilkes-Barre','Chester','Norristown','Easton','Hazleton','New Castle','McKeesport','Johnstown'],
  'Ohio': ['Columbus','Cleveland','Cincinnati','Toledo','Akron','Dayton','Parma','Canton','Youngstown','Lorain','Hamilton','Springfield','Kettering','Elyria','Lakewood','Cuyahoga Falls','Middletown','Euclid','Newark','Mansfield'],
  'Georgia': ['Atlanta','Augusta','Columbus','Savannah','Athens','Sandy Springs','Macon','Roswell','Albany','Johns Creek','Warner Robins','Alpharetta','Marietta','Valdosta','Smyrna','Brookhaven','Dunwoody','Peachtree City','Gainesville','Hinesville'],
  'North Carolina': ['Charlotte','Raleigh','Greensboro','Durham','Winston-Salem','Fayetteville','Cary','Wilmington','High Point','Greenville','Asheville','Concord','Gastonia','Jacksonville','Chapel Hill','Rocky Mount','Burlington','Wilson','Hickory','Kannapolis'],
  'Michigan': ['Detroit','Grand Rapids','Warren','Sterling Heights','Ann Arbor','Lansing','Flint','Dearborn','Livonia','Westland','Troy','Farmington Hills','Kalamazoo','Wyoming','Southfield','Rochester Hills','Taylor','Pontiac','St. Clair Shores','Royal Oak'],
  'Arizona': ['Phoenix','Tucson','Mesa','Chandler','Scottsdale','Glendale','Gilbert','Tempe','Peoria','Surprise','Yuma','Avondale','Goodyear','Flag staff','Buckeye','Lake Havasu City','Casa Grande','Sierra Vista','Prescott','Maricopa'],
  'Washington': ['Seattle','Spokane','Tacoma','Vancouver','Bellevue','Kent','Everett','Renton','Spokane Valley','Kirkland','Bellingham','Kennewick','Federal Way','Yakima','Redmond','Marysville','South Hill','Shoreline','Richland','Auburn'],
  'Colorado': ['Denver','Colorado Springs','Aurora','Fort Collins','Lakewood','Thornton','Arvada','Westminster','Pueblo','Centennial','Boulder','Highlands Ranch','Greeley','Longmont','Loveland','Broomfield','Castle Rock','Commerce City','Parker','Northglenn'],
  'Massachusetts': ['Boston','Worcester','Springfield','Lowell','Cambridge','New Bedford','Brockton','Quincy','Lynn','Fall River','Newton','Lawrence','Somerville','Framingham','Haverhill','Waltham','Malden','Brookline','Plymouth','Medford'],
  'Tennessee': ['Nashville','Memphis','Knoxville','Chattanooga','Clarksville','Murfreesboro','Franklin','Jackson','Johnson City','Bartlett','Hendersonville','Kingsport','Collierville','Smyrna','Cleveland','Brentwood','Germantown','Columbia','Spring Hill','La Vergne'],
  'Virginia': ['Virginia Beach','Norfolk','Chesapeake','Richmond','Newport News','Alexandria','Hampton','Roanoke','Portsmouth','Suffolk','Lynchburg','Harrisonburg','Leesburg','Charlottesville','Danville','Manassas','Petersburg','Fredericksburg','Winchester','Salem'],
  'New Jersey': ['Newark','Jersey City','Paterson','Elizabeth','Edison','Woodbridge','Lakewood','Toms River','Hamilton','Trenton','Clifton','Camden','Brick','Cherry Hill','Passaic','Middletown','Union City','Gloucester','East Orange','Bayonne'],
  'Indiana': ['Indianapolis','Fort Wayne','Evansville','South Bend','Carmel','Fishers','Bloomington','Hammond','Gary','Lafayette','Muncie','Terre Haute','Kokomo','Anderson','Noblesville','Greenwood','Elkhart','Mishawaka','Lawrence','Jeffersonville'],
  'Missouri': ['Kansas City','St. Louis','Springfield','Columbia','Independence','Lee\'s Summit','O\'Fallon','St. Joseph','St. Charles','Blue Springs','Joplin','Chesterfield','Jefferson City','Cape Girardeau','Florissant','Wildwood','University City','Ballwin','Raytown','Liberty'],
  'Wisconsin': ['Milwaukee','Madison','Green Bay','Kenosha','Racine','Appleton','Waukesha','Oshkosh','Eau Claire','Janesville','West Allis','La Crosse','Sheboygan','Wauwatosa','Fond du Lac','New Berlin','Wausau','Brookfield','Beloit','Greenfield'],
};

const ukCities = ['London','Manchester','Birmingham','Leeds','Glasgow','Sheffield','Bradford','Liverpool','Edinburgh','Bristol','Cardiff','Leicester','Wakefield','Coventry','Nottingham','Newcastle','Sunderland','Brighton','Hull','Plymouth','Southampton','Portsmouth','Derby','Oxford','Cambridge'];
const canadaCities = ['Toronto','Montreal','Vancouver','Calgary','Edmonton','Ottawa','Winnipeg','Quebec City','Hamilton','Kitchener','London','Victoria','Halifax','Oshawa','Windsor','Saskatoon','Regina','St. Catharines','Kelowna','Barrie'];
const australiaCities = ['Sydney','Melbourne','Brisbane','Perth','Adelaide','Gold Coast','Newcastle','Canberra','Sunshine Coast','Wollongong','Logan City','Geelong','Hobart','Townsville','Cairns','Darwin','Toowoomba','Ballarat','Bendigo','Launceston'];

const techStacks = ['WordPress','Webflow','HubSpot','Squarespace','Wix','Custom React','Next.js','Shopify','Duda','ClickFunnels'];
const agencyTypes = ['Full Service','SEO Specialist','PPC / Ads','Social Media','Web Design','Content Marketing','Local SEO','Reputation Management'];
const hrTitles = ['HR Manager','Head of People','Talent Manager','People Manager','Recruitment Manager','Operations Manager','HR Director','People & Culture Manager'];
const dmRoles = ['Founder','CEO','Owner','Co-Founder','Managing Director','Head of Marketing','Business Development Manager','Sales Director','Operations Manager','Partnership Manager'];
const services = [
  ['Local SEO','Google Ads','Website Design'],
  ['Dental SEO','Social Media','Content Marketing','Reputation Management'],
  ['PPC Advertising','Local SEO','Google Business Profile'],
  ['Website Design','SEO','Email Marketing','Video Production'],
  ['Full Digital Marketing','Branding','Social Media Ads'],
  ['Google Ads','Facebook Ads','Conversion Optimization'],
  ['Local SEO','Review Management','Monthly Reporting'],
  ['Content Strategy','Blog Writing','Link Building','On-Page SEO'],
];

const opportunities = [
  { type: 'Missing City Pages', severity: 'high' as const, description: 'No nearby city landing pages — high local SEO opportunity' },
  { type: 'GBP Not Optimized', severity: 'high' as const, description: 'Google Business Profile missing services, photos, Q&A' },
  { type: 'Slow Website Speed', severity: 'medium' as const, description: 'Page load time > 3s — impacts rankings and conversions' },
  { type: 'No Case Studies', severity: 'medium' as const, description: 'Zero case studies or client results on website' },
  { type: 'Weak Backlink Profile', severity: 'medium' as const, description: 'Less than 50 referring domains — below competitive threshold' },
  { type: 'No Dental Niche Pages', severity: 'high' as const, description: 'Missing specialty pages (implants, Invisalign, cosmetic dentistry)' },
  { type: 'Poor Technical SEO', severity: 'medium' as const, description: 'Missing schema markup, broken internal links, thin content' },
  { type: 'No Local SEO Strategy', severity: 'high' as const, description: 'Not ranking for key dental terms in primary market' },
  { type: 'Outdated Website Design', severity: 'low' as const, description: 'Website design over 3 years old — conversion rate impact' },
  { type: 'No Content Strategy', severity: 'medium' as const, description: 'Blog inactive or no content published in 6+ months' },
];

const emailProviders = ['gmail.com','yahoo.com','outlook.com','hotmail.com'];

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function generateDomain(companyName: string): string {
  const slug = generateSlug(companyName);
  const tlds = ['.com', '.io', '.agency', '.co', '.digital', '.marketing'];
  return slug + randomChoice(tlds);
}

function generateEmail(firstName: string, lastName: string, domain: string): string {
  const patterns = [
    `${firstName.toLowerCase()}@${domain}`,
    `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`,
    `${firstName[0].toLowerCase()}${lastName.toLowerCase()}@${domain}`,
    `${firstName.toLowerCase()}${lastName[0].toLowerCase()}@${domain}`,
  ];
  return randomChoice(patterns);
}

function generatePhone(country: string): string {
  if (country === 'United States' || country === 'Canada') {
    const areaCodes = ['212','312','415','512','713','305','602','303','404','617','702','813','214','469','972','480','623','954','407','561'];
    const area = randomChoice(areaCodes);
    return `+1 ${area}-${randomInt(200,999)}-${randomInt(1000,9999)}`;
  }
  if (country === 'United Kingdom') return `+44 20 ${randomInt(1000,9999)} ${randomInt(1000,9999)}`;
  if (country === 'Canada') return `+1 416-${randomInt(200,999)}-${randomInt(1000,9999)}`;
  if (country === 'Australia') return `+61 ${randomInt(2,9)} ${randomInt(1000,9999)} ${randomInt(1000,9999)}`;
  return `+1 ${randomInt(200,999)}-${randomInt(200,999)}-${randomInt(1000,9999)}`;
}

function generateLinkedIn(firstName: string, lastName: string): string {
  const slug = `${firstName.toLowerCase()}${lastName.toLowerCase()}${randomInt(1,999)}`;
  return `linkedin.com/in/${slug}`;
}

function getEmailStatus(): EmailStatus {
  const r = Math.random();
  if (r < 0.72) return 'valid';
  if (r < 0.85) return 'risky';
  if (r < 0.92) return 'catch-all';
  if (r < 0.97) return 'invalid';
  return 'unknown';
}

function getSpamRisk(emailStatus: EmailStatus): SpamRisk {
  if (emailStatus === 'valid') return Math.random() > 0.1 ? 'safe' : 'medium';
  if (emailStatus === 'risky') return Math.random() > 0.5 ? 'medium' : 'high';
  if (emailStatus === 'invalid') return 'do-not-send';
  return 'medium';
}

function generateAgencyId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function generateAgencies(filters: {
  country?: string;
  state?: string;
  city?: string;
  count?: number;
}): Agency[] {
  const count = filters.count || 500;
  const agencies: Agency[] = [];

  let cityPool: string[] = [];
  let statePool: string[] = [];

  const country = filters.country || 'United States';

  if (country === 'United States') {
    if (filters.state && usStates[filters.state]) {
      statePool = [filters.state];
      cityPool = filters.city ? [filters.city] : usStates[filters.state];
    } else {
      statePool = Object.keys(usStates);
      cityPool = Object.values(usStates).flat();
    }
  } else if (country === 'United Kingdom') {
    statePool = ['England', 'Scotland', 'Wales'];
    cityPool = filters.city ? [filters.city] : ukCities;
  } else if (country === 'Canada') {
    statePool = ['Ontario', 'British Columbia', 'Alberta', 'Quebec', 'Manitoba'];
    cityPool = filters.city ? [filters.city] : canadaCities;
  } else if (country === 'Australia') {
    statePool = ['New South Wales', 'Victoria', 'Queensland', 'Western Australia', 'South Australia'];
    cityPool = filters.city ? [filters.city] : australiaCities;
  } else {
    statePool = ['Central', 'Eastern', 'Western', 'Northern', 'Southern'];
    cityPool = filters.city ? [filters.city] : ['Capital City', 'Metro Area', 'Downtown', 'Midtown', 'Uptown'];
  }

  const usedNames = new Set<string>();

  for (let i = 0; i < count; i++) {
    let companyName = '';
    let attempts = 0;
    do {
      const prefix = randomChoice(agencyPrefixes);
      const suffix = randomChoice(agencySuffixes);
      companyName = `${prefix} ${suffix}`;
      attempts++;
    } while (usedNames.has(companyName) && attempts < 50);
    usedNames.add(companyName);

    const domain = generateDomain(companyName);
    const city = randomChoice(cityPool);
    const state = filters.state || (country === 'United States' ? randomChoice(statePool) : randomChoice(statePool));

    const founderFirst = randomChoice(firstNames);
    const founderLast = randomChoice(lastNames);
    const founderEmail = generateEmail(founderFirst, founderLast, domain);
    const founderEmailStatus = getEmailStatus();
    const founderConfidence = randomInt(72, 98);

    const founders = [{
      name: `${founderFirst} ${founderLast}`,
      role: randomChoice(['Founder', 'CEO', 'Owner', 'Co-Founder'] as const),
      email: founderEmail,
      emailStatus: founderEmailStatus,
      linkedinUrl: generateLinkedIn(founderFirst, founderLast),
      whatsapp: Math.random() > 0.6 ? generatePhone(country) : '',
      phone: Math.random() > 0.4 ? generatePhone(country) : '',
      sourceUrl: `https://${domain}/about`,
      confidence: founderConfidence,
    }];

    if (Math.random() > 0.6) {
      const cf = randomChoice(firstNames);
      const cl = randomChoice(lastNames);
      founders.push({
        name: `${cf} ${cl}`,
        role: 'Co-Founder',
        email: generateEmail(cf, cl, domain),
        emailStatus: getEmailStatus(),
        linkedinUrl: generateLinkedIn(cf, cl),
        whatsapp: Math.random() > 0.7 ? generatePhone(country) : '',
        phone: '',
        sourceUrl: `https://${domain}/about`,
        confidence: randomInt(65, 92),
      });
    }

    const hrFirst = randomChoice(firstNames);
    const hrLast = randomChoice(lastNames);
    const hrEmail = generateEmail(hrFirst, hrLast, domain);
    const hrEmailStatus = getEmailStatus();

    const hrContacts = [{
      name: `${hrFirst} ${hrLast}`,
      title: randomChoice(hrTitles),
      email: hrEmail,
      emailStatus: hrEmailStatus,
      linkedinUrl: generateLinkedIn(hrFirst, hrLast),
      phone: Math.random() > 0.5 ? generatePhone(country) : '',
      sourceUrl: `https://${domain}/team`,
      confidence: randomInt(65, 92),
    }];

    const dmFirst = randomChoice(firstNames);
    const dmLast = randomChoice(lastNames);
    const dmEmail = generateEmail(dmFirst, dmLast, domain);
    const dmEmailStatus = getEmailStatus();

    const decisionMakers = [{
      name: `${dmFirst} ${dmLast}`,
      title: randomChoice(dmRoles),
      roleType: randomChoice(['Marketing', 'Business Development', 'Operations', 'Sales']),
      email: dmEmail,
      emailStatus: dmEmailStatus,
      linkedinUrl: generateLinkedIn(dmFirst, dmLast),
      whatsapp: Math.random() > 0.7 ? generatePhone(country) : '',
      phone: Math.random() > 0.6 ? generatePhone(country) : '',
      sourceUrl: `https://${domain}/team`,
      confidence: randomInt(60, 90),
    }];

    const whatsappNumbers = [];
    if (founders[0].whatsapp) {
      whatsappNumbers.push({
        number: founders[0].whatsapp,
        person: founders[0].name,
        isPersonal: true,
        sourceUrl: `https://${domain}/contact`,
        confidence: randomInt(75, 95),
      });
    }

    const numOpps = randomInt(1, 4);
    const shuffledOpps = [...opportunities].sort(() => Math.random() - 0.5).slice(0, numOpps);

    const overallConf = Math.round((founderConfidence + randomInt(60, 95)) / 2);
    const bestEmailStatus = founderEmailStatus;
    const spamRisk = getSpamRisk(bestEmailStatus);

    const tech = randomChoice(techStacks);
    const agType = randomChoice(agencyTypes);
    const serviceSet = randomChoice(services);

    let linkedinCompany = `linkedin.com/company/${generateSlug(companyName)}`;
    let facebookPage = Math.random() > 0.4 ? `facebook.com/${generateSlug(companyName)}` : '';
    let instagramPage = Math.random() > 0.5 ? `instagram.com/${generateSlug(companyName)}` : '';

    const employees = randomChoice(['1-10', '1-10', '11-50', '11-50', '11-50', '51-200', '51-200', '201-500']);

    agencies.push({
      id: generateAgencyId(),
      companyName,
      websiteUrl: `https://${domain}`,
      linkedinPage: linkedinCompany,
      facebookPage,
      instagramPage,
      address: `${randomInt(100, 9999)} ${randomChoice(['Main St', 'Oak Ave', 'Maple Dr', 'Cedar Blvd', 'Park Rd', 'Business Center Dr', 'Commerce Way', 'Innovation Pkwy'])}`,
      city,
      state,
      country,
      phone: generatePhone(country),
      whatsapp: Math.random() > 0.6 ? generatePhone(country) : '',
      contactPageUrl: `https://${domain}/contact`,
      aboutPageUrl: `https://${domain}/about`,
      teamPageUrl: `https://${domain}/team`,
      employeeCount: employees,
      techStack: tech,
      agencyType: agType,
      services: serviceSet,
      founders,
      hrContacts,
      decisionMakers,
      whatsappNumbers,
      spamCheck: {
        email: founderEmail,
        spf: Math.random() > 0.15 ? 'pass' : 'fail',
        dkim: Math.random() > 0.2 ? 'pass' : 'fail',
        dmarc: Math.random() > 0.3 ? 'pass' : 'none',
        blacklisted: Math.random() > 0.93,
        domainReputation: Math.random() > 0.7 ? 'good' : Math.random() > 0.4 ? 'fair' : 'poor',
        senderReputation: randomInt(40, 99),
        spamRisk,
      },
      opportunities: shuffledOpps,
      overallConfidence: overallConf,
      dataSource: randomChoice(['Google Search', 'Clutch.co', 'DesignRush', 'Google Maps', 'LinkedIn', 'Crunchbase', 'BBB', 'UpCity']),
      scrapedAt: new Date(Date.now() - randomInt(0, 86400000 * 3)).toISOString(),
      outreachReady: bestEmailStatus === 'valid' && spamRisk === 'safe' && overallConf >= 75,
    });
  }

  return agencies;
}

export function getCountries(): string[] {
  return ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Netherlands', 'New Zealand', 'Ireland', 'South Africa'];
}

export function getStatesForCountry(country: string): string[] {
  if (country === 'United States') return Object.keys(usStates);
  if (country === 'United Kingdom') return ['England', 'Scotland', 'Wales', 'Northern Ireland'];
  if (country === 'Canada') return ['Ontario', 'British Columbia', 'Alberta', 'Quebec', 'Manitoba', 'Saskatchewan', 'Nova Scotia', 'New Brunswick'];
  if (country === 'Australia') return ['New South Wales', 'Victoria', 'Queensland', 'Western Australia', 'South Australia', 'Tasmania', 'ACT', 'NT'];
  return [];
}

export function getCitiesForState(country: string, state: string): string[] {
  if (country === 'United States' && usStates[state]) return usStates[state];
  if (country === 'United Kingdom') return ukCities;
  if (country === 'Canada') return canadaCities;
  if (country === 'Australia') return australiaCities;
  return [];
}
