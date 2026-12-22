// December Delhi route: every market on the list plus our top India Biennale'26 venues, in 3 days.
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
//   optional: true for an "if you're nearby" stop: no time, no number, not on the day's line
//   homeLeg (per day): how you get home at the end, { mode, text }

// Places counted one by one (a stop can hold several, like the three Green Park tombs).
export const ROUTE_PLACE_COUNT = 23;

export const ROUTE_HOME = {
  "name": "Home: Sushant Lok 1, Sector 43",
  "lat": 28.45012,
  "lng": 77.08739
};

export const ROUTE_DAYS = [
  {
    "id": "day-1",
    "label": "Day 1",
    "title": "Qutub, Hauz Khas, Dhan Mill and Gurugram",
    "when": "Any day, Monday included",
    "color": "#d96e88",
    "summary": "Qutub Minar in the morning, the Hauz Khas ruins and village for lunch, the Dhan Mill shops in the afternoon, then Gurugram for ice skating and dinner.",
    "stops": [
      {
        "time": "11:00 to 12:00",
        "name": "Qutub Minar",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM.",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to Qutub Minar station (about 15 min). Then an auto, about 5 min (1.5 km), or a 20-minute walk. About 1 hour in all.",
        "lat": 28.52436,
        "lng": 77.18525,
        "maps": "https://www.google.com/maps/search/?api=1&query=Qutub%20Minar%2C%20Delhi",
        "mode": "metro"
      },
      {
        "time": null,
        "name": "Mehrauli Archaeological Park",
        "kind": "biennale",
        "optional": true,
        "note": "Starts right beside Qutub Minar, a 5-minute walk. Add about 45 min to walk through it. Hours not listed on the biennale site.",
        "warn": true,
        "lat": 28.5202,
        "lng": 77.18768,
        "maps": "https://www.google.com/maps/search/?api=1&query=Mehrauli%20Archaeological%20Park"
      },
      {
        "time": "12:45 to 13:30",
        "name": "Hauz Khas complex",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM.",
        "leg": "Auto back to Qutub Minar station, about 5 min, Yellow Line 4 stops to Green Park, then an auto, about 5 min (1.3 km), or a 15-minute walk. About 40 min.",
        "lat": 28.553,
        "lng": 77.1934,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hauz%20Khas%20Complex%2C%20New%20Delhi",
        "mode": "metro"
      },
      {
        "time": "13:30 to 14:45",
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
        "time": "15:30 to 17:00",
        "name": "Dhan Mill Compound",
        "kind": "market",
        "note": "Designer stores, about 11 AM to 7 or 8:30 PM.",
        "leg": "Auto, about 5 min, or a 15-minute walk to Green Park station, Yellow Line 5 stops to Chhatarpur, then walk about 15 min (1 km). About 45 min.",
        "lat": 28.50404,
        "lng": 77.18538,
        "maps": "https://www.google.com/maps/search/?api=1&query=The%20Dhan%20Mill%20Compound&query_place_id=ChIJe5T6xiIeDTkRi6sHjwlQvqo",
        "mode": "metro"
      },
      {
        "time": "18:00 to 18:45",
        "name": "Ice skating at iSkate, Ambience Mall Gurugram",
        "kind": "visit",
        "note": "6th floor. Aim for the 6 PM session: sessions are 45 minutes, start on the hour and cost Rs 800 each, last one at 9 PM. From an undated article, so call first.",
        "warn": true,
        "leg": "Walk about 15 min (1 km) to Chhatarpur station, Yellow Line 4 stops to Guru Dronacharya, then an auto, about 10 min (2.4 km). About 45 min.",
        "lat": 28.50364,
        "lng": 77.09734,
        "maps": "https://www.google.com/maps/search/?api=1&query=Ambience%20Mall%20Gurugram&query_place_id=ChIJx4lnRTgZDTkRJjDnN6pXp0U",
        "mode": "metro"
      },
      {
        "time": "19:00 to 21:30",
        "name": "DLF CyberHub",
        "kind": "market",
        "note": "Dinner and drinks.",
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
    "title": "Sarojini, Lodhi, Khan Market, NGMA, Purana Qila, Nizamuddin",
    "when": "Tuesday to Saturday. Thursday for the big qawwali night.",
    "color": "#7fab7a",
    "summary": "Sarojini in the morning, Lodhi Garden and lunch at Khan Market, the National Gallery's Van Gogh show in the afternoon, then Purana Qila, qawwali at Nizamuddin and Humayun's Tomb lit up at night.",
    "stops": [
      {
        "time": "11:10 to 12:30",
        "name": "Sarojini Nagar Market and Find Stalk Love",
        "kind": "market",
        "note": "Shut Mondays. Find Stalk Love is shop 172, Babu Market, open 11 AM to 7 PM.",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to INA (about 30 min), Pink Line 1 stop to Sarojini Nagar, then walk 5 min. About 1 hr 10 min in all.",
        "lat": 28.57952,
        "lng": 77.19711,
        "maps": "https://www.google.com/maps/search/?api=1&query=Sarojini%20Nagar%20Market&query_place_id=ChIJ62XiQYDiDDkRUaSG1WbNQ8I",
        "mode": "metro"
      },
      {
        "time": null,
        "name": "Safdarjung Tomb",
        "kind": "biennale",
        "optional": true,
        "note": "On the way to Lodhi Garden, about 5 min from Jor Bagh station, where you get off anyway. Add about 40 min. Open 7 AM to 9 PM.",
        "warn": false,
        "lat": 28.58938,
        "lng": 77.21059,
        "maps": "https://www.google.com/maps/search/?api=1&query=Safdarjung%20Tomb%2C%20New%20Delhi"
      },
      {
        "time": "13:00 to 13:40",
        "name": "Lodhi Garden",
        "kind": "biennale",
        "note": "Biennale hours 10 AM to 8 PM.",
        "leg": "Pink Line 1 stop to INA, Yellow Line 1 stop to Jor Bagh, then walk about 15 min (1.2 km). About 30 min.",
        "lat": 28.5931,
        "lng": 77.21968,
        "maps": "https://www.google.com/maps/search/?api=1&query=Lodhi%20Garden%2C%20New%20Delhi",
        "mode": "metro"
      },
      {
        "time": "13:55 to 15:20",
        "name": "Khan Market: lunch, Anokhi, Faqir Chand",
        "kind": "market",
        "note": "Faqir Chand bookstore is open every day, 11:30 AM to 9 PM (Time Out, Dec 2026). Anokhi is open to 8 PM. Most Khan Market shops shut Sundays.",
        "leg": "Walk out the north side of the garden, about 15 min (1 km).",
        "lat": 28.60028,
        "lng": 77.22681,
        "maps": "https://www.google.com/maps/search/?api=1&query=Khan%20Market&query_place_id=ChIJf5K8OujiDDkRmDgq5f30AWY",
        "mode": "walk"
      },
      {
        "time": "15:35 to 17:05",
        "name": "National Gallery of Modern Art",
        "kind": "biennale",
        "note": "Jaipur House, near India Gate. The Van Gogh and Dutch Masters show (The Peat Barge and 60+ Dutch works) opened on 22 Dec and runs to 4 Apr 2027. Shut Mondays. Usual hours 10 AM to 6 PM with a Rs 20 ticket (Time Out); the biennale site says 10 AM to 9 PM. No report says whether the Van Gogh show has its own ticket, so ask at the gate.",
        "leg": "Auto, about 10 min (2.5 km). The metro needs a change and still leaves a 1 km walk.",
        "lat": 28.61018,
        "lng": 77.2344,
        "maps": "https://www.google.com/maps/search/?api=1&query=National%20Gallery%20of%20Modern%20Art%2C%20New%20Delhi",
        "mode": "auto",
        "warn": true
      },
      {
        "time": "17:20 to 18:10",
        "name": "Purana Qila",
        "kind": "biennale",
        "note": "The main biennale venue, with evening programmes. Open 7 AM to 9 PM.",
        "leg": "Auto, about 10 min (2.5 km). The nearest station, Supreme Court, is 1.5 km from the gate.",
        "lat": 28.60944,
        "lng": 77.24417,
        "maps": "https://www.google.com/maps/search/?api=1&query=Purana%20Qila%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "18:25 to 19:25",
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
        "time": "19:35 to 20:20",
        "name": "Humayun's Tomb",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM.",
        "leg": "Walk, about 12 min (900 m).",
        "lat": 28.59328,
        "lng": 77.25069,
        "maps": "https://www.google.com/maps/search/?api=1&query=Humayun's%20Tomb%2C%20New%20Delhi",
        "mode": "walk"
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "Auto to JLN Stadium station (about 2 km), Violet Line to Central Secretariat, Yellow Line to Millennium City Centre, then an auto home. About 1 hr 15 min."
    }
  },
  {
    "id": "day-3",
    "label": "Day 3",
    "title": "Connaught Place, Red Fort, Gandhi Nagar, Majnu ka Tilla",
    "when": "Tuesday to Saturday",
    "color": "#ef9c62",
    "summary": "Palika and Janpath in the morning, lunch in CP, Red Fort after lunch, across the river to Gandhi Nagar, then dinner at Majnu ka Tilla.",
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
        "time": null,
        "name": "Jantar Mantar",
        "kind": "biennale",
        "optional": true,
        "note": "About 5 min walk from Janpath market. Add about 30 min. Open 9 AM to 9 PM.",
        "warn": false,
        "lat": 28.6271,
        "lng": 77.2164,
        "maps": "https://www.google.com/maps/search/?api=1&query=Jantar%20Mantar%2C%20New%20Delhi"
      },
      {
        "time": null,
        "name": "Agrasen ki Baoli",
        "kind": "biennale",
        "optional": true,
        "note": "About 12 min walk from Jantar Mantar, on the east side of CP. Add about 30 min. Open 7 AM to 9 PM.",
        "warn": false,
        "lat": 28.62611,
        "lng": 77.225,
        "maps": "https://www.google.com/maps/search/?api=1&query=Agrasen%20ki%20Baoli%2C%20New%20Delhi"
      },
      {
        "time": "13:00 to 13:45",
        "name": "Lunch in Connaught Place",
        "kind": "food"
      },
      {
        "time": null,
        "name": "IGNCA",
        "kind": "biennale",
        "optional": true,
        "note": "Janpath Building, about 5 min from Janpath station, where you catch the metro to Red Fort. Add about 35 min. Hours not listed on the biennale site.",
        "warn": true,
        "lat": 28.62194,
        "lng": 77.21861,
        "maps": "https://www.google.com/maps/search/?api=1&query=Indira%20Gandhi%20National%20Centre%20for%20the%20Arts%2C%20Janpath%20Building%2C%20New%20Delhi"
      },
      {
        "time": null,
        "name": "National Museum",
        "kind": "biennale",
        "optional": true,
        "note": "About 15 min walk down Janpath from IGNCA. Add about 1 hour. Tue to Fri 10 AM to 6 PM, weekends to 8 PM, shut Mondays. May need its own Rs 100 ticket.",
        "warn": false,
        "lat": 28.61184,
        "lng": 77.21929,
        "maps": "https://www.google.com/maps/search/?api=1&query=National%20Museum%2C%20Janpath%2C%20New%20Delhi"
      },
      {
        "time": null,
        "name": "Lalit Kala Akademi",
        "kind": "biennale",
        "optional": true,
        "note": "Rabindra Bhawan, about 5 min from Mandi House station, which the Violet Line passes on the way to Red Fort. Add about 40 min. Hours not listed on the biennale site.",
        "warn": true,
        "lat": 28.62495,
        "lng": 77.23137,
        "maps": "https://www.google.com/maps/search/?api=1&query=Rabindra%20Bhawan%2C%20Mandi%20House%2C%20New%20Delhi"
      },
      {
        "time": "14:15 to 15:45",
        "name": "Red Fort",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM. Usually shut Mondays.",
        "leg": "Walk about 10 min to Janpath station, Violet Line 5 stops to Lal Qila, then walk 5 min (400 m). About 30 min.",
        "lat": 28.65583,
        "lng": 77.24083,
        "maps": "https://www.google.com/maps/search/?api=1&query=Red%20Fort%2C%20Delhi",
        "mode": "metro"
      },
      {
        "time": "16:20 to 17:45",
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
        "time": "18:25 to 20:15",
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
    "Biennale pass: Rs 100 a day, Rs 200 for three days, Rs 400 a week, per person (Time Out and Outlook Traveller), booked on the official biennale site. All three days have biennale stops, so the three-day pass fits; check on the booking page whether its days must run back to back. The official site says no separate monument ticket is needed; the National Museum may still charge its own Rs 100.",
    "If you're nearby: the dashed stops with no time are the biennale venues ranked 8 to 14. The day's times work without them, so add one only when you have time to spare.",
    "Getting around: walk where it's close, metro where a station is walkable or a short auto away, and a cab or auto only where there's no sensible metro. Each leg says which, and why when it's a cab.",
    "Metro card: one Delhi Metro smart card works on the Gurugram Rapid Metro too. Delhi Metro trips cost Rs 11 to 64 (Aug 2025 fares); the card takes 10% off, and 20% off before 8 AM, 12 to 5 PM and after 9 PM. Rapid Metro is mostly Rs 20 and runs about 6 AM to 10 PM, so evenings home use the Yellow Line to Millennium City Centre and a short auto.",
    "Order of days: Day 1 is the only one that works on a Monday. Days 2 and 3 need Tuesday to Saturday, and Thursday gets you the big qawwali night at Nizamuddin on Day 2.",
    "Times are rough: metro times include walking and changes; cab and auto times assume normal daytime traffic, and Delhi evenings can add 20 to 30 minutes. The lines on the map join the stops in order; they aren't the exact road, and the dashed line is the trip home."
  ],
  "leftOff": [
    "Biennale venues ranked 15 to 23: Barakhamba Tomb, Sakri Gumti, Chhoti Gumti, Sabz Burj, India Habitat Centre, Qila Rai Pithora, National School of Drama, Sangeet Natak Akademi and Sundar Nursery. Ferozeshah Kotla is off too; it's only in press lists, not on the official venue page.",
    "Laxmi Nagar / Ramesh Park: Virat Kohli's chole bhature place is Rama Chole Bhature on Jail Road, Tilak Nagar, in West Delhi, about 17 km from Laxmi Nagar in East Delhi. So by your rule it's off. It's about 5 km from Gandhi Nagar if you want it on Day 4 anyway.",
    "Ambience Mall, Vasant Kunj: dropped, because the ice rink is at Ambience Mall Gurugram, which is on Day 1."
  ],
  "unconfirmed": [
    "Red Fort and NGMA usually shut on Mondays. The biennale site doesn't say whether that holds now, so neither is on Day 1.",
    "NGMA: Time Out says 10 AM to 6 PM with a Rs 20 ticket, the biennale site says 10 AM to 9 PM, and no report gives a price for the Van Gogh show.",
    "The biennale site gives no hours for IGNCA, Lalit Kala Akademi or Mehrauli.",
    "Revival showed as temporarily closed on Google Maps on 12 Dec.",
    "iSkate's price and sessions come from an undated article."
  ],
  "sources": "Sources: indiabiennale.culture.gov.in venue page, Time Out Delhi (Dec 2026), Outlook Traveller, The Daily Star, The Better India, Housing.com, Wikipedia (map pins, metro stations and Nizamuddin Dargah), yometro.com (Yellow Line times), Free Press Journal (metro fares), nizamuddinaulia.org (qawwali timing), Business Standard, India Art Review and Abir Pothi (Van Gogh show) and the December shopping research. Checked 22 Dec 2026. Nothing booked."
};
