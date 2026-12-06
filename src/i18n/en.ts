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
  area: 'HARA, YATSUGATAKE',
  nav: {
    home: 'Home',
    rooms: 'Rooms',
    onsen: 'Hot Springs',
    cuisine: 'Dining',
    facilities: 'Facilities',
    experience: 'Things to do',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Information',
    news: 'News',
  },
  pages: {
    rooms: {
      title: 'Rooms',
      lead: 'Western-style rooms with twin, triple and four beds. The building is non-smoking and the rooms have floor heating.',
    },
    onsen: { title: 'Hot Springs', lead: '' },
    cuisine: { title: 'Dining', lead: 'Meals made with highland vegetables grown in Hara Village.' },
    facilities: {
      title: 'Facilities',
      lead: 'Our lounge, dining room, baths and more.',
    },
    experience: {
      title: 'Things to do',
      lead: 'What to enjoy in Hara Village each season.',
    },
    plans: { title: 'Plans', lead: '' },
    access: {
      title: 'Access',
      lead: 'About 15 minutes from Suwa-Minami IC on the Chuo Expressway, or about 25 minutes by taxi from JR Chino Station.',
    },
    sightseeing: {
      title: 'Sightseeing',
      lead: 'Yatsugatake Nature and Culture Park is a two-minute walk away. Here are places to visit around Hara Village.',
    },
    guide: {
      title: 'Information & FAQ',
      lead: 'Check-in and check-out, payment, cancellation, children’s rates and more.',
    },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['At the foot of Yatsugatake,', 'a relaxing wooden inn.'],
    lead: 'A pension in the Hara Village pension village, on a gently sloping plateau 1,200–1,300 m up at the foot of the Yatsugatake Mountains.',
    introHeading: 'A homely place to relax',
    cardsHeading: 'Discover Pension Fukinotou',
  },
  about: {
    sections: [
      {
        title: 'Stay in a small wooden pension at the foot of Yatsugatake',
        body: [
          'Fukinotou is a small pension built of square cedar logs, welcoming guests in Hara Village at the foot of Yatsugatake since 1981. We welcome only a small number of guests and groups at a time.',
        ],
      },
      {
        title: 'Relax in the lounge, just as you would at home',
        body: [
          'Our lounge has picture books, manga and a tea set, so you can relax just as you would at home. We are happy to recommend places to eat and see nearby. We hope to make your stay one you will want to come back to.',
        ],
      },
      {
        title: 'Enjoy a breakfast of Hara Village vegetables',
        body: [
          'Hara Village grows highland vegetables, and its summer celery harvest is the largest in Japan. For breakfast, we serve dishes made with highland vegetables grown in the village.',
        ],
      },
    ],
    local: {
      heading: 'Yatsugatake and Hara Village',
      lead: 'A gently sloping plateau, 1,200–1,300 m up on the western foot of the Yatsugatake Mountains.',
      items: [
        {
          title: 'Highland vegetables',
          text: 'Hara Village grows highland vegetables, and its summer celery harvest is the largest in Japan.',
        },
        {
          title: 'Yatsugatake Nature and Culture Park',
          text: 'A two-minute walk from the inn, with a lawn, putter golf and a restaurant.',
        },
        {
          title: 'Maruyachi Lake',
          text: 'A lake just below the park. In autumn, the maples and larches turn red and gold.',
        },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Beds', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'western',
        name: 'Twin room',
        text: 'A Western-style room with two beds. All four of our rooms are Western-style.',
        size: '',
        beds: '2 beds',
        capacity: '1–2 guests',
        view: '',
        facilities: ['Floor heating', 'Wi-Fi', 'Non-smoking', 'Shared toilets and baths'],
      },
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
    ],
    amenities: {
      heading: 'Amenities and what to bring',
      items: [
        'Washcloth (in your room)',
        'Soap, body soap and 2-in-1 shampoo (in the bathroom)',
        'Hair dryer (2nd-floor washroom)',
        'Yukata robe (300 yen) and bath towel (for a fee)',
        'Toothbrush (please ask)',
        'Please bring your own toiletries and pajamas',
      ],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Breakfast',
        style: 'In the dining room',
        time: '',
        text: 'Made with highland vegetables grown in Hara Village, such as an omelette full of vegetables, served with homemade jam.',
      },
      {
        name: 'Dinner',
        style: 'Please ask',
        time: '',
        text: 'As a rule, we do not serve dinner. Please ask us if you need it. We can also recommend restaurants nearby.',
      },
    ],
    menu: {
      heading: 'Highland vegetables of Hara Village',
      note: 'The vegetables change with the season.',
      items: [
        'Grown on the plateau at 1,200–1,300 m at the foot of Yatsugatake',
        'The largest summer celery harvest in Japan',
        'Children are served smaller portions of the adult menu',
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
        text: 'A wooden room with a fireplace, a tea set, a TV, picture books and manga.',
      },
      { name: 'Dining room', hours: '', text: 'Breakfast is served in the dining room.' },
      {
        name: 'Baths',
        hours: '',
        text: 'There are two shared baths (not hot springs). The Mominoyu day-trip hot spring is about 5 minutes away by car.',
      },
      { name: 'Guest refrigerator', hours: '', text: 'In the 1st-floor hallway.' },
    ],
  },
  experience: {
    groups: [
      {
        kicker: 'STAY',
        heading: 'Time at the inn',
        items: [
          {
            name: 'Read in the lounge',
            text: 'Our lounge with a fireplace has picture books, manga and a tea set. Take it easy, just as you would at home.',
            note: '',
          },
          {
            name: 'Ask us about places nearby',
            text: 'We are happy to recommend places to eat and see nearby. Just ask.',
            note: '',
          },
          {
            name: 'Walk to the Nature and Culture Park',
            text: 'Yatsugatake Nature and Culture Park is a two-minute walk from the inn, with a lawn, putter golf and a restaurant.',
            note: '2-min walk',
          },
        ],
      },
      {
        kicker: 'SEASONS',
        heading: 'Seasonal fun',
        items: [
          {
            name: 'Summer events',
            text: 'Hara Village holds summer events such as the Highland Morning Market, a starlight film festival and the Yatsugatake Craft Market.',
            note: 'Summer',
          },
          {
            name: 'Autumn leaves',
            text: 'Maples and larches turn red and gold, including around Maruyachi Lake.',
            note: 'Autumn',
          },
          {
            name: 'Skiing',
            text: 'Fujimi Panorama Resort and Fujimi Kogen Resort are about 15–20 minutes away by car.',
            note: 'Winter',
          },
        ],
      },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, tax included. For children’s rates and single occupancy, see Information. Accommodation tax (200 yen per person per night) is charged separately.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: 'Second Pension Village, 17217-1668 Hara-mura, Suwa-gun, Nagano 391-0114',
    map: 'Map',
    mapQuery: '長野県諏訪郡原村17217-1668',
    routes: [
      { label: 'By car', value: 'About 15 minutes from Suwa-Minami IC on the Chuo Expressway, heading toward Yatsugatake.' },
      { label: 'By train', value: 'About 25 minutes by taxi from JR Chino Station (Chuo Line).' },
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
        text: 'A lawn, putter golf and a restaurant.',
      },
      {
        name: 'Maruyachi Lake',
        distance: 'Below the park',
        text: 'A lake below the park. The autumn leaves with Yatsugatake behind are a highlight.',
      },
      { name: 'Tateshina Jiyu Noen', distance: '5 min by car', text: '' },
      { name: 'Fujimi Panorama Resort / Mt. Nyukasa', distance: '20 min by car', text: 'Take the gondola up to the Nyukasa marshland and Mt. Nyukasa. A ski resort in winter.' },
      { name: 'Yatsugatake Farm flower fields "Yatsu Garden"', distance: '', text: 'Flower fields opened in early summer 2025 (closed in winter).' },
    ],
    course: {
      heading: 'More places nearby',
      lead: 'Approximate time from the inn.',
      steps: [
        { time: '15 min walk', title: 'Yatsugatake Museum', text: '' },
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
        { label: 'Accommodation tax', value: '200 yen per adult per night (separate from the room rate, from June 2026)' },
        { label: 'Smoking', value: 'The whole building is non-smoking' },
        { label: 'Pets', value: 'We are sorry, but pets are not allowed' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'From 9:00 the day before', value: '20% of the room rate' },
        { label: 'From 10:00 on the day', value: '40% of the room rate' },
        { label: 'No-show', value: '100% of the room rate' },
      ],
      note: 'This is the policy for bookings via Rakuten Travel. For direct bookings, please contact us.',
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'What are the rates for children?',
          a: 'With dinner and breakfast: elementary school children (adult meals) 8,000 yen, younger elementary children (children’s meals) 7,000 yen, preschoolers 6,000 yen, age 3 and under without a bed 3,300 yen, sharing a bed 1,100 yen. Babies who need nothing are free. With breakfast only, from 6,500 yen.',
        },
        {
          q: 'Can I stay alone?',
          a: 'Yes. For one person in a room: with breakfast, 8,500 yen in summer and 9,000 yen in winter; with dinner and breakfast, 12,500 yen in summer and 13,000 yen in winter.',
        },
        {
          q: 'Can I have dinner?',
          a: 'As a rule, we offer breakfast only. Please ask us about dinner (we may not always be able to provide it). We can also recommend restaurants nearby.',
        },
        {
          q: 'What should I bring?',
          a: 'Please bring toiletries, a bath towel and pajamas. Yukata robes (300 yen) and bath towels (for a fee) are also available.',
        },
        {
          q: 'Can I stay on August 15?',
          a: 'We do not accept bookings from guests planning to attend the Lake Suwa fireworks festival. Fireworks are not allowed in the pension village.',
        },
      ],
    },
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
  news: {
    heading: 'News',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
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
    toGuestInfo: 'Enter your details',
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
