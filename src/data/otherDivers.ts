export interface Expedition {
  id: string;
  name: string;
  type: 'scuba' | 'excursion' | 'course';
  depthOrDuration: string;
  boatTime: string;
  season: string;
  startingUsd: number;
  summary: string;
  image: string;
  alt: string;
}

export const BUSINESS = {
  name: 'Other Divers @ Dhiffushi',
  monumentLeft: 'OTHER',
  monumentRight: 'DIVERS',
  address: 'Finihiyaa Magu, North Beach, Dhiffushi 08030, Kaafu Atoll, Maldives',
  landmark: '110 m from Stingray Point · 8 min walk from Dhiffushi jetty',
  phone: '+960 991-3001',
  whatsappDisplay: '+960 758 9996',
  whatsappDigits: '9607589996',
  email: 'otherdiversdhiffushi@gmail.com',
  instagram: 'https://www.instagram.com/otherdivers_dhiffushi/',
  facebook: 'https://www.facebook.com/p/Other-Divers-Dhiffushi-100084624003060/',
  rating: '5.0',
  reviews: 221,
  hoursRegular: '08:00 – 20:00',
  hoursFriday: '08:00 – 11:00 & 14:00 – 20:00',
  payments: 'VISA, Mastercard, Debit Card & Cash',
};

export const EXPEDITIONS: Expedition[] = [
  {
    id: 'shark-tank',
    name: 'Shark Tank Double-Tank',
    type: 'scuba',
    depthOrDuration: '12–28 m · 2 dives',
    boatTime: '40 min speedboat',
    season: 'Year-round pelagics',
    startingUsd: 130,
    summary: 'High-voltage speedboat run to face nurse sharks, stingrays, and visiting tiger sharks with our senior local guides.',
    image: '/images/nurse-sharks-underwater-951404.jpg',
    alt: 'Nurse sharks gliding across bright sandy flats on an Other Divers Dhiffushi expedition',
  },
  {
    id: 'west-rock-wreck',
    name: 'West Rock Wreck & Night Wreck',
    type: 'scuba',
    depthOrDuration: '10–26 m · Day or Night',
    boatTime: '20 min boat',
    season: 'Year-round visibility',
    startingUsd: 65,
    summary: 'Explore coral-encrusted Maldivian shipwrecks alive with glassfish, lionfish, and nocturnal reef hunters.',
    image: '/images/shipwreck-dive-underwater-57cf59.jpg',
    alt: 'Scuba diver exploring a coral-encrusted Maldivian shipwreck near Dhiffushi',
  },
  {
    id: 'manta-bay',
    name: 'Manta Bay & Colosseum Drift',
    type: 'scuba',
    depthOrDuration: '6–30 m · Reef & Channel',
    boatTime: '25 min boat',
    season: 'May – Nov manta peak',
    startingUsd: 65,
    summary: 'Glide above Dhiya Adi Faru feeding stations and drift the Colosseum channel beside grey reef sharks and eagle rays.',
    image: '/images/reef-dropoff-schooling-fish-b41f64.jpg',
    alt: 'Vertical North Male Atoll coral wall teeming with schooling reef fish',
  },
  {
    id: 'trix-caves',
    name: 'Trix Caves & Coral Garden',
    type: 'scuba',
    depthOrDuration: '3–30 m · Overhangs & Macro',
    boatTime: '15 min boat',
    season: 'All levels · Year-round',
    startingUsd: 50,
    summary: 'Sunlit branching coral gardens, green sea turtles, soft-coral overhangs, and calm check dives right off Dhiffushi.',
    image: '/images/school-fish-branching-coral-255dd2.jpg',
    alt: 'Yellow-striped reef fish schooling above healthy branching corals near Dhiffushi',
  },
  {
    id: 'padi-owd',
    name: 'PADI Open Water Diver',
    type: 'course',
    depthOrDuration: '3–4 days · 4 ocean dives',
    boatTime: 'North Beach & local reefs',
    season: 'Small-group or 1-on-1',
    startingUsd: 495,
    summary: 'Patient hand-drawn reef briefings and calm lagoon skill sessions with Kamal, Mazen, Yemi, and Simbe.',
    image: '/images/buddy-divers-underwater-6cbc33.jpg',
    alt: 'Two scuba divers gliding together above a sunlit coral reef with Other Divers',
  },
  {
    id: 'padi-aow',
    name: 'PADI Advanced & Nitrox',
    type: 'course',
    depthOrDuration: '2 days · 5 adventure dives',
    boatTime: 'North Malé channels',
    season: '30 m certification',
    startingUsd: 390,
    summary: 'Deep, drift, wreck, and enriched air training built around North Malé Atoll signature channels.',
    image: '/images/diver-and-sea-turtle-sunlit-a62b7c.jpg',
    alt: 'Scuba diver swimming beside a sea turtle under clear Maldivian light',
  },
  {
    id: 'turtle-nurse-snorkel',
    name: 'Turtle & Nurse Shark Snorkel',
    type: 'excursion',
    depthOrDuration: 'Half-day · All ages',
    boatTime: 'Speedboat excursion',
    season: 'Daily departures',
    startingUsd: 45,
    summary: 'Guided reef snorkeling with sea turtles, nurse sharks, and sunlit coral drops — mask, fins, water, tea, and coffee included.',
    image: '/images/hawksbill-turtle-diver-a6f7db.jpg',
    alt: 'Hawksbill sea turtle gliding over coral reef off Dhiffushi Island',
  },
  {
    id: 'dolphin-sandbank',
    name: 'Dolphin & Sandbank Trips',
    type: 'excursion',
    depthOrDuration: 'Half or Full-day',
    boatTime: 'Covered dive boat',
    season: 'Sunset & day trips',
    startingUsd: 55,
    summary: 'Private or small-group trips to secluded white sandbanks, wild spinner dolphin pods, island hopping, and traditional night fishing.',
    image: '/images/speedboat-bow-horizon-e8fe65.jpg',
    alt: 'Speedboat bow cruising over calm turquoise Maldivian water from Dhiffushi',
  },
];

export const SITE_DIRECTORY = [
  ['Coral Garden', '3–20 m', 'Beginner reef & turtles'],
  ['Dhiffushi Beyru', '8–25 m', 'Gentle outer reef drift'],
  ['Trix Caves', '5–30 m', 'Overhangs & macro life'],
  ['Kassanfaru Corner', '6–30 m', 'Cleaning stations & schools'],
  ['Manta Bay', '6–20 m', 'Seasonal manta feeding'],
  ['Colosseum', '10–30 m', 'Channel drift & sharks'],
  ['West Rock Wreck', '10–26 m', 'Day & night wreck diving'],
  ['Shark Tank', '12–28 m', '40 min speedboat run'],
];

export const FAQS = [
  {
    q: 'How many guides join each dive boat?',
    a: 'We pride ourselves on high guide-to-diver ratios — guests frequently note having four guides for seven divers, or diving one-on-one with an instructor even during off-season.',
  },
  {
    q: 'What is included when I dive with Other Divers?',
    a: 'Every boat trip includes well-maintained modern rental gear (BCD, regulator, 3 mm or shorty wetsuit, dive computer, open-heel fins, mask, aluminum tank, torch for night dives), detailed reef briefings, plus drinking water, tea, and coffee aboard.',
  },
  {
    q: 'Can non-divers join the boat for snorkeling and excursions?',
    a: 'Yes. Partners and families regularly join our half-day and full-day turtle snorkeling, manta trips, dolphin cruises, sandbank visits, night fishing, and Huraa/Thulusdhoo island hopping.',
  },
  {
    q: 'How far is Other Divers from the Dhiffushi ferry jetty and guesthouses?',
    a: 'Our bright blue beachfront shop on Finihiyaa Magu (North Beach) is an 8-minute walk from the harbor jetty, 110 meters from Stingray Point, and steps from Dhiffushi local guesthouses.',
  },
  {
    q: 'How do I reach Dhiffushi from Velana International Airport (MLE)?',
    a: 'Scheduled speedboats connect Malé and the airport directly to Dhiffushi in about 45 minutes. Send us your arrival date on WhatsApp (+960 758 9996) and we will line up your first morning boat.',
  },
];
