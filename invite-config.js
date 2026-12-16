/**
 * ============================================================================
 * LAAHARI & AKSHAYA — WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * Edit any text, dates, venues, photo paths, or RSVP settings in this file.
 * When you share updated couple photos later, drop them into `assets/photos/`
 * and update (or keep) the matching filenames below.
 */

window.INVITE_CONFIG = {
  // Fixed signature theme: Rajasthani Terracotta & Marigold
  theme: "terracotta",

  // Sacred background watermark of Lord Sri Venkateswara Swamy & Padmavathi Ammavaru
  deityBackdrop: {
    enabled: true,
    image: "assets/photos/venkateswara-padmavathi.svg",
    opacity: 0.34,
  },

  couple: {
    firstName: "Laahari",
    secondName: "Akshaya",
    monogramLeft: "L",
    monogramRight: "A",
    firstParents: "Daughter of Govinda Kumar & Suhasini",
    secondParents: "Son of Aravinda & Vaishali",
    heroInviteLine: "Joyfully invite you to bless and celebrate the beginning of their forever",
    heroBackdropImage: "assets/photos/hero-backdrop.svg",
  },

  date: {
    // ISO string with timezone offset (+05:30 for IST) used for live countdown & calendar
    isoStart: "2027-01-02T02:48:00+05:30",
    isoEnd: "2027-01-02T04:15:00+05:30",
    bookDateStamp: "02 · 01 · 2027",
    dayOfWeek: "SATURDAY",
    displayDate: "2nd January",
    year: "2027",
    muhurthamLabel: "Muhurtham · 2:48 AM",
    calendarTitle: "Wedding of Laahari & Akshaya",
    calendarDescription:
      "You are warmly invited to celebrate the auspicious wedding of Laahari & Akshaya at Tirumala. Your presence and blessings mean the world to us!",
  },

  venue: {
    name: "Tirumala",
    cityLine: "Tirupati District, Andhra Pradesh",
    fullAddress: "Tirumala, Tirupati District, Andhra Pradesh",
    shortOriginLabel: "Tirumala",
    mapStartLabel: "Your Place",
    mapsUrl: "https://maps.google.com/?q=Tirumala,Andhra+Pradesh",
  },

  audio: {
    // Background wedding song (loops automatically when invitation opens)
    customTrackUrl: "assets/audio/wedding-song.mp3",
  },

  festivities: [
    {
      id: "welcome",
      icon: "kalash",
      title: "Welcome",
      dateLine: "Friday · 1st Jan 2027",
      timeLine: "2:00 PM",
      venueLine: "Tirumala",
      dressCode: "Traditional & Cheerful",
      dressSwatch: "#e6a825",
      bgImage: "assets/photos/event-welcome.jpg",
      bgPos: "center 55%",
    },
    {
      id: "varapooja",
      icon: "lotus",
      title: "Varapooja",
      dateLine: "Friday · 1st Jan 2027",
      timeLine: "5:00 PM",
      venueLine: "Tirumala",
      dressCode: "Ethnic Silk & Pastels",
      dressSwatch: "#d48628",
      bgImage: "assets/photos/event-varapooja.jpg",
      bgPos: "center 52%",
    },
    {
      id: "reception",
      icon: "music",
      title: "Reception",
      dateLine: "Friday · 1st Jan 2027",
      timeLine: "7:30 PM Onwards",
      venueLine: "Tirumala",
      dressCode: "Festive Elegance",
      dressSwatch: "#b8445c",
      bgImage: "assets/photos/event-reception.jpg",
      bgPos: "center 64%",
    },
    {
      id: "marriage",
      icon: "flame",
      title: "Marriage",
      dateLine: "Saturday · 2nd Jan 2027",
      timeLine: "2:48 AM (Auspicious Muhurtham)",
      venueLine: "Tirumala",
      dressCode: "Traditional Silk & Gold",
      dressSwatch: "#c9a25e",
      bgImage: "assets/photos/event-marriage.jpg",
      bgPos: "center 48%",
    },
  ],

  storyPhotos: [
    {
      src: "assets/photos/story-1.jpg",
      caption: "Garlands, sparklers, and a promise for forever",
      tag: "Photo 1 · Ring Ceremony",
    },
    {
      src: "assets/photos/story-2.jpg",
      caption: "Stepping together into a new chapter",
      tag: "Photo 2 · Engagement Portrait",
    },
    {
      src: "assets/photos/story-3.jpg",
      caption: "Side by side, hand in hand",
      tag: "Photo 3 · Timeless Elegance",
    },
    {
      src: "assets/photos/story-4.jpg",
      caption: "Tradition, grace, and endless smiles",
      tag: "Photo 4 · Silk & Gold",
    },
    {
      src: "assets/photos/story-5.jpg",
      caption: "Walking into forever with joy in our hearts",
      tag: "Photo 5 · Joyful Steps",
    },
    {
      src: "assets/photos/story-6.jpg",
      caption: "A quiet moment of pure happiness",
      tag: "Photo 6 · Candid Embrace",
    },
    {
      src: "assets/photos/story-7.jpg",
      caption: "Surrounded by the love and blessings of our family",
      tag: "Photo 7 · Family Blessings",
      contain: true,
    },
  ],

  guestGuide: {
    stayInfo: [
      {
        title: "Karnataka Pravasi Soudha (Karnataka Bhavan)",
        detail: "Located on Ring Road, opposite the Tirumala Museum, Tirumala.",
      },
    ],
  },

  closing: {
    sanskritQuote: "॥ Mangalam Bhagavan Vishnu · Mangalam Garudadhwaja ॥",
    note: "Your gracious presence and heartfelt blessings are the greatest gift we could ask for.",
    signature: "With Love, Families of Laahari & Akshaya",
  },
};
