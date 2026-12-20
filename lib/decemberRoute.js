// December Delhi route: every market on the list plus the India Biennale'26 venues, in 4 days.
// Each day starts at 10 AM from Sushant Lok 1, Sector 43, Gurugram.
// Researched 20 Dec 2026 from the official biennale venue page, Time Out Delhi, Outlook Traveller,
// Wikipedia and the December shopping research in lib/december.js. Nothing was booked.
//
// To add a place: add a stop object to the right day's `stops` (in visiting order).
//   kind: "biennale" | "market" | "visit" | "food"
//   leg: how you get to this stop from the one before it
//   mode: "walk" | "metro" | "auto" | "cab" (the main way for that leg)
//   lat/lng: the map pin (WGS84). Leave them out for a stop with no pin (like a lunch break).
//   maps: a Google Maps link for the place
//   homeLeg (per day): how you get home at the end, { mode, text }

// Places counted one by one (a stop can hold several, like the three Green Park tombs).
export const ROUTE_PLACE_COUNT = 40;

export const ROUTE_HOME = {
  "name": "Home: Sushant Lok 1, Sector 43",
  "lat": 28.45012,
  "lng": 77.08739
};

export const ROUTE_DAYS = [
  {
    "id": "day-1",
    "label": "Day 1",
    "title": "South Delhi and Gurugram",
    "when": "Any day, Monday included",
    "color": "#d96e88",
    "summary": "Qutub and Mehrauli in the morning, Chhatarpur and Vasant Kunj in the afternoon, then back to Gurugram for ice skating and dinner.",
    "stops": [
      {
        "time": "10:55 to 11:45",
        "name": "Mehrauli Archaeological Park",
        "kind": "biennale",
        "note": "Biennale venue \"Mehrauli\". Hours not listed on the biennale site.",
        "warn": true,
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to Qutub Minar station (about 15 min). Walk about 10 min (800 m) to the park. About 55 min in all.",
        "lat": 28.5202,
        "lng": 77.18768,
        "maps": "https://www.google.com/maps/search/?api=1&query=Mehrauli%20Archaeological%20Park",
        "mode": "metro"
      },
      {
        "time": "11:50 to 12:45",
        "name": "Qutub Minar",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM.",
        "leg": "Walk through the park, about 10 min (500 m).",
        "lat": 28.52436,
        "lng": 77.18525,
        "maps": "https://www.google.com/maps/search/?api=1&query=Qutub%20Minar%2C%20Delhi",
        "mode": "walk"
      },
      {
        "time": "12:45 to 13:30",
        "name": "Lunch around Qutub and Mehrauli",
        "kind": "food"
      },
      {
        "time": "13:45 to 14:15",
        "name": "Qila Rai Pithora",
        "kind": "biennale",
        "note": "Hours not listed on the biennale site.",
        "warn": true,
        "leg": "Auto, about 10 min (1.5 km). The metro doesn't help for this short hop.",
        "lat": 28.5299,
        "lng": 77.19957,
        "maps": "https://www.google.com/maps/search/?api=1&query=Qila%20Rai%20Pithora%2C%20Delhi",
        "mode": "auto"
      },
      {
        "time": "14:55 to 16:00",
        "name": "Dhan Mill Compound",
        "kind": "market",
        "note": "Designer stores, about 11 AM to 7 or 8:30 PM.",
        "leg": "Walk about 15 min (1 km) to Saket station, Yellow Line 2 stops to Chhatarpur, then walk about 15 min (1 km). About 40 min.",
        "lat": 28.50404,
        "lng": 77.18538,
        "maps": "https://www.google.com/maps/search/?api=1&query=The%20Dhan%20Mill%20Compound&query_place_id=ChIJe5T6xiIeDTkRi6sHjwlQvqo",
        "mode": "metro"
      },
      {
        "time": "16:20 to 17:20",
        "name": "Ambience Mall, Vasant Kunj",
        "kind": "market",
        "note": "Open daily, about 10 AM to 10 PM. The ice rink is not here, it's at Ambience Gurugram.",
        "leg": "Cab or auto, about 20 min (5 km). No metro station is near the Vasant Kunj malls: the closest, Vasant Vihar, is 2 km away and two changes from here.",
        "lat": 28.54129,
        "lng": 77.1553,
        "maps": "https://www.google.com/maps/search/?api=1&query=Ambience%20Mall%20Vasant%20Kunj&query_place_id=ChIJ_Tnyzr4dDTkRiya7reO2Oa4",
        "mode": "cab"
      },
      {
        "time": "18:00 to 18:45",
        "name": "Ice skating at iSkate, Ambience Mall Gurugram",
        "kind": "visit",
        "note": "6th floor. Aim for the 6 PM session: sessions are 45 minutes, start on the hour and cost Rs 800 each, last one at 9 PM. From an undated article, so call first.",
        "warn": true,
        "leg": "Cab via NH-48, about 35 min (7 km). No metro line runs between the two malls; by metro it's two autos plus the Yellow Line, about an hour.",
        "lat": 28.50364,
        "lng": 77.09734,
        "maps": "https://www.google.com/maps/search/?api=1&query=Ambience%20Mall%20Gurugram&query_place_id=ChIJx4lnRTgZDTkRJjDnN6pXp0U",
        "mode": "cab"
      },
      {
        "time": "19:00 to 21:30",
        "name": "DLF CyberHub",
        "kind": "market",
        "note": "Dinner and drinks. Home is about 20 min by cab.",
        "leg": "Auto, about 10 min (1.2 km), or a 20-minute walk.",
        "lat": 28.49522,
        "lng": 77.08913,
        "maps": "https://www.google.com/maps/search/?api=1&query=DLF%20CyberHub&query_place_id=ChIJbyj1ZjgZDTkROPwa4Cs78xo",
        "mode": "auto"
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "Rapid Metro from Cyber City station (300 m away) round to Sector 42-43, then a 15-minute walk, if you leave by about 9:30 PM: the last Rapid Metro trains run around 10 PM. After that, an auto home, about 20 min (5 km)."
    }
  },
  {
    "id": "day-2",
    "label": "Day 2",
    "title": "Green Park, Hauz Khas, Sarojini, Lodhi, Khan Market",
    "when": "Tuesday to Saturday",
    "color": "#7fab7a",
    "summary": "Three small tombs and Hauz Khas in the morning, HKV shops and lunch, Sarojini in the afternoon, then Lodhi Road and Khan Market into the evening.",
    "stops": [
      {
        "time": "11:05 to 11:45",
        "name": "Sakri Gumti, Choti Gumti and Barakhamba Tomb",
        "kind": "biennale",
        "note": "Three small tombs on the same road in Green Park, a short walk apart. Open 7 AM to 9 PM. No page says which Barakhamba the show uses; this is the one next to the two Gumtis.",
        "warn": true,
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to Green Park (about 25 min). Walk about 10 min (700 m). About 1 hour in all.",
        "lat": 28.55323,
        "lng": 77.20188,
        "maps": "https://www.google.com/maps/search/?api=1&query=Sakri%20Gumti%2C%20Green%20Park%2C%20New%20Delhi",
        "mode": "metro"
      },
      {
        "time": "11:55 to 12:45",
        "name": "Hauz Khas complex",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM.",
        "leg": "Walk, about 10 min (800 m).",
        "lat": 28.553,
        "lng": 77.1934,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hauz%20Khas%20Complex%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "12:45 to 14:00",
        "name": "Hauz Khas Village: Kawai Fuku, Revival, lunch",
        "kind": "market",
        "note": "Kawai Fuku opens 12:30 PM daily. Revival showed as temporarily closed on Google Maps on 12 Dec, so message them first.",
        "warn": true,
        "leg": "Walk into the village.",
        "lat": 28.55364,
        "lng": 77.19435,
        "maps": "https://www.google.com/maps/search/?api=1&query=Kawai%20Fuku&query_place_id=ChIJ-bLd3CsdDTkRSwMFxYh-H1k",
        "mode": "walk"
      },
      {
        "time": "14:30 to 16:00",
        "name": "Sarojini Nagar Market and Find Stalk Love",
        "kind": "market",
        "note": "Shut Mondays. Find Stalk Love is shop 172, Babu Market, open 11 AM to 7 PM.",
        "leg": "Auto to Green Park station, about 5 min (1.3 km). Yellow Line 2 stops to INA, Pink Line 1 stop to Sarojini Nagar, then walk 5 min. About 30 min.",
        "lat": 28.57952,
        "lng": 77.19711,
        "maps": "https://www.google.com/maps/search/?api=1&query=Sarojini%20Nagar%20Market&query_place_id=ChIJ62XiQYDiDDkRUaSG1WbNQ8I",
        "mode": "metro"
      },
      {
        "time": "16:20 to 16:55",
        "name": "Safdarjung Tomb",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM.",
        "leg": "Pink Line 1 stop to INA, Yellow Line 1 stop to Jor Bagh, then walk 5 min (400 m). About 20 min. Or walk the whole way, about 25 min.",
        "lat": 28.58938,
        "lng": 77.21059,
        "maps": "https://www.google.com/maps/search/?api=1&query=Safdarjung%20Tomb%2C%20New%20Delhi",
        "mode": "metro"
      },
      {
        "time": "17:05 to 17:40",
        "name": "Lodhi Garden",
        "kind": "biennale",
        "note": "Biennale hours 10 AM to 8 PM.",
        "leg": "Walk, about 10 min.",
        "lat": 28.5931,
        "lng": 77.21968,
        "maps": "https://www.google.com/maps/search/?api=1&query=Lodhi%20Garden%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "17:45 to 18:15",
        "name": "India Habitat Centre",
        "kind": "biennale",
        "note": "On the official venue list. Some programmes run to 10 PM.",
        "leg": "Walk out the Lodhi Road side, about 5 min.",
        "lat": 28.58968,
        "lng": 77.22556,
        "maps": "https://www.google.com/maps/search/?api=1&query=India%20Habitat%20Centre%2C%20Lodhi%20Road%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "18:30 to 20:15",
        "name": "Khan Market: Anokhi, Faqir Chand, dinner",
        "kind": "market",
        "note": "Go to Anokhi first: open to 8 PM, last entry 7:45. Faqir Chand bookstore is open every day, 11:30 AM to 9 PM (Time Out, Dec 2026). Most Khan Market shops shut Sundays.",
        "leg": "Walk, about 15 min (1.2 km).",
        "lat": 28.60028,
        "lng": 77.22681,
        "maps": "https://www.google.com/maps/search/?api=1&query=Khan%20Market&query_place_id=ChIJf5K8OujiDDkRmDgq5f30AWY",
        "mode": "walk"
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "Violet Line from Khan Market to Central Secretariat, Yellow Line to Millennium City Centre, then an auto home (1.8 km). About 1 hour."
    }
  },
  {
    "id": "day-3",
    "label": "Day 3",
    "title": "Museums, Mandi House, Purana Qila, Nizamuddin, Humayun's Tomb",
    "when": "Any day but Monday. Thursday for the big qawwali night.",
    "color": "#9a83c9",
    "summary": "Museums while they're open, the academies before 5 PM, then Purana Qila, qawwali at Nizamuddin Dargah and the monuments lit up at night.",
    "stops": [
      {
        "time": "11:05 to 11:40",
        "name": "IGNCA",
        "kind": "biennale",
        "note": "Janpath Building, near Western Court. Hours not listed on the biennale site.",
        "warn": true,
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to Central Secretariat (about 30 min). Violet Line 1 stop to Janpath, then walk 5 min (350 m). About 1 hr 5 min in all.",
        "lat": 28.62194,
        "lng": 77.21861,
        "maps": "https://www.google.com/maps/search/?api=1&query=Indira%20Gandhi%20National%20Centre%20for%20the%20Arts%2C%20Janpath%20Building%2C%20New%20Delhi",
        "mode": "metro"
      },
      {
        "time": "11:55 to 13:00",
        "name": "National Museum",
        "kind": "biennale",
        "note": "Tue to Fri 10 AM to 6 PM, weekends to 8 PM, shut Mondays. May need its own Rs 100 ticket.",
        "leg": "Walk down Janpath, about 15 min (1.1 km).",
        "lat": 28.61184,
        "lng": 77.21929,
        "maps": "https://www.google.com/maps/search/?api=1&query=National%20Museum%2C%20Janpath%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "13:20 to 14:15",
        "name": "National Gallery of Modern Art",
        "kind": "biennale",
        "note": "Jaipur House, near India Gate. Biennale hours 10 AM to 9 PM.",
        "leg": "Walk past India Gate, about 20 min (1.5 km), or a short auto.",
        "lat": 28.61018,
        "lng": 77.2344,
        "maps": "https://www.google.com/maps/search/?api=1&query=National%20Gallery%20of%20Modern%20Art%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "14:15 to 15:00",
        "name": "Lunch at Bengali Market",
        "kind": "food",
        "mode": "walk",
        "leg": "Walk about 15 min, or a short auto."
      },
      {
        "time": "15:00 to 15:40",
        "name": "National School of Drama",
        "kind": "biennale",
        "note": "Bahawalpur House. Closes at 5 PM, so it goes first.",
        "leg": "Walk, about 5 min.",
        "lat": 28.62505,
        "lng": 77.23409,
        "maps": "https://www.google.com/maps/search/?api=1&query=National%20School%20of%20Drama%2C%20Bahawalpur%20House%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "15:45 to 16:30",
        "name": "Sangeet Natak Akademi and Lalit Kala Akademi",
        "kind": "biennale",
        "note": "Both in Rabindra Bhawan. Hours not listed on the biennale site.",
        "warn": true,
        "leg": "Walk round Mandi House, about 5 min.",
        "lat": 28.62495,
        "lng": 77.23137,
        "maps": "https://www.google.com/maps/search/?api=1&query=Rabindra%20Bhawan%2C%20Mandi%20House%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "16:45 to 18:00",
        "name": "Purana Qila",
        "kind": "biennale",
        "note": "The main biennale venue, with evening programmes. Open 7 AM to 9 PM.",
        "leg": "Auto, about 10 min (2 km). The metro (1 stop to Supreme Court) still leaves you 1.5 km from the gate, so the auto straight is quicker.",
        "lat": 28.60944,
        "lng": 77.24417,
        "maps": "https://www.google.com/maps/search/?api=1&query=Purana%20Qila%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "18:15 to 19:15",
        "name": "Hazrat Nizamuddin Dargah",
        "kind": "visit",
        "note": "Where Kun Faya Kun from Rockstar was shot (Wikipedia). Qawwali is held most evenings after the sunset prayer, and Thursday is the big night: around 6 to 6:30 PM in winter per the dargah's own site, around 7 PM per Time Out. Dress modestly, cover your heads and leave shoes outside. Women sit in a separate section and traditionally don't enter the inner tomb. Open 5:30 AM to 10 PM (Time Out).",
        "leg": "Auto, about 10 min (2 km), then a short walk through the lane. No metro station is within walking distance of either place.",
        "lat": 28.5914,
        "lng": 77.24197,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hazrat%20Nizamuddin%20Dargah%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "19:30 to 20:10",
        "name": "Humayun's Tomb",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM.",
        "leg": "Walk, about 12 min (900 m).",
        "lat": 28.59328,
        "lng": 77.25069,
        "maps": "https://www.google.com/maps/search/?api=1&query=Humayun's%20Tomb%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "20:20 to 20:30",
        "name": "Sabz Burj",
        "kind": "biennale",
        "note": "The tiled tomb on the roundabout outside Humayun's Tomb.",
        "leg": "Walk, about 10 min.",
        "lat": 28.59317,
        "lng": 77.24366,
        "maps": "https://www.google.com/maps/search/?api=1&query=Sabz%20Burj%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "20:35 to 20:55",
        "name": "Sundar Nursery",
        "kind": "biennale",
        "note": "Next door. Listed as coming soon on the biennale site, 10 AM to 9 PM.",
        "warn": true,
        "leg": "Walk, about 5 min.",
        "lat": 28.59687,
        "lng": 77.24534,
        "maps": "https://www.google.com/maps/search/?api=1&query=Sundar%20Nursery%2C%20New%20Delhi",
        "mode": "walk"
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "Auto to JLN Stadium station (1.4 km), Violet Line to Central Secretariat, Yellow Line to Millennium City Centre, then an auto home. About 1 hr 15 min."
    }
  },
  {
    "id": "day-4",
    "label": "Day 4",
    "title": "Connaught Place, Old Delhi, East and North",
    "when": "Tuesday to Saturday",
    "color": "#ef9c62",
    "summary": "CP by metro in the morning, Ferozeshah Kotla and Red Fort after lunch, across the river to Gandhi Nagar, then dinner at Majnu ka Tilla.",
    "stops": [
      {
        "time": "11:05 to 11:50",
        "name": "Palika Bazaar",
        "kind": "market",
        "note": "Underground at Rajiv Chowk. Shut Sundays.",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to Rajiv Chowk (about 35 min). About 1 hr 5 min in all.",
        "lat": 28.631,
        "lng": 77.2186,
        "maps": "https://www.google.com/maps/search/?api=1&query=Palika%20Bazar&query_place_id=ChIJMzi5JDb9DDkR0j_4fejXPbw",
        "mode": "metro"
      },
      {
        "time": "11:55 to 13:00",
        "name": "Janpath and Tibetan Market",
        "kind": "market",
        "note": "Shut Sundays. Street stalls must pack up by 6:30 PM.",
        "leg": "Walk, about 5 min.",
        "lat": 28.62782,
        "lng": 77.21896,
        "maps": "https://www.google.com/maps/search/?api=1&query=Janpath%20Market&query_place_id=ChIJV_BPCt79DDkRqRyiHtwfLNY",
        "mode": "walk"
      },
      {
        "time": "13:05 to 13:35",
        "name": "Jantar Mantar",
        "kind": "biennale",
        "note": "Open 9 AM to 9 PM.",
        "leg": "Walk, about 5 min.",
        "lat": 28.6271,
        "lng": 77.2164,
        "maps": "https://www.google.com/maps/search/?api=1&query=Jantar%20Mantar%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "13:45 to 14:15",
        "name": "Agrasen ki Baoli",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM.",
        "leg": "Walk, about 12 min (850 m).",
        "lat": 28.62611,
        "lng": 77.225,
        "maps": "https://www.google.com/maps/search/?api=1&query=Agrasen%20ki%20Baoli%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "14:15 to 15:00",
        "name": "Lunch in Connaught Place",
        "kind": "food"
      },
      {
        "time": "15:25 to 16:00",
        "name": "Ferozeshah Kotla",
        "kind": "biennale",
        "note": "In press lists of the venues but not on the official venue page.",
        "warn": true,
        "leg": "Walk 5 min to Barakhamba Road station, Blue Line 1 stop to Mandi House, Violet Line 2 stops to Delhi Gate, then walk 10 min (700 m). About 25 min.",
        "lat": 28.63521,
        "lng": 77.24555,
        "maps": "https://www.google.com/maps/search/?api=1&query=Feroz%20Shah%20Kotla%20Fort%2C%20Delhi",
        "mode": "metro"
      },
      {
        "time": "16:20 to 17:30",
        "name": "Red Fort",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM. Usually shut Mondays.",
        "leg": "Walk back to Delhi Gate, Violet Line 2 stops to Lal Qila, then walk 5 min (400 m). About 20 min.",
        "lat": 28.65583,
        "lng": 77.24083,
        "maps": "https://www.google.com/maps/search/?api=1&query=Red%20Fort%2C%20Delhi",
        "mode": "metro"
      },
      {
        "time": "18:05 to 19:05",
        "name": "Gandhi Nagar Market",
        "kind": "market",
        "note": "Wholesale clothing, about 10 AM to 8 or 9 PM. Sources disagree on Sunday or Monday off, so go Tuesday to Saturday.",
        "leg": "Violet Line 1 stop to Kashmere Gate, Red Line to Shastri Park (1 stop) or Seelampur (2 stops), then an e-rickshaw, about 5 min. About 35 min.",
        "lat": 28.6605,
        "lng": 77.25633,
        "maps": "https://www.google.com/maps/search/?api=1&query=Gandhi%20Nagar%20Market&query_place_id=ChIJe9kBPfL8DDkRdT4RX1rweCQ",
        "mode": "metro"
      },
      {
        "time": "19:45 to 21:00",
        "name": "Majnu ka Tilla, dinner",
        "kind": "market",
        "note": "Open daily.",
        "leg": "E-rickshaw back to the station, Red Line to Kashmere Gate, Yellow Line 2 stops to Vidhan Sabha, then an e-rickshaw, about 1.6 km. About 40 min.",
        "lat": 28.70137,
        "lng": 77.22816,
        "maps": "https://www.google.com/maps/search/?api=1&query=New%20Aruna%20Colony%20Majnu%20ka%20Tilla&query_place_id=ChIJn2VNi8X9DDkRSMyMvZOwp5w",
        "mode": "metro"
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "E-rickshaw to Vidhan Sabha, Yellow Line straight to Millennium City Centre (about 1 hour), then an auto home. About 1 hr 20 min."
    }
  }
];

export const ROUTE_NOTES = {
  "before": [
    "Biennale pass: Rs 100 a day, Rs 200 for three days, Rs 400 a week, per person (Time Out and Outlook Traveller), booked on the official biennale site. A week pass covers all four days if you do them within 7 days. The official site says no separate monument ticket is needed; the National Museum may still charge its own Rs 100.",
    "Getting around: walk where it's close, metro where a station is walkable or a short auto away, and a cab or auto only where there's no sensible metro. Each leg says which, and why when it's a cab.",
    "Metro card: one Delhi Metro smart card works on the Gurugram Rapid Metro too. Delhi Metro trips cost Rs 11 to 64 (Aug 2025 fares); the card takes 10% off, and 20% off before 8 AM, 12 to 5 PM and after 9 PM. Rapid Metro is mostly Rs 20 and runs about 6 AM to 10 PM, so evenings home use the Yellow Line to Millennium City Centre and a short auto.",
    "Order of days: Day 1 is the only one that works on a Monday. Days 2 and 4 need Tuesday to Saturday. Day 3 needs any day but Monday, and Thursday gets you the big qawwali night at Nizamuddin.",
    "Times are rough: metro times include walking and changes; cab and auto times assume normal daytime traffic, and Delhi evenings can add 20 to 30 minutes. The lines on the map join the stops in order; they aren't the exact road, and the dashed line is the trip home."
  ],
  "leftOff": [
    "Laxmi Nagar / Ramesh Park: Virat Kohli's chole bhature place is Rama Chole Bhature on Jail Road, Tilak Nagar, in West Delhi, about 17 km from Laxmi Nagar in East Delhi. So by your rule it's off. It's about 5 km from Gandhi Nagar if you want it on Day 4 anyway."
  ],
  "unconfirmed": [
    "Red Fort and NGMA usually shut on Mondays. The biennale site doesn't say whether that holds now, so neither is on Day 1.",
    "The biennale site gives no hours for IGNCA, Lalit Kala Akademi, Sangeet Natak Akademi, Mehrauli or Qila Rai Pithora.",
    "Ferozeshah Kotla is in press lists but not on the official venue page, which adds India Habitat Centre and Sundar Nursery (marked coming soon). All are in the plan.",
    "Barakhamba Tomb is taken to be the one in Green Park next to Sakri and Choti Gumti; no page says which Barakhamba the show uses.",
    "Revival showed as temporarily closed on Google Maps on 12 Dec.",
    "iSkate's price and sessions come from an undated article."
  ],
  "sources": "Sources: indiabiennale.culture.gov.in venue page, Time Out Delhi (Dec 2026), Outlook Traveller, The Daily Star, The Better India, Housing.com, Wikipedia (map pins, metro stations and Nizamuddin Dargah), yometro.com (Yellow Line times), Free Press Journal (metro fares), nizamuddinaulia.org (qawwali timing) and the December shopping research. Checked 20 Dec 2026. Nothing booked."
};
