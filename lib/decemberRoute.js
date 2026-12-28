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
export const ROUTE_PLACE_COUNT = 56;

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
        "time": "",
        "name": "Got Tea photobooth",
        "kind": "food",
        "optional": true,
        "note": "Bubble tea cafe on the first floor of Galleria Market, with a wall of guests' photobooth pictures. One of the 10 best photobooths in a saved post. Open to 1 AM on Google Maps (24 Dec). A minute's walk from Jalsa.",
        "lat": 28.467187,
        "lng": 77.081688,
        "maps": "https://www.google.com/maps/search/?api=1&query=Got%20Tea%2C%20Galleria%20Market%2C%20Gurugram",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/DcaqWHEEU7d/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/Dg8E_4WEsm0/"
          }
        ]
      },
      {
        "time": "",
        "name": "Butter Hands",
        "kind": "food",
        "optional": true,
        "note": "Big, gooey New York style cookies and hot chocolate, in the same market as Jalsa. Open to 12:15 AM on Google Maps (24 Dec).",
        "lat": 28.467187,
        "lng": 77.081937,
        "maps": "https://www.google.com/maps/search/?api=1&query=Butter%20Hands%2C%20Galleria%20Market%2C%20Gurugram",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/DaPXiW7kVT9/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/DfR4YDSBglk/"
          }
        ]
      },
      {
        "time": "",
        "name": "Pizzeria Da Susy",
        "kind": "food",
        "optional": true,
        "note": "On two of our saved pizza lists, about 150 m from Galleria in Crosspoint Mall. About Rs 2,200 for two without drinks, open to 10:15 PM (Google Maps, 24 Dec), so it's a swap for dinner rather than a stop after it.",
        "lat": 28.468312,
        "lng": 77.082937,
        "maps": "https://www.google.com/maps/search/?api=1&query=Pizzeria%20da%20Susy%2C%20Crosspoint%20Mall%2C%20Gurugram",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/Df-UHqgM2KS/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/DQgxg-HEtz6/"
          }
        ]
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
        "time": "",
        "name": "Lair",
        "kind": "bar",
        "optional": true,
        "note": "Speakeasy style cocktail bar using regional Indian ingredients, with pan Asian plates, in Global Foyer Mall. About Rs 4,000 for two. Opens 6 PM.",
        "lat": 28.4605486,
        "lng": 77.0951172,
        "maps": "https://www.google.com/maps/search/?api=1&query=Lair%2C%20Global%20Foyer%20Mall%2C%20Golf%20Course%20Road%2C%20Gurugram",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DguIQQmSBi0/"
          }
        ]
      },
      {
        "time": "",
        "name": "Kuuraku",
        "kind": "food",
        "optional": true,
        "note": "Japanese yakitori on the ground floor of the same mall: the grilled chicken skewers are the signature. About Rs 1,400 to 1,800 for two (LBB). Reopens 6 PM after lunch (Google Maps, 24 Dec). No saved reel names it, so there's no reel link.",
        "lat": 28.4607,
        "lng": 77.0954,
        "maps": "https://www.google.com/maps/search/?api=1&query=Kuuraku%2C%20Global%20Foyer%20Mall%2C%20Golf%20Course%20Road%2C%20Gurugram"
      },
      {
        "time": "From 18:15",
        "name": "Christmas evening",
        "kind": "slot",
        "note": "Open slot: dinner nearby on Golf Course Road, or stay for the 19:30 show. Lair and Kuuraku, above, are about 1 km away."
      }
    ],
    "homeLeg": null
  },
  {
    "id": "dec-26",
    "label": "Sat 26 Dec",
    "color": "#9a83c9",
    "title": "Kamla Nagar, Majnu ka Tilla, Red Fort, Gauri Shankar Mandir, Noe 921",
    "when": "Saturday. Christmas weekend, so expect crowds.",
    "summary": "Kamla Nagar shopping until about 3, the monastery and the shops of Majnu ka Tilla, hot pot, the biennale shows at Red Fort in the evening, Gauri Shankar Mandir, then one drink at the hidden bar Noe 921.",
    "stops": [
      {
        "time": "11:30 to 15:00",
        "name": "Kamla Nagar Market",
        "kind": "market",
        "mode": "metro",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line straight to Vishwavidyalaya (about 1 hr), then an e-rickshaw, about 5 min. About 1 hr 30 min in all.",
        "note": "Student market by DU North Campus: cheap kurtis, co-ords, junk jewellery, bags, shoes and street food, plus brand stores round the Gol Chakkar. About 10 AM to 10 PM, shut Mondays. Bargain at the stalls. Oasis Baklawa (have the carrot baklawa) and a Memo4frame photobooth both have branches here.",
        "lat": 28.6781148,
        "lng": 77.2062755,
        "maps": "https://www.google.com/maps/search/?api=1&query=Kamla%20Nagar%20Market&query_place_id=ChIJieZBypr9DDkRb7OrtkqbUIk",
        "reels": [
          {
            "label": "Oasis Baklawa reel",
            "url": "https://www.instagram.com/p/DJWnT0LSCSk/"
          },
          {
            "label": "Memo4frame reel 1",
            "url": "https://www.instagram.com/p/DQb8yybE8qG/"
          },
          {
            "label": "Memo4frame reel 2",
            "url": "https://www.instagram.com/p/DcaqWHEEU7d/"
          }
        ]
      },
      {
        "time": "",
        "name": "Bille Di Hatti or Chache Di Hatti",
        "kind": "food",
        "note": "A small plate of chole puri at Bille Di Hatti, or chole bhature at Chache Di Hatti on Bungalow Road, if you want something to eat before the hot pot at about 5:40. Both often sell out by 1 to 2 PM.",
        "warn": true,
        "lat": 28.6815564,
        "lng": 77.2018005,
        "maps": "https://www.google.com/maps/search/?api=1&query=Bille%20Di%20Hatti%2C%20Kamla%20Nagar%2C%20Delhi",
        "reels": [
          {
            "label": "Bille Di Hatti reel",
            "url": "https://www.instagram.com/p/DJWnT0LSCSk/"
          },
          {
            "label": "Chache Di Hatti reel",
            "url": "https://www.instagram.com/p/Dedx70CPQyw/"
          }
        ],
        "optional": true
      },
      {
        "time": "15:15 to 18:30",
        "name": "Majnu ka Tilla: monastery, shopping, then hot pot",
        "kind": "market",
        "note": "The Tibetan monastery first: LBB lists 9 AM to 9 PM, but one source says it shuts at 5, so go there straight away. Then shopping in the lanes: Jeju (Korean skincare, 11 AM to 10 PM), Koja (Korean beauty and stationery, 10 AM to 9 PM), My Collection (clothes, 10 AM to 9 PM), Den Sneakers (8 AM to 9 PM) and the thrift and silver jewellery stalls (LBB, Outlook Traveller). Gaga photobooth (Rs 200, open to 9 PM) or the Memo4frame booth. About 5:40, hot pot at Hot Pot Restaurant, 3rd floor of Tibet Plaza: build your own hot pot (open to 11 PM, Google Maps 26 Dec). Wongdhen Cafe for the Japanese mango sando, and Uncle Wang's momos if you have room before it closes at 6:30 PM.",
        "leg": "Auto or e-rickshaw from Kamla Nagar, about 15 min (3.5 km).",
        "lat": 28.70137,
        "lng": 77.22816,
        "maps": "https://www.google.com/maps/search/?api=1&query=New%20Aruna%20Colony%20Majnu%20ka%20Tilla&query_place_id=ChIJn2VNi8X9DDkRSMyMvZOwp5w",
        "mode": "auto",
        "reels": [
          {
            "label": "Uncle Wang's 1",
            "url": "https://www.instagram.com/p/DJWnT0LSCSk/"
          },
          {
            "label": "Uncle Wang's 2",
            "url": "https://www.instagram.com/p/DZ4cItAvMpb/"
          },
          {
            "label": "Gaga photobooth",
            "url": "https://www.instagram.com/p/DcaqWHEEU7d/"
          },
          {
            "label": "Memo4frame 1",
            "url": "https://www.instagram.com/p/DQb8yybE8qG/"
          },
          {
            "label": "Memo4frame 2",
            "url": "https://www.instagram.com/p/DcaqWHEEU7d/"
          },
          {
            "label": "Wongdhen Cafe",
            "url": "https://www.instagram.com/p/DaPXiW7kVT9/"
          },
          {
            "label": "Hotpot",
            "url": "https://www.instagram.com/p/DgkLOdcy5om/"
          },
          {
            "label": "Koja",
            "url": "https://www.instagram.com/p/DcaqWHEEU7d/"
          }
        ]
      },
      {
        "time": "",
        "name": "Romeo and Juliet Cafe",
        "kind": "food",
        "note": "Coffee on the 5th floor of Tara House, Wing A, looking out at Signature Bridge, a few minutes' walk in the colony. Sunset is about 5:30 PM, so go before the hot pot if you can. Google Maps shows it open to 11:30 PM today, 4.6 stars. If it's full, Kurama's rooftop is the backup.",
        "lat": 28.702467,
        "lng": 77.2288166,
        "maps": "https://www.google.com/maps/search/?api=1&query=Romeo%20and%20Juliet%20Cafe%2C%20Tara%20House%2C%20Majnu%20ka%20Tilla",
        "optional": true
      },
      {
        "time": "",
        "name": "Gatsby Coffee Company",
        "kind": "food",
        "optional": true,
        "note": "24 Sham Nath Marg, Civil Lines, about 2 km from Majnu ka Tilla. The Christmas market in the reel was on 13 Dec and is over, but the cafe is open to 10:30 PM. About Rs 800 for two.",
        "lat": 28.683312,
        "lng": 77.222188,
        "maps": "https://www.google.com/maps/search/?api=1&query=Gatsby%20Coffee%20Company%2C%20Sham%20Nath%20Marg%2C%20Civil%20Lines",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DgnKJn9R_Y_/"
          }
        ]
      },
      {
        "time": "",
        "name": "Hudson Lane: Dam Frites",
        "kind": "market",
        "note": "Only if you have the energy: a detour of about 1 hr 15 min from Majnu ka Tilla (e-rickshaw to Vidhan Sabha, Yellow Line 2 stops to GTB Nagar). A cafe lane by DU North Campus, with places like Big Yellow Door and Cafeteria & Co. Most cafes are open about noon to 11 PM, every day. Busy at weekends. Dam Frites (Amsterdam fries with 12 dips, from 2 PM) is here. Frullato's Hudson Lane shop has closed for good, but its Connaught Place branch (Municipal Market, near Kake Da Hotel) is open from 11 AM. Dam Frites didn't come up on Google Maps, so check its Instagram before you go.",
        "lat": 28.6945935,
        "lng": 77.2053054,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hudson%20Lane&query_place_id=ChIJdadlefL9DDkRg4W6HR6xnfM",
        "reels": [
          {
            "label": "Dam Frites",
            "url": "https://www.instagram.com/p/DaPXiW7kVT9/"
          },
          {
            "label": "Frullato (now in Connaught Place)",
            "url": "https://www.instagram.com/p/DguK0sGJrNm/"
          }
        ],
        "optional": true
      },
      {
        "time": "19:15 to 20:30",
        "name": "Red Fort",
        "kind": "biennale",
        "note": "Biennale shows here: The Shift by Arthat Studio (a figure that turns into a galaxy as you walk round it), Indigo: The Blue Gold by Shelly Jyoti, and Inheritance: Present Tense, which runs to 3 Jan (Outlook Traveller). Entry needs the biennale pass (Time Out). Open every day to 9 PM since Feb 2026 (Business Today). No source gives a last entry time, so try to be in by 7:30.",
        "leg": "E-rickshaw to Vidhan Sabha, Yellow Line 2 stops to Kashmere Gate, Violet Line 1 stop to Lal Qila, then walk 5 min (400 m). About 40 min.",
        "lat": 28.65583,
        "lng": 77.24083,
        "maps": "https://www.google.com/maps/search/?api=1&query=Red%20Fort%2C%20Delhi",
        "mode": "metro"
      },
      {
        "time": "20:40 to 21:00",
        "name": "Gauri Shankar Mandir",
        "kind": "visit",
        "mode": "walk",
        "leg": "Walk west along Chandni Chowk, about 10 min (800 m).",
        "note": "Old Shiva temple on Chandni Chowk, rebuilt in 1761. Couples who visit together are believed never to part. Google Maps lists it open 5 to 10 AM and 5 to 10 PM. Leave shoes outside.",
        "lat": 28.655937,
        "lng": 77.235687,
        "maps": "https://www.google.com/maps/search/?api=1&query=Shri%20Gauri%20Shankar%20Temple%2C%20Chandni%20Chowk",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DgpJcvNskiQ/"
          }
        ]
      },
      {
        "time": "21:40 to 22:40",
        "name": "Noe 921",
        "kind": "bar",
        "mode": "cab",
        "leg": "Cab from Chandni Chowk, about 40 min (11 km).",
        "note": "A hidden bar in Hotel Diplomat: walk past the pebble courtyard to two doors. One is a restroom, the other is the speakeasy, where bartenders mix drinks from flavours you pick. Open every day, 7 to 11:30 PM (Google Maps and EazyDiner, 26 Dec). Kept to an hour so tomorrow's 10 AM start stays easy.",
        "lat": 28.6065981,
        "lng": 77.1883626,
        "maps": "https://www.google.com/maps/search/?api=1&query=Noe%2C%20Hotel%20Diplomat%2C%20Sardar%20Patel%20Marg%2C%20Chanakyapuri",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DXhF7HUE7OQ/"
          }
        ]
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "Auto to Lok Kalyan Marg station (about 3 km), Yellow Line to Millennium City Centre, then an auto home. About 1 hr 10 min, or about 45 min by cab."
    }
  },
  {
    "id": "dec-27",
    "label": "Sun 27 Dec",
    "color": "#7fab7a",
    "title": "Meherchand, Lodhi, Safdarjung, Purana Qila, Humayun's Tomb, Nizamuddin, Noe 921",
    "when": "Sunday. Khan Market, Janpath and Palika shut today, so none are on it.",
    "summary": "A late start: Meherchand Market with a Juneja's roll for lunch, Lodhi Garden, Safdarjung Tomb, Purana Qila before its inner spots close, Humayun's Tomb at sunset, Nizamuddin Dargah, then drinks at the hidden bar Noe 921, home before 11:45.",
    "stops": [
      {
        "time": "13:30 to 14:45",
        "name": "Meherchand Market and Juneja's malai tikka roll for lunch",
        "kind": "market",
        "mode": "metro",
        "leg": "Yellow Line from Millennium City Centre straight to Jor Bagh, about 40 min, then an auto, about 5 min (2 km).",
        "note": "Designer and indie boutiques, home decor and cafes near the Lodhi Art District murals. Hours vary by shop, and redevelopment has shut some units, so check the shop you want. Lunch is Juneja's (74 Lodhi Road): the malai tikka roll and the butter chicken roll. Google Maps lists it 11:30 AM to 4 PM, then 6 to 11 PM.",
        "warn": true,
        "lat": 28.5860181,
        "lng": 77.2279415,
        "maps": "https://www.google.com/maps/search/?api=1&query=Meharchand%20Market&query_place_id=ChIJmSRmlvDiDDkR4mlBT67oAco",
        "reels": [
          {
            "label": "Juneja's reel 1",
            "url": "https://www.instagram.com/p/DgXsDpih0go/"
          },
          {
            "label": "Juneja's reel 2",
            "url": "https://www.instagram.com/p/De94_eiz-Mq/"
          },
          {
            "label": "Juneja's reel 3",
            "url": "https://www.instagram.com/p/DgTwArVT9mz/"
          }
        ]
      },
      {
        "time": "14:55 to 15:25",
        "name": "Lodhi Garden",
        "kind": "biennale",
        "note": "Biennale hours 10 AM to 8 PM.",
        "leg": "Auto, about 5 min (1.5 km), or a 15 min walk to the Lodhi Road gate.",
        "lat": 28.5931,
        "lng": 77.21968,
        "maps": "https://www.google.com/maps/search/?api=1&query=Lodhi%20Garden%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "15:25 to 15:55",
        "name": "Safdarjung Tomb",
        "kind": "biennale",
        "note": "Biennale venue. Open 7 AM to 9 PM.",
        "warn": false,
        "lat": 28.58938,
        "lng": 77.21059,
        "maps": "https://www.google.com/maps/search/?api=1&query=Safdarjung%20Tomb%2C%20New%20Delhi",
        "mode": "walk",
        "leg": "Walk about 10 min (1 km) from Lodhi Garden's west end along Lodhi Road."
      },
      {
        "time": "16:20 to 17:05",
        "name": "Purana Qila",
        "kind": "biennale",
        "note": "The main biennale venue. The Qila-i-Kuhna mosque and Bada Darwaza are listed on Google Maps as closing at 6 PM, so see those first. The fort itself shows open to 10 PM today (27 Dec).",
        "leg": "Auto or cab, about 15 to 20 min (6 km).",
        "lat": 28.60944,
        "lng": 77.24417,
        "maps": "https://www.google.com/maps/search/?api=1&query=Purana%20Qila%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "17:20 to 18:05",
        "name": "Humayun's Tomb",
        "kind": "biennale",
        "note": "Open to 9 PM (ASI's extended hours). Sunset is around 5:30 PM, so you see it in the last of the light and then lit up. Ticket counters have been reported to shut around 6 PM (The Patriot, 2025), so have your biennale pass or ticket on your phone.",
        "leg": "Auto, about 10 min (2.5 km).",
        "lat": 28.59328,
        "lng": 77.25069,
        "maps": "https://www.google.com/maps/search/?api=1&query=Humayun's%20Tomb%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "18:15 to 19:00",
        "name": "Hazrat Nizamuddin Dargah",
        "kind": "visit",
        "note": "Where Kun Faya Kun from Rockstar was shot (Wikipedia). No qawwali today: it's on Thursdays, after the sunset prayer. Dress modestly, cover your heads and leave shoes outside. Women sit in a separate section and traditionally don't enter the inner tomb. Open 5:30 AM to 10 PM (Time Out).",
        "leg": "Auto, about 5 min (1.5 km), then a short walk through the lane.",
        "lat": 28.5914,
        "lng": 77.24197,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hazrat%20Nizamuddin%20Dargah%2C%20New%20Delhi",
        "mode": "auto"
      },
      {
        "time": "19:40 to 22:15",
        "name": "Noe 921",
        "kind": "bar",
        "mode": "cab",
        "leg": "Cab from Nizamuddin, about 25 to 30 min (9 km).",
        "note": "A hidden bar in Hotel Diplomat: walk past the pebble courtyard to two doors. One is a restroom, the other is the speakeasy, where bartenders mix drinks from flavours you pick. Google Maps and EazyDiner listed it open every day, 7 to 11:30 PM (26 Dec), but nothing confirms the bar's own Sunday hours, so call ahead and reserve. Leave by 10:15 to be home before 11:45.",
        "lat": 28.6065981,
        "lng": 77.1883626,
        "maps": "https://www.google.com/maps/search/?api=1&query=Noe%2C%20Hotel%20Diplomat%2C%20Sardar%20Patel%20Marg%2C%20Chanakyapuri",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DXhF7HUE7OQ/"
          }
        ]
      }
    ],
    "homeLeg": {
      "mode": "cab",
      "text": "Cab home from Chanakyapuri, about 45 min, so you're home by about 11 PM. The Rapid Metro stops running at about 10 PM."
    },
    "start": "Board the Yellow Line at Millennium City Centre about 12:30 PM"
  },
  {
    "id": "dec-28",
    "label": "Mon 28 Dec",
    "color": "#d96e88",
    "title": "Sadar Bazar, Dhan Mill, then dinner in Hauz Khas",
    "when": "Monday. Most stops are open; Sadar Bazar's Monday hours aren't certain.",
    "summary": "A late start: street shopping at Sadar Bazar in Gurugram, Dhan Mill for Mirchi by Kim and a late lunch, then an easy evening: dinner at Casa Pasta Bar (or Zuru Zuru from 7) and drinks at Fire Exit if you feel like it. Hauz Khas Village and Qutub Minar moved to Wednesday.",
    "stops": [
      {
        "time": "14:45 to 15:30",
        "name": "Sadar Bazar, Gurugram, street shopping",
        "kind": "market",
        "mode": "auto",
        "leg": "Auto from Sector 43, about 20 min (6 km). No metro runs this way.",
        "note": "Old Gurgaon's street bazaar for cheap clothes, fabric, sarees, juttis and jewellery, crowded and bargain-friendly. Snack at the street stalls; lunch is at Dhan Mill. Google Maps lists it open on Mondays, but one guide gives Monday as its weekly off, so some shops may be shut. Most shops about 10 or 11 AM to 8 or 9 PM. Carry cash.",
        "warn": true,
        "lat": 28.4612568,
        "lng": 77.0298192,
        "maps": "https://www.google.com/maps/search/?api=1&query=Sadar%20Bazar%20Gurugram&query_place_id=ChIJPaNVpzYYDTkRkr0CUHfsKs4"
      },
      {
        "time": "16:15 to 17:15",
        "name": "Dhan Mill Compound: Mirchi by Kim first (must-go), then lunch",
        "kind": "market",
        "note": "Must-go first: Mirchi by Kim, Shed No. 15. Kimaya Singh's maximalist label: hand-beaded chilli tanks, crystal bags shaped like snack packets and Kurkure-print denim, in its first flagship, opened early December (t2online). I couldn't find its own hours; the compound is listed open to 10:30 PM. Pieces are mostly made to order, so ask what's ready to take home. Then lunch at CAARA inside Ogaan, No. 40 (Google: daily 10 AM to 10 PM, 4.1 stars). Backup: The Palette Cafe in the compound (Google: daily 11 AM to 11 PM). Other designer stores run about 11 AM to 7 or 8:30 PM. Quick Brown Fox, from your saved post, shows as permanently closed here on Google Maps (28 Dec); its open branch is in Hauz Khas Market, listed below for the evening.",
        "leg": "Auto to Millennium City Centre metro, about 10 min (3 km), Yellow Line to Chhatarpur (about 20 min), then walk about 15 min (1 km) or a short auto. About 45 min.",
        "lat": 28.5035857,
        "lng": 77.185611,
        "maps": "https://www.google.com/maps/search/?api=1&query=The%20Dhan%20Mill%20Compound&query_place_id=ChIJe5T6xiIeDTkRi6sHjwlQvqo",
        "mode": "metro",
        "warn": true,
        "reels": [
          {
            "label": "Mirchi by Kim on Instagram",
            "url": "https://www.instagram.com/mirchibykim/"
          },
          {
            "label": "Quick Brown Fox saved post",
            "url": "https://www.instagram.com/p/DgulUa5Eu05/"
          }
        ]
      },
      {
        "time": "17:45 to 19:00",
        "name": "Casa Pasta Bar, Hauz Khas Market",
        "kind": "food",
        "note": "Dinner now: pasta bar on the first floor of G-9, Hauz Khas Market. Lamb ragu pappardelle, burrata and the tiramisu get the most praise. Google lists it open Monday 1 to 11 PM. About Rs 3,000 for two.",
        "lat": 28.5507,
        "lng": 77.2051,
        "maps": "https://www.google.com/maps/search/?api=1&query=Casa%20Pasta%20Bar%2C%20G-9%20Hauz%20Khas%20Market",
        "reels": [
          {
            "label": "Saved post",
            "url": "https://www.instagram.com/p/DgZpMfNFOxQ/"
          }
        ],
        "mode": "cab",
        "leg": "Cab or auto from Dhan Mill, about 25 min (8 km)."
      },
      {
        "time": null,
        "name": "Zuru Zuru",
        "kind": "food",
        "note": "The other dinner option: ramen in Shahpur Jat, about 10 min by auto from Hauz Khas Market. Google lists it 1 to 4 PM and 7 to 10:30 PM, so it reopens at 7. Tiny, so call ahead. About Rs 1,000 to 1,500 a person.",
        "lat": 28.547438,
        "lng": 77.216437,
        "maps": "https://www.google.com/maps/search/?api=1&query=Zuru%20Zuru%2C%20DDA%20Market%2C%20Shahpur%20Jat",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/Dgh7w7xR0in/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/DgZpMfNFOxQ/"
          }
        ],
        "optional": true
      },
      {
        "time": null,
        "name": "Quick Brown Fox, Hauz Khas Market",
        "kind": "food",
        "optional": true,
        "note": "Coffee roastery cafe, Delhi's only entry in the Asia-Pacific 100 Best Coffee Shops 2026 (your saved post). Try the Spanish iced latte. Third floor, E-17, Hauz Khas Market, about 10 min by auto from the village. Google Maps lists it open to 11 PM. About Rs 1,500 for two.",
        "lat": 28.5513048,
        "lng": 77.2083943,
        "maps": "https://www.google.com/maps/search/?api=1&query=Quick%20Brown%20Fox%20Coffee%20Roasters%2C%20E-17%20Hauz%20Khas%20Market",
        "reels": [
          {
            "label": "Saved post",
            "url": "https://www.instagram.com/p/DgulUa5Eu05/"
          }
        ]
      },
      {
        "time": null,
        "name": "Fire Exit by Zura, Humayunpur",
        "kind": "bar",
        "note": "Optional drinks after dinner: rooftop bar opposite Deer Park in Humayunpur with heaters and an arcade, about 10 min by auto from Hauz Khas Market. About Rs 2,500 for two. Google Maps lists no hours, so call first. Backup: Rude Chef in Humayunpur, which Google lists open Monday 1 to 10:30 PM.",
        "warn": true,
        "lat": 28.5592253,
        "lng": 77.1958245,
        "maps": "https://www.google.com/maps/search/?api=1&query=Fire%20Exit%2C%20Humayunpur%2C%20Safdarjung%20Enclave",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/DgUgg1jpjl3/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/DeH1_HUzbaS/"
          }
        ],
        "optional": true
      },
      {
        "time": "",
        "name": "The Piano Man Jazz Club",
        "kind": "bar",
        "optional": true,
        "note": "Live jazz, a minute's walk from Fire Exit in Safdarjung Enclave. From your Google list. Google Maps lists it open daily 1 PM to 1 AM, and it needs a reservation. Monday's line-up isn't checked.",
        "lat": 28.5595834,
        "lng": 77.19693,
        "maps": "https://www.google.com/maps/search/?api=1&query=The%20Piano%20Man%20Jazz%20Club%2C%20Safdarjung%20Enclave"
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
      }
    ],
    "homeLeg": {
      "mode": "cab",
      "text": "Cab home from Hauz Khas, about 45 min. Or an auto to Green Park station, the Yellow Line to Millennium City Centre and an auto home, about 1 hr."
    },
    "start": "Leave Sector 43 at about 2:15 PM"
  },
  {
    "id": "dec-29",
    "label": "Tue 29 Dec",
    "color": "#ef9c62",
    "title": "Chandni Chowk, Van Gogh, Janpath, Palika, Cremeborne, Khan Market, 4S",
    "when": "Tuesday",
    "summary": "A long morning shopping in Chandni Chowk, starting with the silver lane, lunch there, the National Gallery's Van Gogh show, Janpath and Palika before the stalls close, dessert at Cremeborne in CP, dinner at Khan Market, then 4S in Defence Colony till it closes.",
    "stops": [
      {
        "time": "11:20 to 12:25",
        "name": "Dariba Kalan (silver lane)",
        "kind": "market",
        "mode": "metro",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line straight to Chandni Chowk (about 50 min), then an e-rickshaw or a 10 min walk. About 1 hr 20 min in all.",
        "note": "Old Delhi's silver jewellery lane: rings, earrings, anklets, bangles and nose pins, and many shops will make a custom piece. Rings from about Rs 250, earrings from about Rs 450 (LBB). Ask for the 92.5 hallmark and a bill, and bargain on the making charge, not the silver weight. Shops LBB names: Dau Dayal & Co, Jain Silver Arts, Regalia Jewellery House. About 11 AM to 7 PM, shut Sundays (LBB).",
        "lat": 28.6563,
        "lng": 77.2326,
        "maps": "https://www.google.com/maps/search/?api=1&query=Dariba%20Kalan&query_place_id=ChIJm_kAkhv9DDkR7We8MNL7Zkc"
      },
      {
        "time": "12:25 to 13:15",
        "name": "Kinari Bazaar",
        "kind": "market",
        "mode": "walk",
        "leg": "Dariba Kalan runs into it, about 3 min.",
        "note": "The lane for gota, lace, zari borders, beads, latkans and little potli pouches. Bead necklaces from Rs 30, latkans from Rs 50, pouches from Rs 60 (LBB). LBB picks: Meerut Gota Store and Nagneshi Beads. About 11 AM to 8 PM, shut Sundays. Very crowded, so keep phones and wallets close.",
        "lat": 28.6569,
        "lng": 77.2318,
        "maps": "https://www.google.com/maps/search/?api=1&query=Kinari%20Bazar&query_place_id=ChIJax5WRxr9DDkRJKCURKIjmTo"
      },
      {
        "time": "",
        "name": "Katra Neel",
        "kind": "market",
        "optional": true,
        "note": "Fabric, saree and lehenga lanes a few minutes along Chandni Chowk, if she wants fabric or a festive outfit. Shops LBB names: Navprit Textiles, Aarekhi, Chandra Fashions. 11 AM to 8 PM, shut Sundays (LBB).",
        "lat": 28.6573,
        "lng": 77.2276,
        "maps": "https://www.google.com/maps/search/?api=1&query=Katra%20Neel&query_place_id=ChIJpcmCMxD9DDkRiffT4bSHGRo"
      },
      {
        "time": "13:20 to 14:05",
        "name": "Lunch in Chandni Chowk",
        "kind": "food",
        "mode": "walk",
        "leg": "Walk, a few minutes. Paranthe Wali Gali is right by Kinari Bazaar."
      },
      {
        "time": "14:40 to 16:00",
        "name": "National Gallery of Modern Art",
        "kind": "biennale",
        "note": "The Van Gogh and Dutch Masters show (The Peat Barge and 60+ Dutch works) runs to 4 Apr 2027. Shut Mondays. Closing time is unclear: Incredible India says 5 PM, Time Out 6 PM and the biennale site 9 PM, so it comes straight after lunch. Rs 20 ticket (Time Out); no report says whether the Van Gogh show has its own ticket, so ask at the gate.",
        "leg": "Walk to Chandni Chowk station, Yellow Line to Central Secretariat (about 15 min), then an auto to Jaipur House by India Gate, about 10 min (2.5 km). About 35 min.",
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
        "note": "About 15 min walk (1.5 km) from the National Gallery. Add about 1 hour. Shut Mondays, and hours vary by day, so check before adding it. May need its own Rs 100 ticket.",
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
        "time": "16:15 to 17:15",
        "name": "Janpath and Tibetan Market",
        "kind": "market",
        "note": "Shut Sundays. Street stalls pack up by about 6:30 PM, so it comes before Palika.",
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
        "time": "17:20 to 17:55",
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
        "time": "",
        "name": "Keopic photobooth",
        "kind": "food",
        "optional": true,
        "note": "In The Colonnade, B Block, Connaught Place, about 5 min walk from Palika. Black and white film-style photo strips. Open to 11:30 PM (Google Maps, 24 Dec). Add about 20 min.",
        "lat": 28.6340719,
        "lng": 77.2187798,
        "maps": "https://www.google.com/maps/search/?api=1&query=Keopic%20Photobooth%2C%20The%20Colonnade%2C%20Connaught%20Place",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DcaqWHEEU7d/"
          }
        ]
      },
      {
        "time": "",
        "name": "Kwality",
        "kind": "food",
        "optional": true,
        "note": "Regal Building, about 5 min walk from Palika. Go for the Rawalpindi chole bhature. About Rs 4,000 for two, open to 11 PM. A swap for dinner at Khan Market if you'd rather eat here.",
        "lat": 28.6299022,
        "lng": 77.2173359,
        "maps": "https://www.google.com/maps/search/?api=1&query=Kwality%2C%20Regal%20Building%2C%20Connaught%20Place",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/DJWnT0LSCSk/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/DdmR0UgSEDg/"
          }
        ]
      },
      {
        "time": "17:55 to 18:20",
        "name": "Cremeborne",
        "kind": "food",
        "mode": "walk",
        "leg": "Walk from Palika to Municipal Market, about 5 min.",
        "note": "New York style dessert shop in Municipal Market, Connaught Place: ice cream (the charcoal one is what reviews mention most), churros, bubble waffles and shakes. Open 11:30 AM to 12:30 AM on Tuesdays, 4.3 stars on Google Maps (26 Dec). Small, so it may be takeaway at busy times.",
        "lat": 28.6351957,
        "lng": 77.2218527,
        "maps": "https://www.google.com/maps/search/?api=1&query=Cremeborne%20Ice%20Creams%20and%20Desserts%2C%20Municipal%20Market%2C%20Connaught%20Place",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/reel/DhXIBQ0sfYS/"
          }
        ]
      },
      {
        "time": "18:45 to 20:30",
        "name": "Khan Market: Anokhi, Faqir Chand Bookstore, dinner",
        "kind": "market",
        "note": "Go to Anokhi first: it's open to 8 PM. Faqir Chand Bookstore is open every day, 11:30 AM to 9 PM (Time Out, Dec 2026). Most Khan Market shops shut Sundays. Dinner here: Yum Yum Cha, Big Chill or Daisy Mae Cantina, all from our saved reels, then drinks at 4S.",
        "leg": "Walk to Rajiv Chowk, Yellow Line 2 stops to Central Secretariat, Violet Line 1 stop to Khan Market. About 25 min.",
        "lat": 28.60028,
        "lng": 77.22681,
        "maps": "https://www.google.com/maps/search/?api=1&query=Khan%20Market&query_place_id=ChIJf5K8OujiDDkRmDgq5f30AWY",
        "mode": "metro"
      },
      {
        "time": "20:45 to 23:30",
        "name": "4S, Defence Colony",
        "kind": "bar",
        "mode": "auto",
        "leg": "Auto from Khan Market, about 10 min (3 km).",
        "note": "In Defence Colony Main Market (26A, Block A). Cheap drinks and Indian Chinese: chilli chicken, golden fried baby corn and the gin cocktails. About Rs 700 to 1,600 for two. Open to 11:30 PM (Google Maps, LBB, magicpin), so this is the night to stay till it closes. No saved reel names it, so there's no reel link.",
        "lat": 28.5730552,
        "lng": 77.2303126,
        "maps": "https://www.google.com/maps/search/?api=1&query=4S%2C%20Defence%20Colony%20Market%2C%20New%20Delhi"
      },
      {
        "time": "",
        "name": "Masson's",
        "kind": "food",
        "optional": true,
        "note": "First floor, B-24 Defence Colony, about 300 m from 4S. The warm molten cookie over ice cream from five of our saved reels. About Rs 1,800 for two, open to 10:45 PM (Google Maps, 24 Dec), so go before 10:30.",
        "lat": 28.572437,
        "lng": 77.227938,
        "maps": "https://www.google.com/maps/search/?api=1&query=Masson's%2C%20Defence%20Colony",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/Dfw2NrbxN5P/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/DdivDJEqClO/"
          },
          {
            "label": "Saved reel 3",
            "url": "https://www.instagram.com/p/DgVHfzbh4Cr/"
          },
          {
            "label": "Saved reel 4",
            "url": "https://www.instagram.com/p/DgZaPLIBykR/"
          },
          {
            "label": "Saved reel 5",
            "url": "https://www.instagram.com/p/Df_-et3ifDW/"
          }
        ]
      }
    ],
    "homeLeg": {
      "mode": "cab",
      "text": "Cab home from Defence Colony after 11:30 PM, about 40 to 50 min. The metro has stopped by then."
    }
  },
  {
    "id": "dec-30",
    "label": "Wed 30 Dec",
    "color": "#4fb0a5",
    "title": "Rashtrapati Bhavan, Sarojini, Hauz Khas complex and village",
    "when": "Wednesday. A short day before New Year's Eve.",
    "summary": "A tour of Rashtrapati Bhavan first, before any shopping bags, then Sarojini and lunch there, the Hauz Khas ruins and lake before they close at 6, the village's thrift shops, and if you have the energy, Qutub Minar lit up and ramen at Zuru Zuru.",
    "stops": [
      {
        "time": "11:30 to 12:30",
        "name": "Rashtrapati Bhavan main building tour",
        "kind": "visit",
        "mode": "metro",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, then the Yellow Line to Central Secretariat (about 35 min), then walk about 15 min (1 km) to Gate 38, near North Avenue on Church Road. About 1 hr 15 min in all.",
        "note": "Not booked yet. Book online only, Rs 50 each, for the 11:30 slot; booking opens 7 days ahead. Open Tuesday to Sunday, 9:30 AM to 4:30 PM, last entry 4 PM. Enter at Gate 38 with original photo ID. Phones, cameras and smartwatches go in the cloakroom, and handbags and backpacks aren't allowed, which is why it comes before the shopping. Get there by about 11 to clear security (official visit page and FAQ). The Mughal Gardens aren't open now.",
        "warn": true,
        "lat": 28.6143,
        "lng": 77.1994,
        "maps": "https://www.google.com/maps/search/?api=1&query=Rashtrapati%20Bhavan%20Gate%2038%2C%20North%20Avenue%2C%20New%20Delhi"
      },
      {
        "time": "13:15 to 14:20",
        "name": "Sarojini Nagar Market, Find Stalk Love and the boots shop",
        "kind": "market",
        "note": "Shut Mondays. Find Stalk Love is shop 172, Babu Market, open 11 AM to 7 PM. The boots shop from the reel (cowboy, fringe and fur boots from Rs 1,500) isn't named in it. An undated guide puts two boot shops in the lane behind the export surplus lane, so ask there.",
        "leg": "Collect your things from the cloakroom, walk back to Central Secretariat, Yellow Line 2 stops to INA, Pink Line 1 stop to Sarojini Nagar, then walk 5 min. About 40 min.",
        "lat": 28.57952,
        "lng": 77.19711,
        "maps": "https://www.google.com/maps/search/?api=1&query=Sarojini%20Nagar%20Market&query_place_id=ChIJ62XiQYDiDDkRUaSG1WbNQ8I",
        "mode": "metro",
        "reels": [
          {
            "label": "Boots shop reel",
            "url": "https://www.instagram.com/p/DafSwVFTR67/"
          }
        ]
      },
      {
        "time": "14:20 to 15:00",
        "name": "Lunch in Sarojini Nagar",
        "kind": "food"
      },
      {
        "time": "15:15 to 16:00",
        "name": "Hauz Khas complex",
        "kind": "biennale",
        "mode": "auto",
        "leg": "Auto from Sarojini Nagar, about 15 min (4 km).",
        "note": "The ruins and the lake. Google lists it closing at 6 PM, so go before 5.",
        "lat": 28.553,
        "lng": 77.1934,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hauz%20Khas%20Complex%2C%20New%20Delhi"
      },
      {
        "time": "16:00 to 17:30",
        "name": "Hauz Khas Village: Huckleberry Hangers, Cotton Candy, Kawai Fuku, Revival",
        "kind": "market",
        "note": "Huckleberry Hangers (vintage jackets and boots, below Mia Bella) is open noon to 9:30 PM daily (Time Out). Cotton Candy (cheap thrift near Deer Park) opens 10:30 AM (Google Maps). Kawai Fuku opens 12:30 PM daily. Revival showed as temporarily closed on Google Maps on 12 Dec, so message them first. Bygone Echoes in Humayunpur is about 15 min on foot if you want it.",
        "warn": true,
        "leg": "Walk into the village from the lake.",
        "lat": 28.55364,
        "lng": 77.19435,
        "maps": "https://www.google.com/maps/search/?api=1&query=Hauz%20Khas%20Village&query_place_id=ChIJD8u8poodDTkR7FxhloM9fTU",
        "mode": "walk"
      },
      {
        "time": "18:00 to 19:00",
        "name": "Qutub Minar",
        "kind": "biennale",
        "note": "Optional, after dark, when it's lit up. The India Biennale site lists it open 7 AM to 9 PM; Delhi Tourism's page says to 8 PM. Neither gives a last entry time. Entry is only on the India Biennale pass, Rs 100 for a day, sold online and at the venue's counters (Time Out, 7 Dec).",
        "leg": "Auto to Green Park station, about 5 min, Yellow Line 4 stops to Qutub Minar, then an auto, about 5 min. About 30 min.",
        "lat": 28.52436,
        "lng": 77.18525,
        "maps": "https://www.google.com/maps/search/?api=1&query=Qutub%20Minar%2C%20Delhi",
        "mode": "metro",
        "optional": true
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
        "time": null,
        "name": "Mehrauli Bazaar (Readymade Market)",
        "kind": "market",
        "note": "Only if you add Qutub Minar: an auto, about 5 min (1 km) from Qutub Minar, so add about 45 min. Local ethnic market with readymade suits, sarees and lehengas, cheap juttis and bangles. LBB lists juttis from Rs 250, a dozen bangles Rs 20, dupattas from Rs 100. Its weekly off is given as Tuesday, but that guide is old and no hours are listed.",
        "warn": true,
        "lat": 28.5204651,
        "lng": 77.1770971,
        "maps": "https://www.google.com/maps/search/?api=1&query=Readymade%20Market%20Mehrauli&query_place_id=ChIJrfhjOgweDTkRXoFzOw1Ig4o",
        "optional": true
      },
      {
        "time": "19:30",
        "name": "Zuru Zuru",
        "kind": "food",
        "note": "Optional dinner: ramen in Shahpur Jat, \"best ramen in Delhi so far\" says the reel. Google lists it 1 to 4 PM and 7 to 10:30 PM daily. Tiny, so call ahead. About Rs 1,000 to 1,500 a person.",
        "lat": 28.547438,
        "lng": 77.216437,
        "maps": "https://www.google.com/maps/search/?api=1&query=Zuru%20Zuru%2C%20DDA%20Market%2C%20Shahpur%20Jat",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/Dgh7w7xR0in/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/DgZpMfNFOxQ/"
          }
        ],
        "mode": "auto",
        "leg": "Auto, about 20 min from Qutub Minar, or 10 min from Hauz Khas Village if you skip Qutub.",
        "optional": true
      }
    ],
    "homeLeg": {
      "mode": "metro",
      "text": "From Hauz Khas or Shahpur Jat: auto to Green Park station, Yellow Line to Millennium City Centre (about 40 min), then an auto home. About 1 hr, or a cab, about 45 min. From Qutub Minar: Yellow Line from Qutub Minar station (about 25 min), then an auto home."
    },
    "start": "Start at 9:45 AM from Sector 43"
  },
  {
    "id": "dec-31",
    "label": "Thu 31 Dec",
    "color": "#5b9bd5",
    "title": "New Year's Eve at Manhattan",
    "when": "Thursday",
    "start": "Easy daytime",
    "summary": "Nothing planned in the day, so you're fresh for the night. New Year's Eve at Manhattan Bar & Brewery on Golf Course Road, close to home.",
    "stops": [
      {
        "time": "Daytime",
        "name": "Take it easy",
        "kind": "slot"
      },
      {
        "time": "20:00 to late",
        "name": "Manhattan Bar & Brewery",
        "kind": "bar",
        "mode": "auto",
        "leg": "Auto or cab, about 10 min. It is on Golf Course Road in Sector 43.",
        "note": "New Year's Eve here. Not booked yet, so call first to book and to check the New Year's Eve plan. The end time isn't confirmed: their own poster says 12 AM, EazyDiner said 11:30 PM and Google Maps lists 2 AM on normal nights. 1st floor, Global Foyer Mall, Golf Course Road.",
        "warn": true,
        "lat": 28.4604567,
        "lng": 77.0952819,
        "maps": "https://www.google.com/maps/search/?api=1&query=Manhattan%20Bar%20%26%20Brewery%2C%20Global%20Foyer%20Mall%2C%20Golf%20Course%20Road%2C%20Gurugram"
      }
    ],
    "homeLeg": {
      "mode": "auto",
      "text": "Auto or cab home, about 10 min. Expect a wait for cabs right after midnight."
    }
  },
  {
    "id": "jan-1",
    "label": "Fri 1 Jan",
    "color": "#b07a5a",
    "title": "GK cafes and hidden bars",
    "when": "Friday. New Year's Day, so check hours before you go.",
    "start": "Start at 11:30 AM from Sector 43",
    "summary": "Soup dumplings at Cafe Asian Street, soufflé pancakes at 5 to 7, the hidden bar POD, coffee and M Block market in GK-2, then Somewhere Nowhere and 304.",
    "stops": [
      {
        "time": "12:45 to 13:45",
        "name": "Cafe Asian Street",
        "kind": "food",
        "mode": "metro",
        "leg": "Walk about 15 min (1.2 km) to Sector 42-43 Rapid Metro, 2 stops to Sikanderpur, Yellow Line to Hauz Khas, Magenta Line 3 stops to Greater Kailash, then an auto, about 5 min. About 1 hr 15 min.",
        "note": "The soup dumplings from the reel: a small, cosy Asian place in GK-2 M Block market, at M-55 on the ground floor. Reviews also praise the dim sum, ramen, gyozas and mala pot. About Rs 1,200 for two, and you can book a table on EazyDiner or Google Maps. Google Maps lists 12 to 11 PM every day, EazyDiner 12:30 to 10:45 PM; New Year's Day hours may differ.",
        "lat": 28.5331638,
        "lng": 77.2429903,
        "maps": "https://www.google.com/maps/search/?api=1&query=Cafe%20Asian%20Street%2C%20M%20Block%20Market%2C%20Greater%20Kailash%202",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/reel/DeHhqheSh08/"
          }
        ]
      },
      {
        "time": "",
        "name": "Noya",
        "kind": "food",
        "optional": true,
        "note": "Cantonese, in N Block, about 1 km from 5 to 7. About Rs 3,000 for two. Shut 3:30 to 7 PM, so it's a lunch swap.",
        "lat": 28.556937,
        "lng": 77.232938,
        "maps": "https://www.google.com/maps/search/?api=1&query=Noya%2C%20N%20Block%20Market%2C%20Greater%20Kailash%201",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/Df11hJaTGuw/"
          }
        ]
      },
      {
        "time": "14:00 to 15:00",
        "name": "5 to 7",
        "kind": "food",
        "mode": "auto",
        "leg": "Auto, about 10 min (2.5 km).",
        "note": "Dessert: soufflé pancakes, cooked in front of you: the poster's favourite is the crème brûlée with caramelised banana, then the tiramisu. Opens 1 PM and there's usually a 20 to 30 min wait. About Rs 2,000 for two. Google Maps showed it closing at 5 PM on 24 Dec.",
        "lat": 28.549687,
        "lng": 77.236562,
        "maps": "https://www.google.com/maps/search/?api=1&query=5%20to%207%20Dessert%20Cafe%2C%20M%20Block%20Market%2C%20Greater%20Kailash%201",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/DhSuykqTRZc/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/Dgkb69HT-kl/"
          },
          {
            "label": "Saved reel 3",
            "url": "https://www.instagram.com/p/Df11hJaTGuw/"
          }
        ]
      },
      {
        "time": "",
        "name": "Moca X Dunk by Sip Moca",
        "kind": "food",
        "optional": true,
        "note": "Burger and coffee cafe at M-34, M Block, GK-1, in the same market as 5 to 7 and a short walk from 304: smash and tikki burgers, the dual cup coffee and matcha, and the tiramisu latte. Google Maps lists it open 11 AM to 11 PM every day, Friday included, 4.4 stars (26 Dec); New Year's Day hours may differ, and no price was listed.",
        "lat": 28.5496943,
        "lng": 77.2366388,
        "maps": "https://www.google.com/maps/search/?api=1&query=Moca%20X%20Dunk%20by%20Sip%20Moca%2C%20M%20Block%2C%20Greater%20Kailash%201",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/reel/DhXkZRouNbV/"
          }
        ]
      },
      {
        "time": "15:10 to 16:25",
        "name": "POD",
        "kind": "bar",
        "mode": "auto",
        "leg": "Auto, about 8 min (2 km).",
        "note": "A hidden bar: go into Savorworks, walk through and up to the 1st floor. Coffee and chocolate cocktails like the Gianduja, plus Thai leaning snacks. About Rs 2,500 for two. Savorworks lists 8 AM to 11:30 PM (District); check the bar upstairs is serving this early.",
        "lat": 28.537813,
        "lng": 77.238563,
        "maps": "https://www.google.com/maps/search/?api=1&query=Savorworks%20Roasters%2C%20Masjid%20Moth%2C%20Greater%20Kailash%202",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DXhF7HUE7OQ/"
          }
        ]
      },
      {
        "time": "16:35 to 17:40",
        "name": "Libertario and GK-2 M Block market",
        "kind": "food",
        "mode": "walk",
        "leg": "Walk about 10 min (700 m).",
        "note": "Colombian coffee roaster: speciality coffee, lamb empanadas and tres leches. About Rs 2,000 for two, open to 10 PM. Walk round M Block market too.",
        "lat": 28.533437,
        "lng": 77.242938,
        "maps": "https://www.google.com/maps/search/?api=1&query=Libertario%20Coffee%20Roasters%2C%20M%20Block%20Market%2C%20Greater%20Kailash%202",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DSJ08t4EX1s/"
          }
        ]
      },
      {
        "time": "17:45 to 18:50",
        "name": "Somewhere Nowhere",
        "kind": "bar",
        "mode": "walk",
        "leg": "Next door to Libertario.",
        "note": "Next door to Libertario: find the secret door inside the vinyl record and cigar shop, or ask the guards for the \"hidden bar behind the record shop\". Calm, Zen style room. About Rs 3,500 for two. No hours are listed for it.",
        "lat": 28.532812,
        "lng": 77.243437,
        "maps": "https://www.google.com/maps/search/?api=1&query=Somewhere%20Nowhere%2C%20M%20Block%20Market%2C%20Greater%20Kailash%202",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DXhF7HUE7OQ/"
          }
        ]
      },
      {
        "time": "",
        "name": "Galaxy Pizza",
        "kind": "food",
        "optional": true,
        "note": "New York style slices in East of Kailash, about 1.5 km from 304: get the Angry Margherita with garlic chilli crisp. About Rs 1,100 to 1,500 for two, open to 2:30 AM.",
        "lat": 28.558563,
        "lng": 77.245188,
        "maps": "https://www.google.com/maps/search/?api=1&query=Galaxy%20Pizza%2C%20Community%20Centre%2C%20East%20of%20Kailash",
        "reels": [
          {
            "label": "Saved reel 1",
            "url": "https://www.instagram.com/p/Df-UHqgM2KS/"
          },
          {
            "label": "Saved reel 2",
            "url": "https://www.instagram.com/p/DQgxg-HEtz6/"
          }
        ]
      },
      {
        "time": "",
        "name": "Holiday Bar",
        "kind": "bar",
        "optional": true,
        "note": "Hidden inside Echoes in Kailash Colony Market, with no signboard; after 6 PM it turns into a holiday themed cocktail bar with a DJ. About Rs 1,200 for two, open to 1 AM. Under 1 km from 304.",
        "lat": 28.552563,
        "lng": 77.242063,
        "maps": "https://www.google.com/maps/search/?api=1&query=Holiday%20Bar%2C%20Echoes%2C%20Kailash%20Colony%20Market",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DdpOGMvzb0M/"
          }
        ]
      },
      {
        "time": "19:30 to 21:00",
        "name": "304",
        "kind": "bar",
        "mode": "auto",
        "leg": "Auto, about 10 min (2.5 km).",
        "note": "Booking needed: book the 7:30 PM slot, and they send directions. Take the lift at Ammy's to the 2nd floor and pick the right door of five. Closed Mondays. About Rs 4,000 for two. Google Maps lists it opening at 7:30 PM.",
        "warn": true,
        "lat": 28.550562,
        "lng": 77.234313,
        "maps": "https://www.google.com/maps/search/?api=1&query=304%2C%20M%20Block%2C%20Greater%20Kailash%201",
        "reels": [
          {
            "label": "Saved reel",
            "url": "https://www.instagram.com/p/DXhF7HUE7OQ/"
          }
        ]
      }
    ],
    "homeLeg": {
      "mode": "cab",
      "text": "Cab home, about 50 min. Or an auto to Kailash Colony station, Violet Line to Central Secretariat, Yellow Line to Millennium City Centre and an auto home, about 1 hr 15 min."
    }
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
    "If you're nearby: the dashed stops with no time are the biennale venues ranked 8 to 14, Bygone Echoes, and places from our saved reels that sit close to the day's route. The day's times work without them, so add one only when you have time to spare.",
    "Saved reels: every place from our saved Instagram posts links to the exact reel or post. The rest of our saved places are at the bottom of this page, with a filter by food.",
    "Bookings: call Fire Exit (28 Dec) first; Rude Chef nearby is the backup. Rashtrapati Bhavan (30 Dec, 11:30 slot) is booked online only and opens 7 days ahead. Manhattan (31 Dec) isn't booked yet, so call them first. 304 (1 Jan) needs a booking and sends directions when you book. Zuru Zuru is tiny, so book if you add it. Dressing Room, in the list at the bottom, is by appointment with a door passcode.",
    "Why this order: 28 Dec is a Monday, when Red Fort, the National Gallery, the National Museum and Sarojini are shut, so it gets the one day with none of them. Khan Market, Janpath and Palika shut on Sundays, so they're on Tuesday 29.",
    "Christmas weekend: 26 and 27 Dec will be busy, especially CP, Khan Market and the monuments. Starting at 10 AM helps.",
    "Getting around: walk where it's close, metro where a station is walkable or a short auto away, and a cab or auto only where there's no sensible metro. Each leg says which, and why when it's a cab.",
    "Metro card: one Delhi Metro smart card works on the Gurugram Rapid Metro too. Delhi Metro trips cost Rs 11 to 64 (Aug 2025 fares); the card takes 10% off, and 20% off before 8 AM, 12 to 5 PM and after 9 PM. Rapid Metro is mostly Rs 20 and runs about 6 AM to 10 PM, so evenings home use the Yellow Line to Millennium City Centre and a short auto.",
    "Open slots: Christmas Eve and Christmas Day have open slots. The picks get added once they're settled.",
    "Times are rough: metro times include walking and changes; cab and auto times assume normal daytime traffic, and Delhi evenings can add 20 to 30 minutes. The lines on the map join the stops in order; they aren't the exact road, and the dashed line is the trip home."
  ],
  "leftOff": [
    "Biennale venues ranked 15 to 23: Barakhamba Tomb, Sakri Gumti, Chhoti Gumti, Sabz Burj, India Habitat Centre, Qila Rai Pithora, National School of Drama, Sangeet Natak Akademi and Sundar Nursery. Ferozeshah Kotla is off too; it's only in press lists, not on the official venue page.",
    "Laxmi Nagar / Ramesh Park: Virat Kohli's chole bhature place is Rama Chole Bhature on Jail Road, Tilak Nagar, in West Delhi, about 17 km from Laxmi Nagar in East Delhi. So by your rule it's off.",
    "Ice skating at Ambience Mall and the CyberHub dinner: off, since you already went skating.",
    "Saved places that didn't fit a day are in the list at the bottom, marked \"On our list\": the Vasant Vihar bars (Together, Dressing Room, Rumour and Hoots), The Backyard in Punjabi Bagh, The Sunday House in Sector 71, Gurugram, and Koja's photobooth in Rohini.",
    "Yamuna Ghat: it's best at sunrise, and once Red Fort moved to the evening of 26 Dec it no longer fits a day.",
    "Gandhi Nagar Market: the wholesale clothes lanes came off 29 Dec so Chandni Chowk gets the whole morning.",
    "Mughal Gardens (now Amrit Udyan): it only opens for a few weeks around February to March and August to September, so it's shut on this trip. The Rashtrapati Bhavan tour is on 30 Dec instead."
  ],
  "unconfirmed": [
    "Red Fort and the National Gallery usually shut on Mondays. The biennale site doesn't say whether that holds now, so neither is on 28 Dec.",
    "National Gallery: Time Out says 10 AM to 6 PM with a Rs 20 ticket, the biennale site says 10 AM to 9 PM, and no report gives a price for the Van Gogh show.",
    "The biennale site gives no hours for IGNCA, Lalit Kala Akademi or Mehrauli.",
    "Bygone Echoes showed as temporarily closed on Google Maps on 22 Dec, and Revival on 12 Dec.",
    "Meherchand Market and Dhan Mill: hours and days off vary by shop.",
    "Sadar Bazar, Gurugram (28 Dec): Google Maps lists it open on Mondays, but one guide gives Monday as its weekly off. Mehrauli Bazaar's weekly off (Tuesday) comes from an old guide.",
    "This year's New Year's Eve traffic rules for central Delhi aren't out yet.",
    "Hours for the saved places are what Google Maps showed on 24 Dec or what articles list, and New Year's Day hours may differ. Dam Frites didn't come up on Google Maps, and Somewhere Nowhere lists no hours."
  ],
  "sources": "Sources: indiabiennale.culture.gov.in venue page, Time Out Delhi (Dec 2026), Outlook Traveller, LBB, magicpin (Sadar Bazar), DNA (New Year's Eve traffic, Dec 2025), Business Standard, India Art Review and Abir Pothi (Van Gogh show), The Daily Star, The Better India, Housing.com, Wikipedia (metro stations and Nizamuddin Dargah), Google Maps (map pins and shop status), yometro.com, Free Press Journal (metro fares), nizamuddinaulia.org (qawwali timing), our saved Instagram posts, Live Your City, EazyDiner, District, magicpin (4S), rashtrapatibhavan.gov.in (visit page and FAQ), The Patriot (monument evening hours), EazyDiner and Manhattan's own poster (New Year's Eve) and the December shopping research. Checked 22 to 28 Dec 2026. Nothing booked."
};
