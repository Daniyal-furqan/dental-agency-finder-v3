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
  'Arizona': ['Phoenix','Tucson','Mesa','Chandler','Scottsdale','Glendale','Gilbert','Tempe','Peoria','Surprise','Yuma','Avondale','Goodyear','Flagstaff','Buckeye','Lake Havasu City','Casa Grande','Sierra Vista','Prescott','Maricopa'],
  'Washington': ['Seattle','Spokane','Tacoma','Vancouver','Bellevue','Kent','Everett','Renton','Spokane Valley','Kirkland','Bellingham','Kennewick','Federal Way','Yakima','Redmond','Marysville','South Hill','Shoreline','Richland','Auburn'],
  'Colorado': ['Denver','Colorado Springs','Aurora','Fort Collins','Lakewood','Thornton','Arvada','Westminster','Pueblo','Centennial','Boulder','Highlands Ranch','Greeley','Longmont','Loveland','Broomfield','Castle Rock','Commerce City','Parker','Northglenn'],
  'Massachusetts': ['Boston','Worcester','Springfield','Lowell','Cambridge','New Bedford','Brockton','Quincy','Lynn','Fall River','Newton','Lawrence','Somerville','Framingham','Haverhill','Waltham','Malden','Brookline','Plymouth','Medford'],
  'Tennessee': ['Nashville','Memphis','Knoxville','Chattanooga','Clarksville','Murfreesboro','Franklin','Jackson','Johnson City','Bartlett','Hendersonville','Kingsport','Collierville','Smyrna','Cleveland','Brentwood','Germantown','Columbia','Spring Hill','La Vergne'],
  'Virginia': ['Virginia Beach','Norfolk','Chesapeake','Richmond','Newport News','Alexandria','Hampton','Roanoke','Portsmouth','Suffolk','Lynchburg','Harrisonburg','Leesburg','Charlottesville','Danville','Manassas','Petersburg','Fredericksburg','Winchester','Salem'],
  'New Jersey': ['Newark','Jersey City','Paterson','Elizabeth','Edison','Woodbridge','Lakewood','Toms River','Hamilton','Trenton','Clifton','Camden','Brick','Cherry Hill','Passaic','Middletown','Union City','Gloucester','East Orange','Bayonne'],
  'Indiana': ['Indianapolis','Fort Wayne','Evansville','South Bend','Carmel','Fishers','Bloomington','Hammond','Gary','Lafayette','Muncie','Terre Haute','Kokomo','Anderson','Noblesville','Greenwood','Elkhart','Mishawaka','Lawrence','Jeffersonville'],
  'Missouri': ['Kansas City','St. Louis','Springfield','Columbia','Independence','Lee\'s Summit','O\'Fallon','St. Joseph','St. Charles','Blue Springs','Joplin','Chesterfield','Jefferson City','Cape Girardeau','Florissant','Wildwood','University City','Ballwin','Raytown','Liberty'],
  'Wisconsin': ['Milwaukee','Madison','Green Bay','Kenosha','Racine','Appleton','Waukesha','Oshkosh','Eau Claire','Janesville','West Allis','La Crosse','Sheboygan','Wauwatosa','Fond du Lac','New Berlin','Wausau','Brookfield','Beloit','Greenfield'],
  'Minnesota': ['Minneapolis','St. Paul','Rochester','Duluth','Bloomington','Brooklyn Park','Plymouth','Maple Grove','Woodbury','St. Cloud','Eagan','Eden Prairie','Coon Rapids','Burnsville','Apple Valley','Edina','St. Louis Park','Minnetonka','Lakeville','Blaine'],
  'Nevada': ['Las Vegas','Henderson','Reno','North Las Vegas','Sparks','Carson City','Fernley','Elko','Mesquite','Boulder City','Fallon','Winnemucca','West Wendover','Ely','Yerington','Laughlin','Minden','Gardnerville','Genoa','Lovelock'],
  'Oregon': ['Portland','Salem','Eugene','Gresham','Hillsboro','Beaverton','Bend','Medford','Springfield','Corvallis','Albany','Tigard','Lake Oswego','Keiser','Grants Pass','Oregon City','McMinnville','Redmond','Tualatin','West Linn'],
  'Oklahoma': ['Oklahoma City','Tulsa','Norman','Broken Arrow','Lawton','Edmond','Moore','Midwest City','Enid','Stillwater','Muskogee','Bartlesville','Owasso','Shawnee','Yukon','Ardmore','Ponca City','Bixby','Duncan','Del City'],
  'Kentucky': ['Louisville','Lexington','Bowling Green','Owensboro','Covington','Richmond','Georgetown','Florence','Hopkinsville','Nicholasville','Elizabethtown','Henderson','Frankfort','Independence','Jeffersontown','Paducah','Radcliff','Ashland','Madisonville','Murray'],
};

const ukRegions: Record<string, string[]> = {
  'England': ['London','Manchester','Birmingham','Leeds','Liverpool','Sheffield','Bristol','Newcastle','Nottingham','Leicester','Coventry','Bradford','Plymouth','Derby','Southampton','Portsmouth','Oxford','Cambridge','Brighton','Reading'],
  'Scotland': ['Glasgow','Edinburgh','Aberdeen','Dundee','Inverness','Stirling','Perth','Livingston','East Kilbride','Kirkcaldy'],
  'Wales': ['Cardiff','Swansea','Newport','Wrexham','Bangor','St Davids'],
  'Northern Ireland': ['Belfast','Londonderry','Lisburn','Newtownabbey','Bangor','Craigavon'],
};

const canadaProvinces: Record<string, string[]> = {
  'Ontario': ['Toronto','Ottawa','Mississauga','Brampton','Hamilton','London','Markham','Vaughan','Kitchener','Windsor','Richmond Hill','Oakville','Burlington','Oshawa','Barrie'],
  'British Columbia': ['Vancouver','Surrey','Burnaby','Richmond','Kelowna','Abbotsford','Coquitlam','Langley','Saanich','Delta','North Vancouver','Kamloops','Nanaimo','Victoria'],
  'Alberta': ['Calgary','Edmonton','Red Deer','Lethbridge','St. Albert','Medicine Hat','Grande Prairie','Airdrie','Spruce Grove','Leduc','Lloydminster','Fort McMurray'],
  'Quebec': ['Montreal','Quebec City','Laval','Gatineau','Longueuil','Sherbrooke','Saguenay','Levis','Trois-Rivieres','Terrebonne'],
  'Manitoba': ['Winnipeg','Brandon','Steinbach','Thompson','Portage la Prairie','Winkler','Selkirk','Morden'],
};

const australiaStates: Record<string, string[]> = {
  'New South Wales': ['Sydney','Newcastle','Wollongong','Central Coast','Maitland','Albury','Wagga Wagga','Tamworth','Orange','Dubbo'],
  'Victoria': ['Melbourne','Geelong','Ballarat','Bendigo','Shepparton','Latrobe Valley','Albury–Wodonga','Warrnambool','Mildura'],
  'Queensland': ['Brisbane','Gold Coast','Sunshine Coast','Townsville','Cairns','Toowoomba','Mackay','Rockhampton','Bundaberg'],
  'Western Australia': ['Perth','Fremantle','Rockingham','Mandurah','Bunbury','Geraldton','Albany','Kalgoorlie'],
  'South Australia': ['Adelaide','Mount Gambier','Whyalla','Murray Bridge','Port Augusta','Port Pirie'],
};

export function getCountries(): string[] {
  return ['United States','United Kingdom','Canada','Australia','Germany','France','Netherlands','New Zealand','Ireland','South Africa','Singapore','India','UAE','Philippines','Pakistan'];
}

export function getStatesForCountry(country: string): string[] {
  if (country === 'United States') return Object.keys(usStates);
  if (country === 'United Kingdom') return Object.keys(ukRegions);
  if (country === 'Canada') return Object.keys(canadaProvinces);
  if (country === 'Australia') return Object.keys(australiaStates);
  return [];
}

export function getCitiesForState(country: string, state: string): string[] {
  if (country === 'United States') return usStates[state] || [];
  if (country === 'United Kingdom') return ukRegions[state] || [];
  if (country === 'Canada') return canadaProvinces[state] || [];
  if (country === 'Australia') return australiaStates[state] || [];
  return [];
}
