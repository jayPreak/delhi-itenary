// December Delhi plan, 24 Dec 2026 to 2 Jan 2027: every market on the list plus our top India Biennale'26 venues,
// as a dated day-by-day plan. Route days start at 10 AM from Sector 43, Gurugram (the map pin is the Sector 42-43
// Rapid Metro station). Researched Dec 2026 from the official biennale venue page, Time Out Delhi, Outlook Traveller,
// LBB, magicpin, Google Maps and the December shopping research in lib/december.js. Nothing was booked.
//
// To add a place: add a stop object to the right day's `stops` (in visiting order).
//   kind: "biennale" | "market" | "visit" | "food" | "slot" (an open slot to fill in later; no pin)
//   leg: how you get to this stop from the one before it
//   mode: "walk" | "metro" | "auto" | "cab" (the main way for that leg)
//   lat/lng: the map pin (WGS84). Leave them out for a stop with no pin (like a lunch break).
//   maps: a Google Maps link for the place
//   optional: true for an "if you're nearby" stop: no time, no number, not on the day's line
//   start (per day): replaces the "Start at 10:00 AM" line, for days that aren't route days
//   homeLeg (per day): how you get home at the end, { mode, text }, or null

// Places counted one by one (a stop can hold several, like the Hauz Khas Village shops).
export const ROUTE_PLACE_COUNT = 31;

export const ROUTE_HOME = {
  "name": "Start: Sector 42-43 Rapid Metro, Gurugram",
  "lat": 28.45743,
  "lng": 77.09694
};

export const ROUTE_DAYS = [
  {
    "id": "dec-24",
    "label": "Thu 24 Dec",
    "color": "#e05a5a",
    "title": "Christmas Eve",
    "when": "Thursday evening",
    "start": "Evening",
    "summary": "Dinner at Jalsa in Galleria Market, then Christmas Eve drinks or a party.",
    "stops": [
      {
        "time": "20:00 to 21:30",
        "name": "Dinner at Jalsa Indian and Ladakhi Kitchen, Galleria Market",
        "kind": "visit",
        "mode": "auto",
        "leg": "Auto or cab within Gurugram, about 15 to 20 min.",
        "note": "In Galleria Market, DLF Phase 4. Hours not checked yet, and Christmas Eve will be busy, so book a table.",
        "warn": true,
        "lat": 28.46716,
        "lng": 77.0818086,
        "maps": "https://www.google.com/maps/search/?api=1&query=Jalsa%20Indian%20and%20Ladakhi%20Kitchen%2C%20Galleria%20Market%2C%20Gurugram"
      },
      {
        "time": "From 21:45",
        "name": "Christmas Eve drinks or a party",
        "kind": "slot",
        "note": "Open slot: picks coming."
      }
    ],
    "homeLeg": null
  },
  {
    "id": "dec-25",
    "label": "Fri 25 Dec",
    "color": "#c9a227",
    "title": "Christmas Day in Gurugram",
    "when": "Friday",
    "start": "A Gurugram day",
    "summary": "Breakfast out, lunch with family, then a candlelit Christmas concert on Golf Course Road at 5 PM.",
    "stops": [
      {
        "time": "Morning",
        "name": "Christmas breakfast in Gurugram",
        "kind": "slot",
        "note": "Open slot: picks coming."
      },
      {
        "time": "Lunch",
        "name": "Lunch with family",
        "kind": "slot"
      },
      {
        "time": "Afternoon",
        "name": "Free",
        "kind": "slot",
        "note": "Open slot: rest up after lunch."
      },
      {
        "time": "17:00 to 18:00",
        "name": "Candlelight: Christmas Classics at The Quorum",
        "kind": "visit",
        "mode": "auto",
        "leg": "Short auto ride on Golf Course Road, about 700 m from Sector 42-43 Rapid Metro. Doors open 16:30 and there's no late entry, so aim to be there by 16:45.",
        "note": "An hour of Christmas songs played live on piano in a room lit only by candles. Tickets are Rs 1,900 each in Zone B or Rs 2,400 in Zone A, so Rs 3,800 or Rs 4,800 for two, with no booking fee (Live Your City, 24 Dec). The page says tickets are selling fast. The same room has an A.R. Rahman tribute at 19:30, from Rs 1,999 a ticket, if that suits you better.",
        "warn": true,
        "lat": 28.4509972,
        "lng": 77.0964021,
        "maps": "https://www.google.com/maps/search/?api=1&query=The%20Quorum%2C%20Two%20Horizon%20Center%2C%20Golf%20Course%20Road%2C%20Gurugram"
      },
      {
        "time": "From 18:15",
        "name": "Christmas evening",
        "kind": "slot",
        "note": "Open slot: dinner nearby on Golf Course Road, or stay for the 19:30 show."
      }
    ],
    "homeLeg": null
  },
  {
    "id": "dec-26",
    "label": "Sat 26 Dec",
    "color": "#9a83c9",
    "title": "Kamla Nagar, Van Gogh, Janpath, Palika and Khan Market",
    "when": "Saturday. Christmas weekend, so expect crowds.",
    "summary": "Kamla Nagar and lunch there first, the National Gallery's Van Gogh show in the afternoon, Janpath and Palika before the stalls close, then Khan Market and dinner.",
    "stops": [
      {
        "time": "11:30 to 14:00",
        "name": "Kamla Nagar Market, with lunch",
        "kind": "market",
        "mode": "metro",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line straight to Vishwavidyalaya (about 1 hr), then an e-rickshaw, about 5 min. About 1 hr 30 min in all.",
        "note": "Student market by DU North Campus: cheap kurtis, co-ords, junk jewellery, bags, shoes and street food, plus brand stores round the Gol Chakkar. About 10 AM to 10 PM, shut Mondays. Bargain at the stalls. Lunch here.",
        "lat": 28.6781148,
        "lng": 77.2062755,
        "maps": "https://www.google.com/maps/search/?api=1&query=Kamla%20Nagar%20Market&query_place_id=ChIJieZBypr9DDkRb7OrtkqbUIk"
      },
      {
        "time": "14:45 to 16:15",
        "name": "National Gallery of Modern Art",
        "kind": "biennale",
        "note": "The Van Gogh and Dutch Masters show (The Peat Barge and 60+ Dutch works) opened on 22 Dec and runs to 4 Apr 2027. Shut Mondays. Usual hours 10 AM to 6 PM with a Rs 20 ticket (Time Out); the biennale site says 10 AM to 9 PM. No report says whether the Van Gogh show has its own ticket, so ask at the gate. It's the Christmas weekend, so expect a queue.",
        "leg": "E-rickshaw back to Vishwavidyalaya, Yellow Line to Central Secretariat (about 25 min), then an auto to Jaipur House by India Gate, about 10 min (2.5 km). About 45 min.",
        "lat": 28.61018,
        "lng": 77.2344,
        "maps": "https://www.google.com/maps/search/?api=1&query=National%20Gallery%20of%20Modern%20Art%2C%20New%20Delhi",
        "mode": "metro",
        "warn": true
      },
      {
        "time": null,
        "name": "National Museum",
        "kind": "biennale",
        "optional": true,
        "note": "About 15 min walk (1.5 km) from the National Gallery. Add about 1 hour. Open to 8 PM at weekends, shut Mondays. May need its own Rs 100 ticket.",
        "warn": false,
        "lat": 28.61184,
        "lng": 77.21929,
        "maps": "https://www.google.com/maps/search/?api=1&query=National%20Museum%2C%20Janpath%2C%20New%20Delhi"
      },
      {
        "time": null,
        "name": "IGNCA",
        "kind": "biennale",
        "optional": true,
        "note": "Janpath Building, between the National Museum and Janpath market. Add about 35 min. Hours not listed on the biennale site.",
        "warn": true,
        "lat": 28.62194,
        "lng": 77.21861,
        "maps": "https://www.google.com/maps/search/?api=1&query=Indira%20Gandhi%20National%20Centre%20for%20the%20Arts%2C%20Janpath%20Building%2C%20New%20Delhi"
      },
      {
        "time": "16:30 to 17:30",
        "name": "Janpath and Tibetan Market",
        "kind": "market",
        "note": "Shut Sundays, which is why it's today. Street stalls pack up by 6:30 PM, so it comes before Palika.",
        "leg": "Auto, about 10 min (3 km). The metro needs a change for this short hop.",
        "lat": 28.62782,
        "lng": 77.21896,
        "maps": "https://www.google.com/maps/search/?api=1&query=Janpath%20Market&query_place_id=ChIJV_BPCt79DDkRqRyiHtwfLNY",
        "mode": "auto"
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
        "time": "17:35 to 18:10",
        "name": "Palika Bazaar",
        "kind": "market",
        "note": "Underground at Rajiv Chowk. Shut Sundays.",
        "leg": "Walk, about 5 min.",
        "lat": 28.631,
        "lng": 77.2186,
        "maps": "https://www.google.com/maps/search/?api=1&query=Palika%20Bazar&query_place_id=ChIJMzi5JDb9DDkR0j_4fejXPbw",
        "mode": "walk"
      },
      {
        "time": null,
        "name": "Lalit Kala Akademi",
        "kind": "biennale",
        "optional": true,
        "note": "Rabindra Bhawan, a short detour from Palika: Blue Line 2 stops from Rajiv Chowk to Mandi House, then walk 5 min. Add about 45 min. Hours not listed on the biennale site.",
        "warn": true,
        "lat": 28.62495,
        "lng": 77.23137,
        "maps": "https://www.google.com/maps/search/?api=1&query=Rabindra%20Bhawan%2C%20Mandi%20House%2C%20New%20Delhi"
      },
      {
        "time": "18:35 to 20:15",
        "name": "Khan Market: Anokhi, Faqir Chand Bookstore, dinner",
        "kind": "market",
        "note": "Go to Anokhi first: it's open to 8 PM. Faqir Chand Bookstore is open every day, 11:30 AM to 9 PM (Time Out, Dec 2026). Most Khan Market shops shut Sundays, so it's today. Dinner here.",
        "leg": "Yellow Line 2 stops from Rajiv Chowk to Central Secretariat, Violet Line 1 stop to Khan Market. About 25 min.",
        "lat": 28.60028,
        "lng": 77.22681,
        "maps": "https://www.google.com/maps/search/?api=1&query=Khan%20Market&query_place_id=ChIJf5K8OujiDDkRmDgq5f30AWY",
        "mode": "metro"
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "Violet Line from Khan Market to Central Secretariat, Yellow Line to Millennium City Centre, then an auto home. About 1 hour."
    }
  },
  {
    "id": "dec-27",
    "label": "Sun 27 Dec",
    "color": "#7fab7a",
    "title": "Shah-e-Mardan, Lodhi, Purana Qila, Humayun's Tomb, Nizamuddin",
    "when": "Sunday. Khan Market, Janpath and Palika shut today, so none are on it.",
    "summary": "Hazrat Ali's shrine and Lodhi Garden in the morning, two hours at Purana Qila, Humayun's Tomb in daylight, Meherchand Market at dusk, then evening qawwali at Nizamuddin.",
    "stops": [
      {
        "time": null,
        "name": "Safdarjung Tomb",
        "kind": "biennale",
        "optional": true,
        "note": "About 5 min from Jor Bagh station, where you get off. Add about 40 min. Open 7 AM to 9 PM.",
        "warn": false,
        "lat": 28.58938,
        "lng": 77.21059,
        "maps": "https://www.google.com/maps/search/?api=1&query=Safdarjung%20Tomb%2C%20New%20Delhi"
      },
      {
        "time": "11:05 to 11:40",
        "name": "Dargah Shah-e-Mardan (Hazrat Ali's shrine)",
        "kind": "visit",
        "mode": "metro",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to Jor Bagh (about 30 min). Then walk about 10 min or take an e-rickshaw (about 1 km). About 1 hr 5 min in all.",
        "note": "In Aliganj, Jor Bagh: the shrine named after Hazrat Ali, built where a footprint said to be his is kept (Rana Safvi). We took \"Hazrat Ali's mosque\" to mean this one. Google lists it as open 8 AM to 10 PM daily. It's a working shrine, so dress modestly, cover your heads and leave shoes outside. One shrine inside, Bibi ki Chakki, is for women only (The Patriot).",
        "warn": true,
        "lat": 28.5833208,
        "lng": 77.2168403,
        "maps": "https://www.google.com/maps/search/?api=1&query=Dargah%20Shah-e-Mardan%2C%20Jor%20Bagh%2C%20New%20Delhi"
      },
      {
        "time": "12:00 to 12:40",
        "name": "Lodhi Garden",
        "kind": "biennale",
        "note": "Biennale hours 10 AM to 8 PM.",
        "leg": "Walk about 20 min (1.5 km), or an e-rickshaw.",
        "lat": 28.5931,
        "lng": 77.21968,
        "maps": "https://www.google.com/maps/search/?api=1&query=Lodhi%20Garden%2C%20New%20Delhi",
        "mode": "walk"
      },
      {
        "time": "13:00 to 15:00",
        "name": "Purana Qila",
        "kind": "biennale",
        "note": "The main biennale venue, with evening programmes, so it gets two hours. Open 7 AM to 9 PM.",
        "leg": "Auto, about 15 min (4 km). No metro station is close to both.",
        "lat": 28.60944,
        "lng": 77.24417,
        "maps": "https://www.google.com/maps/search/?api=1&query=Purana%20Qila%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "15:00 to 15:45",
        "name": "Late lunch near Purana Qila",
        "kind": "food"
      },
      {
        "time": "16:00 to 16:50",
        "name": "Humayun's Tomb",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM. Sunset is around 5:30 PM, so this is in the last of the daylight.",
        "leg": "Auto, about 10 min (2.5 km).",
        "lat": 28.59328,
        "lng": 77.25069,
        "maps": "https://www.google.com/maps/search/?api=1&query=Humayun's%20Tomb%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "17:10 to 17:55",
        "name": "Meherchand Market",
        "kind": "market",
        "mode": "auto",
        "leg": "Auto, about 10 min (3.5 km).",
        "note": "Designer and indie boutiques, home decor and cafes near the Lodhi Art District murals. Hours vary by shop and LBB suggests going after 4 PM. Some shops close on Wednesdays, and redevelopment has shut some units, so check the shop you want.",
        "warn": true,
        "lat": 28.5860181,
        "lng": 77.2279415,
        "maps": "https://www.google.com/maps/search/?api=1&query=Meharchand%20Market&query_place_id=ChIJmSRmlvDiDDkR4mlBT67oAco"
      },
      {
        "time": "18:10 to 19:15",
        "name": "Hazrat Nizamuddin Dargah",
        "kind": "visit",
        "note": "Where Kun Faya Kun from Rockstar was shot (Wikipedia). Qawwali is held most evenings after the sunset prayer. Thursday is the big night, but that's New Year's Eve, so this is a regular evening. Dress modestly, cover your heads and leave shoes outside. Women sit in a separate section and traditionally don't enter the inner tomb. Open 5:30 AM to 10 PM (Time Out).",
        "leg": "Auto, about 10 min (3 km), then a short walk through the lane. No metro station is within walking distance.",
        "lat": 28.5914,
        "lng": 77.24197,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hazrat%20Nizamuddin%20Dargah%2C%20New%20Delhi",
        "mode": "auto"
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "Auto to JLN Stadium station (about 2.5 km), Violet Line to Central Secretariat, Yellow Line to Millennium City Centre, then an auto home. About 1 hr 15 min."
    }
  },
  {
    "id": "dec-28",
    "label": "Mon 28 Dec",
    "color": "#d96e88",
    "title": "Qutub, Hauz Khas Village, Dhan Mill, ice skating, CyberHub",
    "when": "Monday. Nothing on this day shuts on Mondays.",
    "summary": "Qutub Minar in the morning, the Hauz Khas ruins and a long afternoon in the village's thrift shops, Dhan Mill, then ice skating and dinner at CyberHub.",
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
        "time": "13:30 to 15:30",
        "name": "Hauz Khas Village: Huckleberry Hangers, Cotton Candy, Kawai Fuku, Revival, lunch",
        "kind": "market",
        "note": "Huckleberry Hangers (vintage jackets and boots, below Mia Bella) is open noon to 9:30 PM daily (Time Out). Cotton Candy (cheap thrift near Deer Park) opens 10:30 AM (Google Maps). Kawai Fuku opens 12:30 PM daily. Revival showed as temporarily closed on Google Maps on 12 Dec, so message them first.",
        "warn": true,
        "leg": "Walk into the village.",
        "lat": 28.55364,
        "lng": 77.19435,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hauz%20Khas%20Village&query_place_id=ChIJD8u8poodDTkR7FxhloM9fTU",
        "mode": "walk"
      },
      {
        "time": null,
        "name": "Bygone Echoes",
        "kind": "market",
        "optional": true,
        "warn": true,
        "note": "Vintage store in Humayunpur, about 15 min walk (1 km) from Hauz Khas Village. Google Maps showed it as temporarily closed on 22 Dec, and it sells new stock as Instagram drops, so message them before going.",
        "lat": 28.5626147,
        "lng": 77.1955744,
        "maps": "https://www.google.com/maps/search/?api=1&query=Bygone%20Echoes&query_place_id=ChIJ4TRjBADjDDkRM2dTxJYRxmY"
      },
      {
        "time": "16:15 to 17:50",
        "name": "Dhan Mill Compound",
        "kind": "market",
        "note": "Designer stores, about 11 AM to 7 or 8:30 PM. Check Monday hours for the ones you want.",
        "leg": "Auto, about 5 min, or a 15-minute walk to Green Park station, Yellow Line 5 stops to Chhatarpur, then walk about 15 min (1 km). About 45 min.",
        "lat": 28.50404,
        "lng": 77.18538,
        "maps": "https://www.google.com/maps/search/?api=1&query=The%20Dhan%20Mill%20Compound&query_place_id=ChIJe5T6xiIeDTkRi6sHjwlQvqo",
        "mode": "metro"
      },
      {
        "time": "19:00 to 19:45",
        "name": "Ice skating at iSkate, Ambience Mall Gurugram",
        "kind": "visit",
        "note": "Aim for the 7 PM session. Sessions start on the hour from noon to 9 PM, every day, last 45 minutes and cost Rs 800 each (magicpin, updated Apr 2026). Call first.",
        "warn": true,
        "leg": "Walk about 15 min (1 km) to Chhatarpur station, Yellow Line 4 stops to Guru Dronacharya, then an auto, about 10 min (2.4 km). About 45 min.",
        "lat": 28.50364,
        "lng": 77.09734,
        "maps": "https://www.google.com/maps/search/?api=1&query=Ambience%20Mall%20Gurugram&query_place_id=ChIJx4lnRTgZDTkRJjDnN6pXp0U",
        "mode": "metro"
      },
      {
        "time": "20:00 to 21:30",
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
    "id": "dec-29",
    "label": "Tue 29 Dec",
    "color": "#ef9c62",
    "title": "Red Fort, Gandhi Nagar, Majnu ka Tilla, Hudson Lane",
    "when": "Tuesday",
    "summary": "Red Fort and lunch in Chandni Chowk, Gandhi Nagar's wholesale lanes, Majnu ka Tilla, then dinner at a Hudson Lane cafe.",
    "stops": [
      {
        "time": "11:20 to 12:50",
        "name": "Red Fort",
        "kind": "biennale",
        "note": "Open 7 AM to 9 PM. Usually shut Mondays, which is why it's today.",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to Kashmere Gate (about 55 min). Violet Line 1 stop to Lal Qila, then walk 5 min (400 m). About 1 hr 20 min in all.",
        "lat": 28.65583,
        "lng": 77.24083,
        "maps": "https://www.google.com/maps/search/?api=1&query=Red%20Fort%2C%20Delhi",
        "mode": "metro"
      },
      {
        "time": "12:55 to 13:45",
        "name": "Lunch in Chandni Chowk",
        "kind": "food"
      },
      {
        "time": "14:15 to 15:45",
        "name": "Gandhi Nagar Market",
        "kind": "market",
        "note": "Wholesale clothing, about 10 AM to 8 or 9 PM. Sources disagree on Sunday or Monday off, so go Tuesday to Saturday.",
        "leg": "Walk to Lal Qila station, Violet Line 1 stop to Kashmere Gate, Red Line to Shastri Park (1 stop) or Seelampur (2 stops), then an e-rickshaw, about 5 min. About 35 min.",
        "lat": 28.6605,
        "lng": 77.25633,
        "maps": "https://www.google.com/maps/search/?api=1&query=Gandhi%20Nagar%20Market&query_place_id=ChIJe9kBPfL8DDkRdT4RX1rweCQ",
        "mode": "metro"
      },
      {
        "time": "16:25 to 18:00",
        "name": "Majnu ka Tilla",
        "kind": "market",
        "note": "Tibetan cafes and shops. Open daily.",
        "leg": "E-rickshaw back to the station, Red Line to Kashmere Gate, Yellow Line 2 stops to Vidhan Sabha, then an e-rickshaw, about 1.6 km. About 40 min.",
        "lat": 28.70137,
        "lng": 77.22816,
        "maps": "https://www.google.com/maps/search/?api=1&query=New%20Aruna%20Colony%20Majnu%20ka%20Tilla&query_place_id=ChIJn2VNi8X9DDkRSMyMvZOwp5w",
        "mode": "metro"
      },
      {
        "time": "18:20 to 20:15",
        "name": "Hudson Lane, dinner",
        "kind": "market",
        "mode": "metro",
        "leg": "E-rickshaw back to Vidhan Sabha, Yellow Line 2 stops to GTB Nagar, then walk about 5 min. About 20 min.",
        "note": "Cafe lane by DU North Campus, with places like Big Yellow Door and Cafeteria & Co. Most cafes are open about noon to 11 PM, every day. Busy at weekends.",
        "lat": 28.6945935,
        "lng": 77.2053054,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hudson%20Lane&query_place_id=ChIJdadlefL9DDkRg4W6HR6xnfM"
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "Yellow Line straight from GTB Nagar to Millennium City Centre (about 1 hour), then an auto home. About 1 hr 15 min."
    }
  },
  {
    "id": "dec-30",
    "label": "Wed 30 Dec",
    "color": "#4fb0a5",
    "title": "Sarojini and Sadar Bazar, then an early night",
    "when": "Wednesday. A short day before New Year's Eve.",
    "summary": "Sarojini in the morning and lunch there, back to Gurugram for Sadar Bazar, home by early evening.",
    "stops": [
      {
        "time": "11:10 to 12:45",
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
        "time": "12:45 to 13:30",
        "name": "Lunch in Sarojini Nagar",
        "kind": "food"
      },
      {
        "time": "14:45 to 16:30",
        "name": "Sadar Bazar, Gurugram",
        "kind": "market",
        "mode": "metro",
        "leg": "Walk 5 min to Sarojini Nagar station, Pink Line 1 stop to INA, Yellow Line to Millennium City Centre (about 45 min), then an auto, about 10 min (3 km). About 1 hr 10 min.",
        "note": "Old Gurgaon's bazaar for fabric, sarees, juttis and jewellery, cheap and crowded. Most shops about 10 or 11 AM to 8 or 9 PM. There's no agreed weekly off (Monday is given most often), so call a shop first (magicpin, Dec 2026). Carry cash.",
        "warn": true,
        "lat": 28.4612568,
        "lng": 77.0298192,
        "maps": "https://www.google.com/maps/search/?api=1&query=Sadar%20Bazar%20Gurugram&query_place_id=ChIJPaNVpzYYDTkRkr0CUHfsKs4"
      }
    ],
    "homeLeg": {
      "mode": "auto",
      "text": "Auto home, about 20 min (6 km). No metro runs this way."
    }
  },
  {
    "id": "dec-31",
    "label": "Thu 31 Dec",
    "color": "#5b9bd5",
    "title": "New Year's Eve",
    "when": "Thursday",
    "start": "Easy daytime",
    "summary": "Nothing planned in the day, so you're fresh for the night.",
    "stops": [
      {
        "time": "Daytime",
        "name": "Take it easy",
        "kind": "slot",
        "note": "If you head into central Delhi: last year Delhi Police stopped cars entering Connaught Place from 7 PM on Dec 31 and asked India Gate visitors to use public transport (DNA, 30 Dec 2025). This year's advisory isn't out yet, so plan on the metro."
      },
      {
        "time": "Evening",
        "name": "New Year's Eve plans",
        "kind": "slot",
        "note": "Open slot: picks coming."
      }
    ],
    "homeLeg": null
  },
  {
    "id": "jan-1",
    "label": "Fri 1 Jan",
    "color": "#b07a5a",
    "title": "New Year's Day",
    "when": "Friday",
    "start": "Easy day",
    "summary": "Sleep in and keep it close by. Make it an early night.",
    "stops": [
      {
        "time": "Afternoon",
        "name": "Something easy nearby",
        "kind": "slot",
        "note": "Open slot. Monuments and malls get New Year's Day crowds. A good day for any \"if you're nearby\" stop you skipped."
      }
    ],
    "homeLeg": null
  },
  {
    "id": "jan-2",
    "label": "Sat 2 Jan",
    "color": "#8a8f98",
    "title": "Travel day",
    "when": "Saturday morning",
    "start": "Travel day",
    "summary": "Nothing planned.",
    "stops": [],
    "homeLeg": null
  }
];

export const ROUTE_NOTES = {
  "before": [
    "Biennale pass: the biennale stops fall on 26 to 29 Dec. Passes are Rs 100 a day, Rs 200 for three days and Rs 400 a week, per person (Time Out and Outlook Traveller), booked on the official biennale site; check whether the three-day pass has to run on back-to-back days. The official site says no separate monument ticket is needed; the National Museum may still charge its own Rs 100.",
    "If you're nearby: the dashed stops with no time are the biennale venues ranked 8 to 14, plus Bygone Echoes. The day's times work without them, so add one only when you have time to spare.",
    "Why this order: 28 Dec is a Monday, when Red Fort, the National Gallery, the National Museum and Sarojini are shut, so it gets the one day with none of them. Khan Market, Janpath and Palika shut on Sundays, so they're on Saturday 26. Nizamuddin's big qawwali night is Thursday, which is New Year's Eve, so it's a regular evening qawwali on Sunday 27.",
    "Christmas weekend: 26 and 27 Dec will be busy, especially CP, Khan Market and the monuments. Starting at 10 AM helps.",
    "Getting around: walk where it's close, metro where a station is walkable or a short auto away, and a cab or auto only where there's no sensible metro. Each leg says which, and why when it's a cab.",
    "Metro card: one Delhi Metro smart card works on the Gurugram Rapid Metro too. Delhi Metro trips cost Rs 11 to 64 (Aug 2025 fares); the card takes 10% off, and 20% off before 8 AM, 12 to 5 PM and after 9 PM. Rapid Metro is mostly Rs 20 and runs about 6 AM to 10 PM, so evenings home use the Yellow Line to Millennium City Centre and a short auto.",
    "Open slots: Christmas Eve, Christmas Day, New Year's Eve and New Year's Day have open slots. The picks get added once they're settled.",
    "Times are rough: metro times include walking and changes; cab and auto times assume normal daytime traffic, and Delhi evenings can add 20 to 30 minutes. The lines on the map join the stops in order; they aren't the exact road, and the dashed line is the trip home."
  ],
  "leftOff": [
    "Biennale venues ranked 15 to 23: Barakhamba Tomb, Sakri Gumti, Chhoti Gumti, Sabz Burj, India Habitat Centre, Qila Rai Pithora, National School of Drama, Sangeet Natak Akademi and Sundar Nursery. Ferozeshah Kotla is off too; it's only in press lists, not on the official venue page.",
    "Laxmi Nagar / Ramesh Park: Virat Kohli's chole bhature place is Rama Chole Bhature on Jail Road, Tilak Nagar, in West Delhi, about 17 km from Laxmi Nagar in East Delhi. So by your rule it's off. It's about 5 km from Gandhi Nagar if you want it on 29 Dec anyway.",
    "Ambience Mall, Vasant Kunj: dropped, because the ice rink is at Ambience Mall Gurugram, which is on 28 Dec."
  ],
  "unconfirmed": [
    "Red Fort and the National Gallery usually shut on Mondays. The biennale site doesn't say whether that holds now, so neither is on 28 Dec.",
    "National Gallery: Time Out says 10 AM to 6 PM with a Rs 20 ticket, the biennale site says 10 AM to 9 PM, and no report gives a price for the Van Gogh show.",
    "The biennale site gives no hours for IGNCA, Lalit Kala Akademi or Mehrauli.",
    "Bygone Echoes showed as temporarily closed on Google Maps on 22 Dec, and Revival on 12 Dec.",
    "Meherchand Market and Dhan Mill: hours and days off vary by shop.",
    "Sadar Bazar, Gurugram: no agreed weekly off; Monday is given most often.",
    "iSkate's sessions and price come from magicpin (updated Apr 2026); call before going.",
    "This year's New Year's Eve traffic rules for central Delhi aren't out yet."
  ],
  "sources": "Sources: indiabiennale.culture.gov.in venue page, Time Out Delhi (Dec 2026), Outlook Traveller, LBB, magicpin (Sadar Bazar, iSkate), Rana Safvi and The Patriot (Shah-e-Mardan), DNA (New Year's Eve traffic, Dec 2025), Business Standard, India Art Review and Abir Pothi (Van Gogh show), The Daily Star, The Better India, Housing.com, Wikipedia (metro stations and Nizamuddin Dargah), Google Maps (map pins and shop status), yometro.com, Free Press Journal (metro fares), nizamuddinaulia.org (qawwali timing) and the December shopping research. Checked 22 Dec 2026. Nothing booked."
};
