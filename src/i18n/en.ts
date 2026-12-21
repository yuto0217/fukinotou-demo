import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Pension Fukinotou | A Relaxing Wooden Inn in Hara Village, Yatsugatake (Sample Site)',
    description:
      'A sample website for Pension Fukinotou, a relaxing wooden inn on the highland plateau (1,200–1,300 m) at the foot of the Yatsugatake Mountains in Hara Village, Nagano.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Pension Fukinotou',
  area: 'HARA · YATSUGATAKE',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot springs',
    sightseeing: 'Explore',
    guide: 'Before booking',
    access: 'Getting here',
    faq: 'FAQ',
    story: 'Our story',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'For breakfast, we serve dishes made with highland vegetables grown in Hara Village. As a rule, we do not serve dinner.' },
    rooms: { title: 'Rooms', lead: 'All rooms are Western-style, with two, three or four beds. The building is non-smoking and the rooms have floor heating.' },
    plans: { title: 'Plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'A lounge, a dining room and shared baths.' },
    onsen: { title: 'Hot springs', lead: '' },
    sightseeing: { title: 'Explore the area', lead: 'Yatsugatake Nature and Culture Park is a two-minute walk away. Here are the places we often recommend.' },
    guide: { title: 'Before booking', lead: 'A few things we would like you to know before you book, so your stay goes smoothly.' },
    access: { title: 'Getting here', lead: 'About 15 minutes from the Suwa-Minami exit of the Chuo Expressway, or about 25 minutes by taxi from JR Chino Station.' },
    faq: { title: 'FAQ', lead: 'Frequently asked questions. Please call us with anything else.' },
    story: { title: 'Our story', lead: 'The story of a small pension in Hara Village since 1981.' },
    news: { title: 'Journal', lead: 'News and seasonal notes from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check availability for this room',
    call: 'Call',
  },
  home: {
    title: ['On the Yatsugatake plateau,', 'wrapped in the warmth of wood.'],
    message: {
      heading: 'In Hara Village\nsince 1981',
      body: [
        'Fukinotou is a small pension built of square cedar logs at the foot of Yatsugatake. We keep the inn small, hosting only a few parties at a time, so please relax as you would at home.',
        'We are happy to recommend places to eat and see nearby, so feel free to ask. We hope to make your stay one you will want to come back to.',
      ],
      signature: '',
    },
    cards: {
      cuisine: 'For breakfast, we serve dishes made with highland vegetables grown in Hara Village.',
      rooms: 'Western-style rooms with two, three or four beds, all with floor heating.',
      plans: 'Bed and breakfast from 7,500 yen per adult.',
      facilities: 'Our lounge has picture books, manga and a tea set.',
      sightseeing: 'Yatsugatake Nature and Culture Park is a two-minute walk away. In summer, there is a morning market.',
      guide: 'Shared toilets and baths, and more: things to know before you book.',
      access: 'About 15 minutes from the Suwa-Minami exit. Free parking for 8 cars.',
      story: 'The story of a small pension in Hara Village since 1981.',
    },
    location: {
      heading: 'Hara Village, at the foot of Yatsugatake',
      rows: [
        { label: 'From the Suwa-Minami exit (by car)', value: 'About 15 min' },
        { label: 'From JR Chino Station (by taxi)', value: 'About 25 min' },
        { label: 'To Yatsugatake Nature and Culture Park', value: '2 min walk' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'A small inn of cedar logs',
        body: ['Fukinotou has welcomed guests in Hara Village at the foot of Yatsugatake since 1981. The building is made of square cedar logs. We host only a few parties at a time.'],
      },
      {
        title: 'A lounge that feels like home',
        body: ['Our lounge has picture books, manga and a tea set. Please relax just as you would at home.'],
      },
      {
        title: 'Hara Village vegetables',
        body: ['Hara Village grows highland vegetables, and its summer celery harvest is the largest in Japan. For breakfast, we serve dishes made with vegetables grown in the village.'],
      },
      {
        title: 'Enjoy the seasons of Hara Village',
        body: ['On summer mornings, the Hara Highland Morning Market is held near the inn. Yatsugatake Nature and Culture Park, two minutes away, and Maruyachi Lake with its autumn colours let you enjoy every season.'],
      },
    ],
  },

  rooms: {
    labels: { size: 'Size', beds: 'Beds', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'western',
        name: 'Triple and four-bed rooms',
        text: 'Western-style rooms with three or four beds, good for families and groups.',
        size: '',
        beds: '3 or 4 beds',
        capacity: '1–3 guests (up to 4 in the four-bed room)',
        view: '',
        facilities: ['Floor heating', 'Wi-Fi', 'Non-smoking', 'Shared toilets and baths'],
      },
      {
        type: 'western',
        name: 'Twin room',
        text: 'A Western-style room with two beds, good for couples and two travelers.',
        size: '',
        beds: '2 beds',
        capacity: '1–2 guests',
        view: '',
        facilities: ['Floor heating', 'Wi-Fi', 'Non-smoking', 'Shared toilets and baths'],
      },
    ],
    amenities: {
      heading: 'Amenities and what to bring',
      items: [
        'Washcloth (free)',
        'Soap, body wash and 2-in-1 shampoo (in the bathroom)',
        'Hair dryer (2nd-floor washroom)',
        'Yukata robe (300 yen) and bath towel (for a fee)',
        'Toothbrush (please ask)',
        'Please bring your own toiletries and pajamas',
      ],
    },
  },
  cuisine: {
    promises: [
      'We use highland vegetables grown in Hara Village',
      'For infants, we serve smaller portions of the adult menu',
      'Please tell us about food allergies before you book',
    ],
    meals: [
      {
        name: 'Breakfast',
        style: 'In the dining room',
        time: '',
        text: 'Made with highland vegetables grown in Hara Village, such as an omelette full of vegetables, served with homemade jam.',
      },
      {
        name: 'Dinner',
        style: '',
        time: '',
        text: 'As a rule, we do not serve dinner. If you would like dinner, please ask us before booking. We can also recommend restaurants nearby.',
      },
    ],
    menu: {
      heading: 'Highland vegetables of Hara Village',
      note: 'The vegetables change with the season.',
      items: [
        'Grown on the plateau at 1,200–1,300 m at the foot of Yatsugatake',
        'Hara Village has the largest summer celery harvest in Japan',
      ],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'If you have food allergies, please contact us before booking.',
    },
  },
  facilities: {
    items: [
      {
        name: 'Lounge',
        hours: '',
        text: 'A wooden room with a tea set, a TV, picture books and manga.',
      },
      { name: 'Dining room', hours: '', text: 'Where we serve breakfast.' },
      {
        name: 'Baths',
        hours: '',
        text: 'There are two shared baths (not hot springs). The Mominoyu day-trip hot spring is 3–5 minutes away by car.',
      },
      { name: 'Guest refrigerator', hours: '', text: 'In the 1st-floor hallway.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, tax included. For one person in a room, bed and breakfast is 8,500 yen in summer and 9,000 yen in winter. For children’s rates, see the FAQ. Accommodation tax (200 yen per adult per night) is charged separately. Dinner and breakfast (from 9,900 yen per adult) is available by arrangement only and may not always be possible, so please call us.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: 'Second Pension Village, 17217-1668 Hara-mura, Suwa-gun, Nagano 391-0114',
    map: 'Map',
    mapQuery: '長野県諏訪郡原村17217-1668',
    routes: [
      { label: 'By car', value: 'About 15 minutes from the Suwa-Minami exit of the Chuo Expressway, heading toward Yatsugatake.' },
      { label: 'By train', value: 'About 25 minutes by taxi from JR Chino Station, or 15–20 minutes by taxi from JR Fujimi Station (Chuo Line).' },
      {
        label: 'By bus',
        value: 'About 30 minutes by bus for Minotoguchi from Chino Station to “Yatsugatake Chuo Nogyo Jissen Daigakko-mae,” then a 20-minute walk. Bus service varies greatly by season.',
      },
      { label: 'Highway bus', value: 'About 15 minutes by taxi from the Fujimi or Hara stop on the Chuo Expressway.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking for 8 cars.' },
    shuttle: {
      heading: 'Arrival time',
      text: 'Check-in is from 15:00 to 21:00. If you expect to arrive after 18:00, please call us.',
    },
  },
  sightseeing: {
    spots: [
      {
        name: 'Yatsugatake Nature and Culture Park',
        distance: '2 min walk',
        text: 'A lawn, mini golf and a restaurant. In summer it hosts the Yatsugatake Craft Market and a starlight film festival.',
      },
      {
        name: 'Maruyachi Lake',
        distance: 'Just below the park',
        text: 'In autumn, you can see the colored leaves together with Yatsugatake.',
      },
      { name: 'Fujimi Panorama Resort / Mt. Nyukasa', distance: '20 min by car', text: 'Take the gondola up to the Nyukasa marshland and Mt. Nyukasa. A ski resort in winter.' },
      { name: 'Yatsugatake Farm flower fields "Yatsu Garden"', distance: 'Closed in winter', text: 'Flower fields opened in early summer 2025.' },
      { name: 'Hara Highland Morning Market', distance: 'Summer mornings', text: 'Held on summer mornings (about 6:30–8:00) at the First Pension Village market square.' },
    ],
    course: {
      heading: 'A little farther',
      lead: 'Approximate time from the inn.',
      steps: [
        { time: '15 min walk', title: 'Yatsugatake Museum', text: '' },
        { time: '5 min by car', title: 'Tateshina Jiyu Noen', text: '' },
        { time: '7 min by car', title: 'Yatsugatake Small Picture Book Museum', text: '' },
        { time: '15 min by car', title: 'Togariishi Ruins / Fujimi Kogen Resort', text: '' },
        { time: '30 min by car', title: 'Kita-Yatsugatake Ropeway / Lake Suwa', text: '' },
        { time: '30–40 min by car', title: 'Tateshina, Kirigamine, Lake Shirakaba, Kurumayama, Lake Shirakoma', text: '' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: '15:00–21:00 (please call if arriving after 18:00)' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Payment', value: 'Cash or credit card (VISA, JCB, AMEX, Diners, Mastercard, Discover)' },
        { label: 'Accommodation tax', value: '200 yen per adult per night (separate from the room rate)' },
        { label: 'Smoking', value: 'The whole building is non-smoking' },
        { label: 'Pets', value: 'Not allowed' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'From 9:00 the day before', value: '20% of the room rate' },
        { label: 'From 10:00 on the day', value: '40% of the room rate' },
        { label: 'No-show', value: '100% of the room rate' },
      ],
      note: '',
    },
    before: [
      { title: 'Shared toilets and baths', text: 'Rooms do not have their own toilet or bath. There are two shared baths; they are not hot springs.' },
      { title: 'As a rule, no dinner', text: 'We usually offer breakfast only. If you would like dinner, please ask us before booking. We can recommend restaurants nearby.' },
      { title: 'Bookings on August 15 (Lake Suwa fireworks festival)', text: 'We are sorry, but we do not accept bookings from guests going to the Lake Suwa fireworks festival.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Stays and rates',
        items: [
          {
            q: 'What are the rates for children?',
            a: 'With dinner and breakfast: elementary school children (adult meals) 8,000 yen, younger elementary children (children’s meals) 7,000 yen, preschoolers 6,000 yen. Age 3 and under without a bed 3,300 yen, sharing a bed 1,100 yen. Infants who need no bed or meals stay free. With breakfast only, from 6,500 yen.',
          },
          {
            q: 'Can I book for one person?',
            a: 'Yes. For one person in a room: with breakfast, 8,500 yen in summer and 9,000 yen in winter; with dinner and breakfast, 12,500 yen in summer and 13,000 yen in winter.',
          },
          {
            q: 'Can we set off fireworks near the inn?',
            a: 'Aerial fireworks are not allowed in the pension village.',
          },
        ],
      },
      {
        heading: 'Meals',
        items: [
          {
            q: 'Can I have dinner?',
            a: 'As a rule, we offer breakfast only. Please ask us about dinner (we may not always be able to provide it). We can also recommend restaurants nearby.',
          },
        ],
      },
      {
        heading: 'What to bring',
        items: [
          {
            q: 'What should I bring?',
            a: 'Please bring toiletries, a bath towel and pajamas. Yukata robes (300 yen) and bath towels (for a fee) are also available.',
          },
        ],
      },
    ],
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also book or ask questions by phone or email.',
    phoneLabel: 'Phone',
    phone: '+81-266-74-2416',
    hours: 'Email: pensionfukinotou@nifty.com',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  variants: {
    a: {
      hero: ['A small wooden inn', 'below Yatsugatake.'],
      concept: 'Mornings in Hara Village begin with highland vegetables. Take your time at our wooden inn.',
      points: [
        { title: 'A cedar-log inn', body: 'A small wooden pension in Hara Village since 1981.' },
        { title: 'Highland vegetables', body: 'Breakfast is made with vegetables grown in Hara Village.' },
        { title: '2 minutes to the park', body: 'Lawns, a lake and the summer morning market are close by.' },
      ],
    },
    b: {
      hero: 'In the Yatsugatake highlands',
      intro:
        'At the foot of Yatsugatake, on the Hara Village plateau over 1,200 m above sea level, stands our small inn built of cedar logs. Our lounge has picture books and tea, so please relax as if at home. In the morning, we serve vegetables grown on this land.',
      closing: 'Relax in the quiet of the highlands.',
      closingTitle: 'Here since 1981',
      closingBody: [
        'Fukinotou is a small pension that has been in Hara Village since 1981. We host only a few parties at a time.',
        'We are happy to recommend places to eat and seasonal sights nearby. The summer morning market, autumn leaves at Maruyachi Lake, winter skiing: Hara Village changes with every season.',
        'Relax in the quiet of the highlands.',
      ],
      articles: {
        plans: { title: 'Stay with breakfast', text: 'From 7,500 yen per adult. You can also check available dates here.' },
        cuisine: { title: 'Breakfast with Hara Village vegetables', text: 'For breakfast, we serve dishes made with highland vegetables grown in Hara Village. As a rule, we do not serve dinner.' },
        facilities: { title: 'A lounge with picture books and tea', text: 'Our lounge has picture books, manga and a tea set. There is also a dining room and shared baths.' },
        sightseeing: { title: 'Two minutes to the nature park', text: 'Yatsugatake Nature and Culture Park has a lawn, with Maruyachi Lake just below. In summer, there is a morning market.' },
      },
    },
  },
  news: {
    heading: 'Journal',
    lead: 'News and seasonal notes from the inn.',
    more: 'All journal entries',
    empty: 'No entries yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the journal.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    priceNote:
      'The total is the adult bed-and-breakfast rate (for one person in a room, it uses the winter rate of 9,000 yen; the summer rate is 8,500 yen). Children’s rates are not included, so please write their number and ages under Requests. The inn will tell you the exact amount. Accommodation tax (200 yen per adult per night) is charged separately.',
    notes: [
      'Please pay at the inn. Cash and credit cards (VISA, JCB, AMEX, Diners, Mastercard, Discover) are accepted.',
      'Cancellation fees: 20% of the room rate from 9:00 the day before, 40% from 10:00 on the day, and 100% for a no-show.',
      'Rooms do not have their own toilet or bath. Please use the two shared baths.',
      'As a rule, we do not serve dinner. If you would like dinner, please call us (+81-266-74-2416).',
      'Check-in is from 15:00 to 21:00. If you expect to arrive after 18:00, please call us.',
    ],
    toGuestInfo: 'Enter your details',
    pickDatesHint: 'Choose your check-in and check-out dates to continue.',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
