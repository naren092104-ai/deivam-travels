import sriDeivamLogo from '../assets/optimized/sri-deivam-logo.webp';
import heroCoachGold from '../assets/optimized/hero-coach-gold.webp';
import coachObsidianSide from '../assets/optimized/coach-obsidian-side.webp';
import fleetMiniBus from '../assets/optimized/fleet-mini-bus.webp';
import fleetTempo from '../assets/optimized/fleet-tempo.webp';
import fleetInnova from '../assets/optimized/fleet-innova.webp';
import fleetSuv from '../assets/optimized/fleet-suv.webp';
import fleetSedan from '../assets/optimized/fleet-sedan.webp';
import showcaseMiniObsidian from '../assets/optimized/showcase-mini-obsidian.webp';
import expFriendsVan from '../assets/optimized/exp-friends-van.webp';
import expWeddingHeritage from '../assets/optimized/exp-wedding-heritage.webp';
import expBachelorHills from '../assets/optimized/exp-bachelor-hills.webp';
import expCorporateSedan from '../assets/optimized/exp-corporate-sedan.webp';
import tnTempleDawn from '../assets/optimized/tn-temple-dawn.webp';
import tnHillsKolli from '../assets/optimized/tn-hills-kolli.webp';
import tnCoastalRameswaram from '../assets/optimized/tn-coastal-rameswaram.webp';

export const BUSINESS = {
  name: 'Sri Deivam Travels',
  nameShort: 'Sri Deivam',
  nameTamil: 'ஸ்ரீ தெய்வம் டிராவல்ஸ்',
  nameUpper: 'SRI DEIVAM TRAVELS',
  tagline: 'Every Journey Has a Beautiful Story.',
  taglineTamil: 'ஒவ்வொரு பயணமும் ஒரு அழகான கதை.',
  owner: 'S. VINOTHKUMAR DME',
  location: 'Vennathur, Rasipuram, Tamil Nadu',
  locationTamil: 'வெண்ணாத்தூர், ராசிபுரம், தமிழ்நாடு',
  shortLocation: 'Vennathur, Rasipuram',
  coordinates: '11.4602° N · 78.1874° E',
  phoneDisplay: '+91 7845187831',
  whatsappNumber: '917845187831',
  logo: sriDeivamLogo,
  heroImage: heroCoachGold,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Vennathur,+Rasipuram,+Namakkal,+Tamil+Nadu',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Vennathur,+Rasipuram,+Namakkal,+Tamil+Nadu&output=embed',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface TamilNaduHighlight {
  id: string;
  index: string;
  tamilLabel: string;
  title: string;
  places: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const TAMIL_NADU_HIGHLIGHTS: TamilNaduHighlight[] = [
  {
    id: 'sacred-temples',
    index: '01',
    tamilLabel: 'ஆன்மீக திருப்பயணம்',
    title: 'Sacred Temple Circuits',
    places: 'Palani · Madurai · Thanjavur · Tiruchendur · Navagraha',
    description:
      'Dawn departures planned peacefully around darshan hours, with elder-friendly halts, calm drivers, and attentive parking support at Tamil Nadu’s greatest kovils.',
    image: tnTempleDawn,
    imageAlt: 'Ancient carved granite Dravidian temple gopuram glowing in golden dawn light in Tamil Nadu',
    whatsappMessage:
      'Hello Sri Deivam Travels, I would like to enquire about a Sacred Temple Circuit across Tamil Nadu.',
  },
  {
    id: 'ghat-hills',
    index: '02',
    tamilLabel: 'மலைப் பயணங்கள்',
    title: 'Eastern & Western Ghats',
    places: 'Kolli Hills · Yercaud · Kodaikanal · Ooty · Munnar',
    description:
      'Seasoned hill-road chauffeurs who navigate the 70 hairpin bends of Kolli Hills and misty Yercaud climbs with composed braking and effortless assurance.',
    image: tnHillsKolli,
    imageAlt: 'Winding hairpin bends descending through lush green Eastern Ghats hills in Tamil Nadu at sunrise',
    whatsappMessage:
      'Hello Sri Deivam Travels, I am planning a hill station trip (Kolli Hills / Yercaud / Kodaikanal / Ooty). Please share vehicle availability.',
  },
  {
    id: 'coastal-routes',
    index: '03',
    tamilLabel: 'கடற்கரை நெடுஞ்சாலை',
    title: 'Coastal & Southern Trails',
    places: 'Rameswaram · Kanyakumari · Pondicherry · Mahabalipuram',
    description:
      'Sweeping sunlit highway runs toward the turquoise horizons of Rameswaram and Kanyakumari in whisper-quiet air-conditioned comfort.',
    image: tnCoastalRameswaram,
    imageAlt: 'Scenic coastal highway beside turquoise ocean and coconut palms approaching a temple gopuram at sunrise in Rameswaram',
    whatsappMessage:
      'Hello Sri Deivam Travels, I would like to enquire about a Rameswaram / coastal Tamil Nadu journey.',
  },
];

export type VehicleCategoryId =
  | 'sedan'
  | 'suv'
  | 'innova'
  | 'tempo'
  | 'minibus'
  | 'tourist-bus';

export interface VehicleCategory {
  id: VehicleCategoryId;
  index: string;
  name: string;
  modelSubtitle: string;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  seating: string;
  luggage: string;
  idealFor: string;
  features: string[];
  description: string;
  whatsappContext: string;
}

export const FLEET_VEHICLES: VehicleCategory[] = [
  {
    id: 'sedan',
    index: '01',
    name: 'Sedan',
    modelSubtitle: 'Toyota Etios / Dzire Class',
    categoryLabel: 'Sedan',
    image: fleetSedan,
    imageAlt: 'Pearl white Toyota Etios touring sedan parked inside a sunlit South Indian heritage courtyard',
    seating: '4 + 1 Passengers',
    luggage: 'Boot & Roof Carrier',
    idealFor: 'Couples · Airport Transfers · Temple Visits',
    features: ['Chilled AC Cabin', 'Refined City & Highway Ride', 'Clean Interiors'],
    description:
      'Spotless, dependable touring comfort crafted for small families, Salem or Trichy airport transfers, business visits, and intimate temple journeys.',
    whatsappContext:
      'Hello Sri Deivam Travels, I would like to enquire about booking a Sedan (4 + 1 Passengers). Please share availability and details.',
  },
  {
    id: 'suv',
    index: '02',
    name: 'SUV',
    modelSubtitle: 'Mahindra Scorpio-N Class',
    categoryLabel: 'SUV',
    image: fleetSuv,
    imageAlt: 'White Indian seven-seater SUV overlooking the misty green slopes of Kolli Hills, Tamil Nadu',
    seating: '6 + 1 Passengers',
    luggage: 'Spacious Rear Cargo',
    idealFor: 'Kolli Hills · Yercaud · Family Escapes',
    features: ['High Hill Clearance', 'Strong Ghat Torque', 'Commanding Visibility'],
    description:
      'Confident hill-climbing performance and commanding road stance engineered for the hairpin bends of Kolli Hills, Yercaud, and long family highways.',
    whatsappContext:
      'Hello Sri Deivam Travels, I would like to enquire about booking an SUV (6 + 1 Passengers). Please share availability and details.',
  },
  {
    id: 'innova',
    index: '03',
    name: 'Innova / Crysta',
    modelSubtitle: 'Toyota Innova Crysta Class',
    categoryLabel: 'Innova / Crysta',
    image: fleetInnova,
    imageAlt: 'Pearl white Toyota Innova Crysta MPV parked before a sunlit South Indian heritage retreat',
    seating: '6 + 1 / 7 + 1 Passengers',
    luggage: 'Generous Touring Boot',
    idealFor: 'Long Highways · Elders · Weddings & Tirupati',
    features: ['Captain Seat Comfort', 'Dual-Zone Rear AC', 'Plush Suspension'],
    description:
      'Tamil Nadu’s signature family touring MPV—generous legroom, composed highway manners, and effortless quiet across multi-day pilgrimages and weddings.',
    whatsappContext:
      'Hello Sri Deivam Travels, I would like to enquire about booking an Innova / Crysta (6+1 or 7+1 Passengers). Please share availability.',
  },
  {
    id: 'tempo',
    index: '04',
    name: 'Tempo Traveller',
    modelSubtitle: 'Force High-Roof Touring Van',
    categoryLabel: 'Tempo Traveller',
    image: fleetTempo,
    imageAlt: 'Pearl white Force Tempo Traveller high-roof tourist van with roof luggage rack beside misty pine hills',
    seating: '12 – 17 Passengers',
    luggage: 'Rear & Roof Luggage Rack',
    idealFor: 'Joint Families · Friends · Ooty & Navagraha',
    features: ['Stand-Up Cabin Height', 'Push-Back Seats', 'Individual AC Vents'],
    description:
      'Expansive headroom, panoramic windows, dedicated roof luggage rack, and cushioned push-back seating keeping your entire circle travelling together.',
    whatsappContext:
      'Hello Sri Deivam Travels, I would like to enquire about booking a Tempo Traveller (12–17 Passengers). Please share availability and details.',
  },
  {
    id: 'minibus',
    index: '05',
    name: 'Mini Bus',
    modelSubtitle: '21 – 25 Seater AC Tourist Coach',
    categoryLabel: 'Mini Bus',
    image: fleetMiniBus,
    imageAlt: 'White and peacock-teal Tamil Nadu tourist mini bus cruising a sunny highway past coconut palms',
    seating: '21 – 25 Passengers',
    luggage: 'Rear & Under-Deck Bay',
    idealFor: 'Wedding Groups · Pilgrimages · Corporate Outings',
    features: ['Agile Temple-Town Handling', 'Wide Aisle Access', 'Overhead Racks'],
    description:
      'Ideal balance of coach comfort and nimble road presence—gliding smoothly through temple town approaches while seating 21 to 25 guests in relaxed harmony.',
    whatsappContext:
      'Hello Sri Deivam Travels, I would like to enquire about booking a Mini Bus (21–25 Passengers). Please share availability and details.',
  },
  {
    id: 'tourist-bus',
    index: '06',
    name: 'Luxury Tourist Bus',
    modelSubtitle: 'Flagship Obsidian AC Luxury Coach',
    categoryLabel: 'Luxury Tourist Bus',
    image: coachObsidianSide,
    imageAlt: 'Obsidian black and champagne gold luxury AC tourist coach gliding along a misty mountain highway at sunrise',
    seating: '35 – 49 Passengers',
    luggage: 'Deep Side Luggage Bays',
    idealFor: 'Grand Weddings · Temple Tours · College Excursions',
    features: ['Full Air Conditioning', 'Reclining Push-Back Seats', 'Entertainment & Ambient Lighting'],
    description:
      'Our flagship long-distance tourist coach—finished in obsidian and champagne gold accents with refined suspension, spacious reclining rows, and attentive mechanical upkeep before every run.',
    whatsappContext:
      'Hello Sri Deivam Travels, I would like to enquire about booking your Luxury Tourist Bus (35–49 Passengers). Please share availability and details.',
  },
];

export interface BusGalleryItem {
  id: string;
  index: string;
  label: string;
  title: string;
  caption: string;
  image: string | null;
  imageAlt: string;
  specs: string[];
  honestyNote?: string;
}

export const BUS_GALLERY_ITEMS: BusGalleryItem[] = [
  {
    id: 'front-exterior',
    index: '01',
    label: 'Front Exterior',
    title: 'Commanding Highway Presence',
    caption:
      'Wide panoramic windshield, champagne gold & obsidian luxury coach styling, fog lamps, and strong dual-beam lighting for safe dawn and overnight departures across Tamil Nadu.',
    image: heroCoachGold,
    imageAlt: 'Front three-quarter view of the Sri Deivam Travels champagne gold and obsidian luxury tourist coach with a temple gopuram at sunrise',
    specs: ['Panoramic Safety Glass', 'Champagne & Obsidian Finish', 'High-Output Headlamps'],
  },
  {
    id: 'side-exterior',
    index: '02',
    label: 'Side Exterior',
    title: 'Balanced Touring Silhouette',
    caption:
      'Full-length tinted passenger windows, under-deck luggage storage bays, smooth air-ride stance, and dignified proportions designed for effortless hill curves and national highways.',
    image: coachObsidianSide,
    imageAlt: 'Side exterior profile of the obsidian black and champagne gold luxury touring coach gliding along a misty mountain highway at sunrise',
    specs: ['Tinted Panoramic Glazing', 'Deep Luggage Bays', 'Long-Wheelbase Stability'],
  },
  {
    id: 'executive-coach',
    index: '03',
    label: 'Executive Mini Coach',
    title: 'Refined Group Touring',
    caption:
      'Sleek mid-size luxury coach engineered for corporate delegations, wedding guest convoys, and hill station retreats with agile handling and quiet cabin comfort.',
    image: showcaseMiniObsidian,
    imageAlt: 'Obsidian black and champagne gold executive luxury mini coach cruising a misty sunrise mountain highway',
    specs: ['Agile Ghat Handling', 'Under-Deck Cargo Space', 'Smooth Highway Suspension'],
  },
  {
    id: 'interior-seating',
    index: '04',
    label: 'Interior Seating',
    title: 'Spacious Push-Back Passenger Cabin',
    caption:
      'Clean, thoughtfully maintained reclining push-back seating with armrests, individual overhead AC louvers, soft night reading lamps, curtains, and wide centre aisle.',
    image: null,
    imageAlt: 'Interior seating photograph preview slot',
    specs: ['2×2 Push-Back Reclining', 'Individual AC Louvers', 'Curtained Panoramic Windows', 'Overhead Parcel Racks'],
    honestyNote:
      'We only display authentic company interior photographs—no stock or synthetic cabin images. Message S. Vinothkumar DME on WhatsApp for recent photos of the actual bus seating, or upload a real photo below to preview it live.',
  },
  {
    id: 'driver-cabin',
    index: '05',
    label: 'Driver Cabin',
    title: 'Composed Engineering & Cockpit Control',
    caption:
      'Dedicated separated cockpit offering unobstructed highway sightlines, ergonomic switchgear, braking discipline overseen by S. Vinothkumar DME, and a calm focus on passenger safety.',
    image: null,
    imageAlt: 'Driver cabin photograph preview slot',
    specs: ['Separated Quiet Cockpit', 'Clear Sightline Mirrors', 'Pre-Trip Mechanical Inspection', 'Experienced Hill Crew'],
    honestyNote:
      'Request genuine recent driver cabin photographs directly via WhatsApp, or preview an actual uploaded cockpit photo right here without replacing it with a fake illustration.',
  },
];

export const SHOWCASE_HIGHLIGHTS = [
  {
    label: 'Fleet Integrity',
    value: 'Pre-Trip Certified',
    note: 'Brakes, tyres, lighting, and AC inspected before every departure.',
  },
  {
    label: 'Cabin Comfort',
    value: 'Push-Back AC',
    note: 'Clean air-conditioned comfort tailored for long overnight runs.',
  },
  {
    label: 'Ghat Mastery',
    value: 'Seasoned Crew',
    note: 'Calm, confident handling across Kolli Hills, Yercaud, and Ooty.',
  },
  {
    label: 'Owner Oversight',
    value: 'Direct Care',
    note: 'Personally managed by S. Vinothkumar DME with zero middlemen.',
  },
];

export type ExperienceId =
  | 'family'
  | 'temple'
  | 'friends'
  | 'bachelor'
  | 'corporate'
  | 'group'
  | 'wedding';

export interface TravelExperience {
  id: ExperienceId;
  index: string;
  title: string;
  tamilTitle: string;
  subtitle: string;
  description: string;
  recommendedFleet: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const TRAVEL_EXPERIENCES: TravelExperience[] = [
  {
    id: 'family',
    index: '01',
    title: 'Family Trips',
    tamilTitle: 'குடும்பப் பயணங்கள்',
    subtitle: 'Unhurried escapes with the people who matter most.',
    description:
      'From misty weekends in Yercaud, Kodaikanal, and Ooty to coastal holidays, travel at your family’s own rhythm with gentle driving, elder-friendly pacing, and thoughtful stops.',
    recommendedFleet: 'Innova / Crysta · SUV · Tempo Traveller',
    image: tnHillsKolli,
    imageAlt: 'Misty winding hill road through lush green mountains in Tamil Nadu at sunrise',
    whatsappMessage:
      'Hello Sri Deivam Travels, I am planning a Family Trip and would like to enquire about suitable vehicles and availability.',
  },
  {
    id: 'temple',
    index: '02',
    title: 'Temple Trips',
    tamilTitle: 'ஆலய சுற்றுலா',
    subtitle: 'Punctual dawn departures across sacred Tamil Nadu.',
    description:
      'Respectful pilgrimage journeys to Palani, Madurai Meenakshi, Rameswaram, Tiruchendur, Thanjavur, Tirupati, and the Navagraha temples carefully timed to darshan hours.',
    recommendedFleet: 'Sedan · Tempo Traveller · Luxury Tourist Bus',
    image: tnTempleDawn,
    imageAlt: 'Golden dawn sunlight illuminating an ancient Tamil Nadu granite temple gopuram',
    whatsappMessage:
      'Hello Sri Deivam Travels, I would like to enquire about a Temple Trip. Please share vehicle options and availability.',
  },
  {
    id: 'friends',
    index: '03',
    title: 'Friends Trips',
    tamilTitle: 'நண்பர்கள் பயணம்',
    subtitle: 'Open highways, mountain bends, and shared stories.',
    description:
      'Bring the entire crew together for Kolli Hills, Valparai, Kodaikanal, Munnar, or Pondicherry—one comfortable vehicle and steady driving day or night.',
    recommendedFleet: 'SUV · Tempo Traveller · Mini Bus',
    image: expFriendsVan,
    imageAlt: 'Ivory and champagne luxury touring van parked along a misty mountain road at golden hour',
    whatsappMessage:
      'Hello Sri Deivam Travels, our group of friends is planning a trip. Could you share vehicle options and availability?',
  },
  {
    id: 'bachelor',
    index: '04',
    title: 'Bachelor Trips',
    tamilTitle: 'பேச்சிலர் பயணம்',
    subtitle: 'Seamless group travel before the big celebration.',
    description:
      'Doorstep pickup around Rasipuram & Salem, generous luggage room, and dependable chauffeurs keeping everyone together and safe from departure to return home.',
    recommendedFleet: 'SUV · Tempo Traveller · Mini Bus',
    image: expBachelorHills,
    imageAlt: 'Luxury charcoal SUV parked at a high mountain overlook during sunset',
    whatsappMessage:
      'Hello Sri Deivam Travels, I would like to enquire about vehicle options for a Bachelor Trip.',
  },
  {
    id: 'corporate',
    index: '05',
    title: 'Corporate Trips',
    tamilTitle: 'நிறுவனப் பயணங்கள்',
    subtitle: 'Composed, punctual mobility for teams and executives.',
    description:
      'Immaculate vehicles and courteous chauffeurs for executive travel, industrial visits across Namakkal, Salem & Erode, airport transfers, and team offsites.',
    recommendedFleet: 'Sedan · Innova / Crysta · Luxury Tourist Bus',
    image: expCorporateSedan,
    imageAlt: 'Obsidian black executive luxury sedan outside modern dark stone architecture at dusk',
    whatsappMessage:
      'Hello Sri Deivam Travels, I am enquiring about Corporate Travel / team transport. Please share available vehicle options.',
  },
  {
    id: 'group',
    index: '06',
    title: 'Group Travel',
    tamilTitle: 'குழுப் பயணங்கள்',
    subtitle: 'Keeping every passenger together from start to finish.',
    description:
      'School and college excursions, village associations, cultural tours, and family reunions arranged seamlessly with comfortable mid-size and full-size coaches.',
    recommendedFleet: 'Tempo Traveller · Mini Bus · Luxury Tourist Bus',
    image: showcaseMiniObsidian,
    imageAlt: 'Obsidian black and champagne gold luxury touring mini coach gliding past misty hills at sunrise',
    whatsappMessage:
      'Hello Sri Deivam Travels, I need group transportation for our upcoming tour or event. Please share availability.',
  },
  {
    id: 'wedding',
    index: '07',
    title: 'Wedding Transportation',
    tamilTitle: 'திருமணப் பயண சேவை',
    subtitle: 'Graceful arrivals for families, elders, and honoured guests.',
    description:
      'Coordinated kalyana mandapam shuttles, bridal family cars, and comfortable guest coaches so every relative arrives relaxed, together, and on time.',
    recommendedFleet: 'Full Fleet Coordination · All 6 Categories',
    image: expWeddingHeritage,
    imageAlt: 'Champagne luxury MPV parked beneath carved South Indian heritage archways at golden hour',
    whatsappMessage:
      'Hello Sri Deivam Travels, I would like to enquire about Wedding Transportation for our family function.',
  },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Engineering Leadership',
    detail:
      'Personally overseen by S. VINOTHKUMAR DME from Vennathur, Rasipuram—technical precision paired with direct owner communication.',
  },
  {
    index: '02',
    title: 'Uncompromising Comfort',
    detail:
      'Spotless, thoughtfully paced vehicles selected with care for families, elders, temple devotees, corporate guests, and weddings.',
  },
  {
    index: '03',
    title: 'Mechanical Discipline',
    detail:
      'Consistent pre-trip inspections covering braking systems, tyres, electrical lighting, suspension, and cabin hygiene before every departure.',
  },
  {
    index: '04',
    title: 'Tamil Nadu Hospitality',
    detail:
      'Respectful, punctual chauffeurs familiar with every sacred temple approach, ghat hairpin, highway bypass, and trusted rest stop.',
  },
];

export const REGIONAL_DISTANCES = [
  { destination: 'Rasipuram', distance: '9 km' },
  { destination: 'Salem', distance: '36 km' },
  { destination: 'Kolli Hills', distance: '52 km' },
  { destination: 'Yercaud', distance: '66 km' },
  { destination: 'Trichy', distance: '108 km' },
  { destination: 'Coimbatore', distance: '142 km' },
  { destination: 'Madurai', distance: '215 km' },
  { destination: 'Rameswaram', distance: '382 km' },
];
