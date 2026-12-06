export const STORAGE_KEY = 'sajai_mythili_wedding_v3';

export const DEFAULT_WEDDING_DATA = {
  opening: {
    tapPrompt: 'Tap to Open Invitation',
    blessingText: 'WITH DIVINE BLESSINGS',
  },
  hero: {
    quote:
      '“Two hearts found their way to each other, and from this moment on, every road leads home.”',
    groomName: 'Sajai',
    connector: 'Weds',
    brideName: 'Mythili',
    loveStoryHeading: 'Our Love Story Began ❤️',
    loveStoryStartISO: '2017-06-08T00:00:00+05:30',
    dateBadge: 'Sunday, 18 April 2027 • Pollachi, Tamil Nadu',
  },
  gratefulHearts: {
    eyebrow: 'A MOMENT MADE COMPLETE BY YOU',
    title: 'With Grateful Hearts',
    envelopeScript: 'Open',
    envelopeSubtext: 'A MESSAGE FOR YOU',
    letterEyebrow: 'TO OUR DEAREST FAMILY & FRIENDS',
    letterBody:
      'Some moments become memories because of the people who share them. As we step into this beautiful new chapter, it would mean the world to have you beside us — blessing our beginning, sharing our joy, and making our celebration complete.',
    letterSignature: 'WITH LOVE, SAJAI & MYTHILI',
  },
  families: {
    eyebrow: 'WITH THE BLESSINGS OF',
    title: 'Our Families',
    intro: 'With joyful hearts, we invite you to celebrate our wedding',
    groomLabel: 'THE GROOM',
    groomFullName: 'Sajai',
    groomRelation: 'Son of',
    groomParents: 'Mr. Manikandaraj K.V & Mrs. Karpagam M',
    groomOrigin: 'Pollachi, Tamil Nadu, India',
    connector: 'And',
    brideLabel: 'THE BRIDE',
    brideFullName: 'Mythili',
    brideRelation: 'Daughter of',
    brideParents: 'Mr. Sampath Kumar & Mrs. Kamalam',
    brideOrigin: 'Pollachi, Tamil Nadu, India',
  },
  wedding: {
    title: 'The Wedding',
    subtitle: 'Join us as the celebrations begin and two hearts become one',
    locationLabel: 'LOCATION',
    locationName: 'Pollachi',
    days: [
      {
        dayNum: '17',
        month: 'APR',
        weekday: 'SATURDAY',
        events: [
          {
            icon: 'welcome',
            title: 'Groom Welcoming',
            time: '4:30 PM – 5:30 PM',
          },
          {
            icon: 'rings',
            title: 'Engagement',
            time: '6:30 PM onwards',
          },
        ],
      },
      {
        dayNum: '18',
        month: 'APR',
        weekday: 'SUNDAY',
        events: [
          {
            icon: 'ceremony',
            title: 'Wedding Ceremony',
            time: '7:30 AM – 9:00 AM',
            highlight: true,
          },
        ],
      },
    ],
    venueEyebrow: 'WEDDING VENUE',
    venueName: 'Sri Karpagam Marriage Hall',
    venueAddress: 'Coimbatore Main Road, Pollachi - 642001',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pollachi+Tamil+Nadu+642001',
  },
  reception: {
    title: 'The Reception',
    subtitle: 'An evening of joy, dinner and dancing as we celebrate our new beginning',
    locationLabel: 'JOIN US IN',
    locationName: 'Pollachi',
    dayNum: '18',
    month: 'APR',
    weekday: 'SUNDAY',
    eventTitle: 'Evening Celebration',
    eventTime: '6:30 PM Onwards',
    venueEyebrow: 'VENUE',
    venueName: 'Kongu Kalaiarangam Mahal',
    venueAddress: 'Udumalai Road, Pollachi - 642001',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udumalai+Road+Pollachi+Tamil+Nadu',
  },
  travel: {
    guideEyebrow: 'TRAVEL • STAY • EXPLORE',
    guideTitle: 'Your Guest Guide',
    guideSubtitle:
      'Everything you need to arrive with ease and explore the beauty of Pollachi.',
    cardEyebrow: 'GETTING HERE',
    cardTitlePrefix: 'Travel to',
    destination: 'POLLACHI',
    cardTag: 'WEDDING SPECIAL',
    destinationLabel: 'DESTINATION',
    stationsTitle: 'NEARBY MAJOR STATIONS',
    stations: [
      { name: 'POLLACHI JN', distance: '~ 2 km' },
      { name: 'COIMBATORE', distance: '~ 42 km' },
      { name: 'PALAKKAD', distance: '~ 45 km' },
    ],
    trainsTitle: 'TRAIN & TRANSIT OPTIONS',
    trainRoutes: [
      {
        from: 'CHENNAI',
        options: [
          'PALAKKAD SF EXPRESS • 22651 (Direct to Pollachi)',
          'CHERAN SF EXPRESS • 12673 (via Coimbatore)',
        ],
      },
      {
        from: 'BANGALORE',
        options: [
          'UDAY EXPRESS • 22665 (via Coimbatore)',
          'KANNUR EXPRESS • 16511 (via Palakkad)',
        ],
      },
      {
        from: 'MADURAI',
        options: [
          'AMRITA EXPRESS • 16343 (Direct to Pollachi)',
          'COIMBATORE PASSENGER • 56700',
        ],
      },
    ],
    helpTitle: 'NEED HELP PLANNING?',
    helpText:
      'We are here to make your journey smooth and comfortable. Reach out for shuttle pickup from Coimbatore Airport or Pollachi Junction.',
    helpContact: 'Travel Desk: +91 98765 43210',
  },
  explore: {
    eyebrow: 'WHILE YOU ARE HERE',
    titleLine1: 'Places to',
    titleLine2: 'Explore',
    subtitle:
      'Discover handpicked places that capture the soul of Pollachi and the Western Ghats.',
    places: [
      {
        id: 'waterfalls',
        icon: 'waves',
        eyebrow: 'MISTY HILLS & CASCADES',
        title: 'Waterfall Getaways',
        description:
          'Experience cool mountain mist and lush forest cascades just a scenic drive from Pollachi.',
        spots: ['Monkey Falls', 'Chinnakallar Falls', 'Athirappilly Drive'],
        image: '/images/explore-waterfalls.jpg',
      },
      {
        id: 'dams',
        icon: 'mountain',
        eyebrow: 'SERENE WATERS & TEA ESTATES',
        title: 'Dams & Valleys',
        description:
          'Unwind beside tranquil reservoirs framed by coconut palms and sweeping Western Ghats peaks.',
        spots: ['Aliyar Dam & Park', 'Valparai Tea Gardens', "Loam's View Point"],
        image: '/images/explore-dam.jpg',
      },
      {
        id: 'wildlife',
        icon: 'trees',
        eyebrow: 'WESTERN GHATS SANCTUARY',
        title: 'Anaimalai & Topslip',
        description:
          'Explore emerald rainforest canopies, misty mountain ridges, and peaceful nature reserves.',
        spots: ['Topslip Tiger Reserve', 'Parambikulam Trail', 'Sethumadai Groves'],
        image: '/images/explore-wildlife.jpg',
      },
      {
        id: 'heritage',
        icon: 'landmark',
        eyebrow: 'MISTY HIGHLANDS & ESTATES',
        title: 'Valparai & Countryside',
        description:
          'Stroll through rolling emerald tea plantations, coconut avenues, and serene foothill vistas.',
        spots: ['Valparai Tea Estates', 'Pollachi Coconut Groves', 'Azhiyar Peace Centre'],
        image: '/images/explore-heritage.jpg',
      },
    ],
  },
  thankYou: {
    eyebrow: 'WITH GRATEFUL HEARTS',
    title: 'Thank You',
    message:
      'Your presence and blessings will make our celebration complete. We would be honoured to share this beautiful beginning with you.',
    signature: 'With love, Sajai & Mythili',
    pillText: 'Our families look forward to welcoming you',
    footerCredit: 'MADE WITH ♥ FOR SAJAI & MYTHILI',
  },
};

export function loadWeddingData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_WEDDING_DATA;
    const parsed = JSON.parse(raw);
    return deepMerge(DEFAULT_WEDDING_DATA, parsed);
  } catch {
    return DEFAULT_WEDDING_DATA;
  }
}

export function saveWeddingData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota issues
  }
}

function deepMerge(base, override) {
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }
  if (base && typeof base === 'object') {
    const result = { ...base };
    if (override && typeof override === 'object') {
      for (const key of Object.keys(base)) {
        if (key in override) {
          result[key] = deepMerge(base[key], override[key]);
        }
      }
    }
    return result;
  }
  return override !== undefined ? override : base;
}
