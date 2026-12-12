// December Delhi trip: shopping research for a 20-year-old shopper.
// Compiled from web research and then fact-checked; nothing here was visited in person.
// Hours, weekly-off days and prices vary by source and season: confirm on Maps before you go.
// Google Maps links are search links (name + area) built in the card component.
// website/phone/instagram are only filled where a source confirmed them.

export const SHOPPING_META = {
  intro:
    "Markets, malls, local shops and reel-famous spots for December. Tap a filter to narrow by what you want to buy. Hours and weekly-off days differ between sources, so double-check on Maps the day before.",
};

export const SHOPPING_PLACES = [
  {
    "id": "dariba-kalan",
    "name": "Dariba Kalan (silver lane)",
    "kind": "market",
    "area": "Chandni Chowk, Old Delhi",
    "goodFor": [
      "jewellery",
      "silver",
      "oxidised",
      "kundan"
    ],
    "why": "Historic lane of silver, kundan and meenakari jewellers (often billed as a major silver market). Good for oxidised silver, anklets, nose pins and earrings.",
    "priceLevel": "₹₹",
    "priceNote": "Silver priced by weight plus making charges; guides say bargain on making charges, not weight. No firm per-piece prices found.",
    "tips": [
      "Insist on 92.5 stamp/hallmark and a proper bill",
      "Bargain on making charges",
      "Carry some cash; cards are rare in older shops",
      "Most shops are closed Sundays per most guides (a few sources disagree); go Mon-Sat late morning"
    ],
    "hours": "Roughly 10:30 AM-8 PM; most shops closed Sunday (sources vary)",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "dastkar-nature-bazaar",
    "name": "Dastkar Nature Bazaar (Winter Mela)",
    "kind": "market",
    "area": "Nature Bazaar, Kisan Haat, Andheria Mor, Mehrauli-Gurgaon Rd",
    "goodFor": [
      "handicrafts",
      "handloom",
      "jewellery",
      "sarees",
      "winter wear"
    ],
    "why": "Crafts bazaar by Dastkar that runs themed melas, including a December Winter Mela in past years, with handloom sarees, embroidery, jewellery and winter wear.",
    "priceLevel": "₹₹",
    "priceNote": "Not found.",
    "tips": [
      "Past Winter Melas ran roughly mid-December (12-23 Dec 2024; 11-22 Dec 2025). 2026 dates are not confirmed; check Dastkar / Delhi Tourism before planning around it."
    ],
    "hours": "Mela hours ~11 am-7 pm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "defence-colony-market",
    "name": "Defence Colony Market",
    "kind": "market",
    "area": "Defence Colony, South Delhi",
    "goodFor": [
      "designer wear",
      "indo-western",
      "sarees",
      "cafes"
    ],
    "why": "Upscale neighbourhood market, known for designer and bridal boutiques and cafes. More for occasion wear than everyday Gen-Z shopping.",
    "priceLevel": "₹₹₹₹",
    "priceNote": "Designer pricing; no concrete figures found.",
    "tips": [
      "Pernia's Pop-Up Shop has a Defence Colony store per its own site; other designer names come from dated guides, so confirm which are still open.",
      "Hours vary by shop; confirm."
    ],
    "hours": "Varies by shop; commonly late morning to evening; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "dilli-haat-ina",
    "name": "Dilli Haat INA",
    "kind": "market",
    "area": "INA, South Delhi",
    "goodFor": [
      "handicrafts",
      "jewellery",
      "ethnic wear",
      "sarees",
      "bags",
      "street food"
    ],
    "why": "Open-air craft bazaar with state-run stalls selling textiles, block prints, silver/oxidised jewellery, leather bags, shawls and handicrafts. Excellent in winter daytime, with a food court.",
    "priceLevel": "₹₹",
    "priceNote": "Entry per Delhi Tourism: Rs 30 adult, Rs 20 child, Rs 100 foreign visitor; one site claims higher weekend fees, unconfirmed.",
    "tips": [
      "Open daily including weekends; go in the daytime in winter.",
      "Bargain gently; many stalls quote fixed-ish craft prices.",
      "Check DTTDC for special melas in December."
    ],
    "hours": "Delhi Tourism lists 11 am-8 pm daily; other sources say 10:30 am-9/10 pm; go before 6 pm to be safe and check the gate board",
    "website": "https://delhitourism.gov.in/tourist_place/dilli_haat_INA.html",
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "galleria-market-gurgaon",
    "name": "Galleria Market",
    "kind": "market",
    "area": "DLF Phase 4, Gurugram",
    "goodFor": [
      "indie boutiques",
      "makeup",
      "junk jewellery",
      "footwear",
      "home decor"
    ],
    "why": "High-street market in DLF Phase 4 with fashion, beauty, junk jewellery, footwear and a Nykaa On Trend store; compared to Khan Market. Good for indie brands and cafes.",
    "priceLevel": "₹₹₹",
    "priceNote": "Premium prices; no specific figures found.",
    "tips": [
      "Busiest on weekends and evenings.",
      "Open late (~10am-11pm).",
      "Metro: IFFCO Chowk or HUDA City Centre ~1.6 km."
    ],
    "hours": "Roughly 10 am-11 pm; varies by shop, confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "low"
  },
  {
    "id": "gandhi-nagar-market",
    "name": "Gandhi Nagar Market",
    "kind": "market",
    "area": "Gandhi Nagar, East Delhi",
    "goodFor": [
      "wholesale",
      "western wear",
      "tops",
      "dupattas",
      "budget"
    ],
    "why": "Huge wholesale garment market (often called Asia's largest) for jeans, tops, kurtis, dupattas and more at near factory prices. Best if she wants to buy several pieces cheaply; some shops have minimum quantities.",
    "priceLevel": "₹",
    "priceNote": "Headline 'from about Rs 30' is a lowest-end claim; typical retail pieces roughly Rs 150-500 (unverified).",
    "tips": [
      "Most sources say closed Sunday; confirm before going.",
      "Wholesale pricing means many shops want multi-piece buys; ask for retail rates.",
      "Very crowded; carry little cash and keep bags in front.",
      "Trial rooms are rare."
    ],
    "hours": "~10 am-8/9 pm; closed Sunday per most sources (one source says Monday); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "gk1-m-block-market",
    "name": "Greater Kailash-1 M Block Market",
    "kind": "market",
    "area": "Greater Kailash 1, South Delhi",
    "goodFor": [
      "western wear",
      "ethnic wear",
      "boutiques",
      "shoes",
      "accessories",
      "tailors"
    ],
    "why": "Upmarket neighbourhood market with boutiques, tailors, brand outlets and a mix of western and traditional wear. A good mid-premium stop for occasion wear and trendy kurta sets.",
    "priceLevel": "₹₹₹",
    "priceNote": null,
    "tips": [
      "Weekly off day is reported inconsistently across sources; confirm before going.",
      "Nearest metro is Kailash Colony; take an auto from there.",
      "Crowded on weekends."
    ],
    "hours": "Roughly late morning to evening; weekly off day varies by shop and sources conflict (Tuesday or Sunday reported); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "hauz-khas-village",
    "name": "Hauz Khas Village (HKV)",
    "kind": "market",
    "area": "Hauz Khas, South Delhi",
    "goodFor": [
      "boutiques",
      "thrift",
      "jewellery",
      "ethnic wear",
      "fusion",
      "aesthetic cafes",
      "Y2K"
    ],
    "why": "A lane of converted houses beside the Hauz Khas fort and lake, packed with indie boutiques, thrift/vintage stores, silver jewellery shops, cafes and street art. Strong Gen-Z draw and very reel-friendly, especially around the lake and fort.",
    "priceLevel": "₹₹",
    "priceNote": "Thrift pieces from ~₹450-600 (Kawai Fuku, Huckleberry Hangers); vintage boots ₹2,500-5,000 (Huckleberry Hangers per Time Out; undated). Boutique/silver jewellery is mid to premium.",
    "tips": [
      "Go late afternoon so you catch daylight at the fort/lake and evening cafe lights.",
      "Weekends are crowded; weekday afternoon is calmer.",
      "Thrift stores post drops on Instagram; many are on upper floors or basements, so wear comfy shoes.",
      "Hours vary by shop; check Instagram or call before a specific trip."
    ],
    "hours": "Roughly 10:30 am-8 pm Mon-Sat per guides; some shops open Sundays; thrift/cafes open later (e.g. Kawai Fuku 12:30 pm-midnight, Huckleberry Hangers noon-9:30 pm). Varies by shop; confirm.",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "janpath-tibetan-market",
    "name": "Janpath and Tibetan Market",
    "kind": "market",
    "area": "Connaught Place, Central Delhi",
    "goodFor": [
      "oxidised jewellery",
      "boots",
      "bags",
      "western wear",
      "boho"
    ],
    "why": "Student favourite street market for oxidised jewellery, embroidered bags, boho clothing, and winter jackets and boots. Tibetan Market stalls near Janpath metro Gate 2 sell silver and stone jewellery.",
    "priceLevel": "₹",
    "priceNote": "Oxidised earrings about INR 50-200 after bargaining; bracelets from INR 100; heavy necklaces up to INR 3,000; embroidered bags INR 150-400",
    "tips": [
      "Opening quote is 2-3x; bargain hard.",
      "Closing day varies: most sources say Sunday; check.",
      "Winter is peak season for jackets and boots.",
      "Watch pockets."
    ],
    "hours": "About 10/11 am-8/9 pm; Sunday closed per most sources (some stalls also off Mondays); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "kamla-nagar-market",
    "name": "Kamla Nagar Market",
    "kind": "market",
    "area": "Kamla Nagar, North Delhi (near DU North Campus)",
    "goodFor": [
      "western wear",
      "ethnic wear",
      "bags",
      "footwear",
      "budget",
      "kurtas"
    ],
    "why": "Student market next to North Campus with branded and budget trendy clothes, kurtas, bags and shoes plus street food. Easy to combine with Hudson Lane cafes.",
    "priceLevel": "₹",
    "priceNote": "Budget to mid-range; no verified figures.",
    "tips": [
      "Closed Mondays (Delhi Tourism); some shops stay open",
      "Hours about 10 AM-10 PM",
      "Nearest metro Vishwavidyalaya or GTB Nagar"
    ],
    "hours": "Roughly 10 am-9/10 pm; closed Mondays (some shops open)",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "karol-bagh-ajmal-khan-road",
    "name": "Karol Bagh (Ajmal Khan Road)",
    "kind": "market",
    "area": "Karol Bagh, Central Delhi",
    "goodFor": [
      "lehengas",
      "ethnic wear",
      "makeup",
      "jewellery",
      "footwear"
    ],
    "why": "Big bazaar with lehengas, suits, footwear, cosmetics and Bank Street jewellery. Replica-designer lehengas quoted about INR 5,000-30,000. Gaffar Market nearby is mainly electronics so skip it for her.",
    "priceLevel": "₹₹",
    "priceNote": "Designer-look lehengas INR 5,000-30,000",
    "tips": [
      "Weekly off varies by source (Monday, Tuesday or none) and by shop; confirm.",
      "Bargain firmly.",
      "Metro right outside Karol Bagh station."
    ],
    "hours": "About 10 am-9 pm; weekly off varies by shop; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "katra-neel-fabric-lane",
    "name": "Katra Neel (fabrics, sarees, lehenga material)",
    "kind": "market",
    "area": "Chandni Chowk, Old Delhi",
    "goodFor": [
      "fabric",
      "sarees",
      "lehengas",
      "ethnic wear"
    ],
    "why": "Wholesale-style fabric lane in Chandni Chowk, known for Banarasi sarees and lehenga fabric. Best if she wants custom-stitched outfits or dupattas.",
    "priceLevel": "₹₹",
    "priceNote": null,
    "tips": [
      "Prices are bargainable; start low and compare shops.",
      "Many Chandni Chowk shops close Sundays but it varies by shop; confirm.",
      "Carry cash, expect crowds and narrow lanes."
    ],
    "hours": "Roughly late morning to evening; weekly off day varies by shop (Sunday commonly); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "khan-market",
    "name": "Khan Market",
    "kind": "market",
    "area": "Khan Market, Central/South Delhi",
    "goodFor": [
      "ethnic wear",
      "brands",
      "books",
      "cafes",
      "home decor",
      "western wear"
    ],
    "why": "Upscale, tidy market with brand stores (Fabindia, Anokhi, Good Earth, Nicobar), bookshops and cafes. Good for premium ethnic basics, gifts and a cafe break, not for bargains.",
    "priceLevel": "₹₹₹",
    "priceNote": "Premium pricing; fixed-price.",
    "tips": [
      "Most shops are closed on Sunday but restaurants and cafes stay open.",
      "Busy in the evenings."
    ],
    "hours": "Shops roughly 10/11 am-8/9 pm, closed Sunday in most listings (cafes/restaurants open daily); varies by shop, confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "kinari-bazaar",
    "name": "Kinari Bazaar",
    "kind": "market",
    "area": "Chandni Chowk, Old Delhi",
    "goodFor": [
      "accessories",
      "lace",
      "trims",
      "tassels",
      "hair accessories"
    ],
    "why": "Zari, lace, tassels, gota and wedding trimmings. Good for DIY outfit embellishment, potlis and festive accessories.",
    "priceLevel": "₹",
    "priceNote": "Not found",
    "tips": [
      "Closed Sundays",
      "Very crowded; keep valuables secure"
    ],
    "hours": "Roughly 10:30 AM-8 PM; most shops closed Sunday (sources vary)",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "lajpat-nagar-central-market",
    "name": "Lajpat Nagar Central Market",
    "kind": "market",
    "area": "Lajpat Nagar, South Delhi",
    "goodFor": [
      "ethnic wear",
      "sarees",
      "lehengas",
      "salwar suits",
      "jewellery",
      "bangles"
    ],
    "why": "Large, crowded market famous for women's ethnic wear: salwar suits (stitched, semi-stitched, unstitched), sarees, lehengas, dupattas, fabrics and budget jewellery. Best for ethnic shopping and bargains.",
    "priceLevel": "₹",
    "priceNote": "Faux jewellery from ~₹10-30 per piece per one guide; suits and sarees vary widely.",
    "tips": [
      "Usual weekly off is Monday (partial; some shops and food stalls open); shops open around 10-11 am, go weekday mornings to avoid crowds.",
      "Mix of fixed-price brand shops and negotiable stalls; ask before haggling.",
      "Plan to leave by early evening if you want street food."
    ],
    "hours": "About 10/11 am-9 pm; Monday is the usual off day (some shops still open); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "krishna-nagar-lal-quarter",
    "name": "Lal Quarter Market (Krishna Nagar)",
    "kind": "market",
    "area": "Krishna Nagar, East Delhi",
    "goodFor": [
      "budget",
      "tops",
      "dresses",
      "jewellery",
      "kurtis"
    ],
    "why": "Called East Delhi's own Sarojini, with tops, dresses, jewellery, kurtis, dupattas, bags and footwear on crowded lanes. Cheaper alternative to Sarojini/Lajpat.",
    "priceLevel": "₹",
    "priceNote": "Budget; 2018 claim of Rs 50 tops is outdated, expect roughly Rs 150-500.",
    "tips": [
      "Metro: Krishna Nagar (Pink Line).",
      "Bargain; most shops take UPI and cash.",
      "Keep valuables secure in crowds."
    ],
    "hours": "Roughly late morning to evening; weekly off day varies; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "laxmi-nagar-ramesh-park",
    "name": "Laxmi Nagar / Ramesh Park Cloth Market",
    "kind": "market",
    "area": "Laxmi Nagar, East Delhi",
    "goodFor": [
      "budget",
      "western wear",
      "sweaters",
      "denim",
      "boho"
    ],
    "why": "East Delhi street market; LBB highlights Ramesh Park Cloth Market for boho jackets, beachy dresses, sweaters, sequinned tops and denim from about ₹200. Bhutani Sons and Durga Clothing are named bigger stores.",
    "priceLevel": "₹",
    "priceNote": "LBB headline: starting at INR 200; palazzo sets from ₹799 at Bhutani Sons (one review).",
    "tips": [
      "Laxmi Nagar market reported closed Mondays (LBB); confirm for Ramesh Park.",
      "Nearest metro is Laxmi Nagar (Blue Line); confirm exact walk on Maps.",
      "Good for winter sweaters and jackets in December.",
      "Bargain; carry cash."
    ],
    "hours": "Roughly 10/11 am-9/10 pm; Monday off per LBB market guide; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "majnu-ka-tila",
    "name": "Majnu Ka Tila (Tibetan Colony)",
    "kind": "market",
    "area": "Majnu Ka Tila, North Delhi",
    "goodFor": [
      "boots",
      "winter jackets",
      "korean fashion",
      "woollens",
      "bags",
      "accessories"
    ],
    "why": "Delhi's Mini Tibet: Korean-style fashion pop-ups, woollens, leather jackets and boots, plus momos and cafes. Strong winter and reel appeal.",
    "priceLevel": "₹",
    "priceNote": "Boots reported from about Rs 850-2,500; rough, guide-based.",
    "tips": [
      "Metro Vidhan Sabha then auto/e-rickshaw; fare unconfirmed.",
      "Bargain; compare a few shops for boots.",
      "Hours vary by shop, so go midday."
    ],
    "hours": "About 10 am-8 pm; shop hours vary; weekly off day unconfirmed",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "meena-bazaar-chor-bazaar",
    "name": "Meena Bazaar and Sunday Chor Bazaar",
    "kind": "market",
    "area": "Jama Masjid, Old Delhi",
    "goodFor": [
      "thrift",
      "vintage",
      "bangles",
      "budget"
    ],
    "why": "Meena Bazaar near Jama Masjid has bangles, burqas and ethnic bits; the Sunday market is a junk and vintage hunt. Only worthwhile for adventurous thrifting.",
    "priceLevel": "₹",
    "priceNote": "Not found",
    "tips": [
      "Meena Bazaar reported closed Mondays; confirm.",
      "Sunday Chor Bazaar is an early-morning market (reported about 6 am-2 pm); location is described inconsistently, so ask locally.",
      "Narrow lanes; cabs cannot reach inner lanes.",
      "Watch belongings in crowds."
    ],
    "hours": "Meena Bazaar 11 AM-7:30 PM, Monday off; Chor Bazaar Sunday mornings",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "low"
  },
  {
    "id": "meherchand-market",
    "name": "Meherchand Market",
    "kind": "market",
    "area": "Lodhi Colony, South Delhi",
    "goodFor": [
      "boutiques",
      "western wear",
      "fabrics",
      "cafes",
      "street art"
    ],
    "why": "Old refugee market turned trendy, with multi-designer boutiques, cafes, fabric shops and murals. Around 135 shops were sealed in 2018 and began reopening from 2022; redevelopment is ongoing, so what is open varies.",
    "priceLevel": "₹₹₹",
    "priceNote": null,
    "tips": [
      "Verify which shops are open; redevelopment is ongoing.",
      "Weekly off day not confirmed (Sunday often reported); confirm."
    ],
    "hours": "Varies by shop; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "low"
  },
  {
    "id": "palika-bazaar",
    "name": "Palika Bazaar",
    "kind": "market",
    "area": "Connaught Place, Central Delhi",
    "goodFor": [
      "accessories",
      "bags",
      "western wear",
      "jackets",
      "budget"
    ],
    "why": "Underground AC market under CP with cheap accessories, bags, belts, jackets and footwear. Hit-and-miss quality, so only buy if bargaining firmly.",
    "priceLevel": "₹",
    "priceNote": "Not found",
    "tips": [
      "Bargain hard; guides warn of pickpockets and pushy sellers.",
      "Sunday is the usual closed day; some sources add Monday.",
      "Go late morning to early evening."
    ],
    "hours": "About 10 am-7:30/8 pm; Sunday closed per most sources (some say Monday too); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "rajouri-garden-market",
    "name": "Rajouri Garden Main Market",
    "kind": "market",
    "area": "Rajouri Garden, West Delhi",
    "goodFor": [
      "ethnic wear",
      "lehengas",
      "sarees",
      "bridal",
      "western wear"
    ],
    "why": "West Delhi's upscale ethnic and bridal market with branded showrooms and boutiques (Frontier Bazaar, Meena Bazaar, W, Fabindia, Studio Sahiba). Good for browsing lehengas, anarkalis, gowns and festive suits in one walkable stretch.",
    "priceLevel": "₹₹₹",
    "priceNote": "Guides cite lehengas starting around ₹20,000 at bigger bridal shops (Bombay Selection, Roop Vatika, Shakuntalam); Meena Bazaar listed with bridal wear under ₹10,000; directory ranges ₹30,000 to ₹1.5 lakh for studios. Prices are vendor-reported and approximate.",
    "tips": [
      "Weekly off day is reported inconsistently (Wednesday most often, also Monday/Tuesday); confirm before going.",
      "Visit on a weekday afternoon to avoid weekend crowds.",
      "Compare with Tilak Nagar for cheaper options before buying.",
      "December is wedding season so shops are busy; ask for trials and alteration timelines."
    ],
    "hours": "Roughly 10/11 am-9 pm; weekly off day varies by shop (Wed/Mon/Tue reported); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "sadar-bazar-delhi",
    "name": "Sadar Bazaar (Delhi)",
    "kind": "market",
    "area": "Sadar Bazar, Old/North Delhi",
    "goodFor": [
      "accessories",
      "hair accessories",
      "junk jewellery",
      "wholesale"
    ],
    "why": "Wholesale hub in Old Delhi with sub-markets for artificial jewellery, accessories, toys and gifts (Swadeshi Market is the one most linked to imitation jewellery). Best for bulk buys at very low prices.",
    "priceLevel": "₹",
    "priceNote": "No per-piece prices found; bulk buying gets best rates.",
    "tips": [
      "Mostly closed Sundays.",
      "Very congested; go early on a weekday.",
      "Prefer buying in dozens; shops may refuse single pieces at wholesale rates.",
      "Lock bags; pickpockets possible."
    ],
    "hours": "~10 am-7 pm Mon-Sat; varies, confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "sadar-bazar-gurgaon",
    "name": "Sadar Bazar (Gurgaon)",
    "kind": "market",
    "area": "Sector 14, Old Gurgaon",
    "goodFor": [
      "ethnic wear",
      "fabric",
      "budget",
      "wholesale"
    ],
    "why": "Oldest organised market in Gurgaon, known for textiles, ethnic wear and wholesale; adjacent Mahavir Market has budget casual wear. Prices are lower than malls but bargaining is firm.",
    "priceLevel": "₹",
    "priceNote": "No concrete prices; bargaining expected.",
    "tips": [
      "In Gurgaon, outside Delhi.",
      "Narrow crowded lanes.",
      "Carry cash; UPI may be inconsistent."
    ],
    "hours": "Roughly 10 am-9 pm; weekly off day varies (Sunday commonly reported); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "sarojini-nagar-market",
    "name": "Sarojini Nagar Market",
    "kind": "market",
    "area": "Sarojini Nagar, South Delhi",
    "goodFor": [
      "western wear",
      "thrift",
      "bags",
      "jewellery",
      "winter wear",
      "boots"
    ],
    "why": "Delhi's most famous budget street market, known for export-surplus and factory-second clothes, trendy tops, jeans, winter jackets, bags and junk jewellery at throwaway prices. Best for a Gen-Z haul if you bargain hard and inspect quality.",
    "priceLevel": "₹",
    "priceNote": "Guides cite: sweaters ~₹300-500, jackets ~₹500-1,200, woollen scarves ~₹100-250, ripped denim ~₹200-250, junk jewellery from ~₹30, bags from ~₹100, flat ankle boots under ~₹500 (indicative; first quotes are 2-3x higher).",
    "tips": [
      "Bargain to roughly one-third to half of the first quote; fixed-price in branded shops.",
      "Late December is a peak rush, so go on a weekday morning and expect higher asking prices.",
      "Skip leather shoes/bags (reviewers report poor stitching); beware of pickpockets, keep valuables in a front bag.",
      "Monday is the usual off day but closure is partial and sources conflict; plan for Tue-Sun to be safe."
    ],
    "hours": "Roughly 10/11 am to 8/9 pm; Monday is the usual weekly off but it is only partial (some stalls open, clearance sales reported); varies, confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "shahpur-jat",
    "name": "Shahpur Jat",
    "kind": "market",
    "area": "Shahpur Jat, South Delhi",
    "goodFor": [
      "boutiques",
      "indo-western",
      "lehengas",
      "designer wear",
      "cafes",
      "concept stores"
    ],
    "why": "A walled urban village of narrow lanes filled with designer studios, indie boutiques, concept stores and aesthetic cafes. Known for bridal and occasion wear, with growing western/fusion options and photogenic street art.",
    "priceLevel": "₹₹₹",
    "priceNote": "Bridal lehengas from ~₹30,000-50,000 (lighter) and a lakh+ (heavier); casual cotton dresses/kurtas are cheaper at smaller labels.",
    "tips": [
      "Most sources say the market is closed Sundays and opens around 11 am; boutique hours vary.",
      "Parking is hard; go by metro and walk.",
      "Bargaining is possible in non-branded shops; designer studios are fixed-price.",
      "Plan a half to a full day; lanes are narrow and easy to get lost in."
    ],
    "hours": "Roughly 11 am-7/8 pm; closed Sundays per most sources; individual boutiques and cafes vary; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "tilak-nagar-market",
    "name": "Tilak Nagar Market",
    "kind": "market",
    "area": "Tilak Nagar, West Delhi",
    "goodFor": [
      "ethnic wear",
      "lehengas",
      "sarees",
      "suits",
      "budget"
    ],
    "why": "Described as cheaper than Rajouri Garden with plenty of lehenga, saree, suit and dress options. A good budget alternative for party and festive ethnic wear.",
    "priceLevel": "₹₹",
    "priceNote": "No concrete per-item prices found; guides only say it is cheaper than Rajouri Garden and suits tight budgets.",
    "tips": [
      "Many guides say closed Wednesday, but it varies by shop; confirm.",
      "Bargain politely; start around 60-70% of the quoted price.",
      "Check stitching and dupatta quality; ask for a bill."
    ],
    "hours": "Typically late morning to ~9 pm; Wednesday off per some guides (varies); confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "ambience-mall-gurgaon",
    "name": "Ambience Mall Gurgaon",
    "kind": "mall",
    "area": "NH-48, Gurugram",
    "goodFor": [
      "mall",
      "western wear",
      "makeup",
      "Mango",
      "Sephora"
    ],
    "why": "One of Gurgaon's biggest malls with Mango, Zara, Sephora and many beauty brands. Good for brand shopping.",
    "priceLevel": "₹₹₹",
    "priceNote": "Mid-range to premium brands; no specific prices.",
    "tips": [
      "Weekends are busy.",
      "Check mall app for current offers; confirm brand list (e.g. Uniqlo) before going."
    ],
    "hours": "Roughly 10/11 am-10/11 pm daily; sources differ; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "ambience-mall-vasant-kunj",
    "name": "Ambience Mall, Vasant Kunj",
    "kind": "mall",
    "area": "Vasant Kunj, New Delhi",
    "goodFor": [
      "mall",
      "makeup",
      "western wear",
      "Nykaa Luxe",
      "Gen Z brands"
    ],
    "why": "Large multi-floor mall that houses Nykaa Luxe (Nykaa lists Unit UG/19/2, reported as the chain's largest India store), plus Nykd, SUGAR and Charlotte Tilbury per directories. Best bet for premium makeup and mainstream fashion.",
    "priceLevel": "₹₹₹",
    "priceNote": "Mid to premium; no specific prices.",
    "tips": [
      "Nykaa Luxe is the key makeup stop.",
      "Weekends are crowded; weekdays better.",
      "Check mall hours before going."
    ],
    "hours": "Roughly 10/11 am-10/11 pm daily; sources differ; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "cyberhub-gurgaon",
    "name": "DLF CyberHub",
    "kind": "mall",
    "area": "Cyber City, Gurugram",
    "goodFor": [
      "cafes",
      "aesthetic spots",
      "evening hangout"
    ],
    "why": "Open-air hub, mostly restaurants and cafes, with some high-street stores. Good for evening hangouts and photos; tenant list varies, so confirm specific brands.",
    "priceLevel": "₹₹₹",
    "priceNote": "High-street pricing; no figures.",
    "tips": [
      "Tenant lists conflict; do not rely on a specific brand being here.",
      "Evenings are lively; December is pleasant."
    ],
    "hours": "Roughly 11 am-11 pm; many venues later; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "low"
  },
  {
    "id": "dlf-emporio",
    "name": "DLF Emporio",
    "kind": "mall",
    "area": "Vasant Kunj, New Delhi",
    "goodFor": [
      "luxury",
      "designer",
      "bags",
      "shoes",
      "jewellery"
    ],
    "why": "Delhi's luxury mall with Louis Vuitton, Dior, Jimmy Choo, Versace and Indian designers. Worth a visit for window shopping or one splurge item; not a budget stop.",
    "priceLevel": "₹₹₹₹",
    "priceNote": "Luxury pricing; no specific prices.",
    "tips": [
      "Hours vary by source and store; confirm.",
      "Nykaa Luxe is at Ambience, not Emporio.",
      "Pair with Promenade/Ambience next door."
    ],
    "hours": "About 11 am-9 pm daily per most sources; store hours vary; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "dlf-mall-of-india-noida",
    "name": "DLF Mall of India",
    "kind": "mall",
    "area": "Sector 18, Noida",
    "goodFor": [
      "mall",
      "western wear",
      "shoes",
      "Nike",
      "Anokhi"
    ],
    "why": "One of India's largest malls (hundreds of stores) in Noida Sector 18, with Nike, Anokhi, Clarks and The Body Shop. A big-brand shopping day if she is in the Noida edge.",
    "priceLevel": "₹₹₹",
    "priceNote": "High-street and premium; no specific prices.",
    "tips": [
      "Metro: Noida Sector 18 (Blue Line).",
      "Only worthwhile if going to Noida; outside Delhi."
    ],
    "hours": "Mall hours around 11 am-10 pm; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "dlf-promenade",
    "name": "DLF Promenade",
    "kind": "mall",
    "area": "Vasant Kunj, New Delhi",
    "goodFor": [
      "mall",
      "western wear",
      "beauty",
      "mid-premium brands"
    ],
    "why": "Mid-premium mall with brands like GUESS, Fred Perry, L'Occitane, Jo Malone and Bath & Body Works. LBB lists a Sephora here. Good for polished western wear and beauty shopping.",
    "priceLevel": "₹₹₹",
    "priceNote": "Premium high-street pricing; no specific prices.",
    "tips": [
      "Sephora reportedly has a store here (older listings); confirm.",
      "Hours uncertain; sources say about 11am-11pm.",
      "Emporio and Ambience are nearby."
    ],
    "hours": "~11am-11pm (unverified)",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "dhan-mill-compound",
    "name": "Dhan Mill Compound",
    "kind": "mall",
    "area": "Chhatarpur Road, South Delhi",
    "goodFor": [
      "concept stores",
      "fashion",
      "home",
      "cafes"
    ],
    "why": "Cluster of independent boutiques and concept stores, described as Brooklyn-warehouse-like, including Collektklove. Very aesthetic and reel-friendly.",
    "priceLevel": "₹₹₹",
    "priceNote": "Premium, price not found.",
    "tips": [
      "Better for browsing and cafes than bargains",
      "Individual stores open and close; check specific shop hours and that it is still there before going"
    ],
    "hours": "Not confirmed; shops mostly midday-evening",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "pacific-mall-subhash-nagar",
    "name": "Pacific Mall, Tagore Garden / Subhash Nagar",
    "kind": "mall",
    "area": "Subhash Nagar, West Delhi",
    "goodFor": [
      "mall",
      "western wear",
      "food court",
      "cinema"
    ],
    "why": "West Delhi's main family mall with a food court (Domino's, KFC, Haldiram's, Starbucks, Punjab Grill) and PVR. Convenient add-on to a Rajouri Garden trip, though less trendy than south Delhi malls.",
    "priceLevel": "₹₹",
    "priceNote": "Mid-range high-street brands; no specific prices found.",
    "tips": [
      "Combine with Rajouri Garden/Tilak Nagar for a west Delhi day.",
      "Check store list before going."
    ],
    "hours": "About 11 am-10 pm daily per Delhi Tourism (some sources 10 am-11 pm); confirm",
    "website": null,
    "phone": "011 40903000",
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "select-citywalk",
    "name": "Select Citywalk",
    "kind": "mall",
    "area": "Saket, South Delhi",
    "goodFor": [
      "western wear",
      "shoes",
      "bags",
      "makeup",
      "brands",
      "cafes"
    ],
    "why": "Popular South Delhi mall with 180+ stores across 500+ brands (Mango, Levi's, Guess, Aldo, Calvin Klein, Tommy Hilfiger, UCB, Kipling and others reported) plus 40+ restaurants and PVR Cinemas. Good for branded winter sales and a Christmas-decor atmosphere in December.",
    "priceLevel": "₹₹₹",
    "priceNote": "End-of-season sales usually run in winter and early January, but no 2026 sale dates were found.",
    "tips": [
      "Past Decembers had a giant Christmas tree and a Christmas market, but no 2026 schedule was found; check the mall's official channels.",
      "Weekday mornings are quieter than weekends.",
      "Combine with nearby malls at Saket District Centre."
    ],
    "hours": "Roughly 10/11 am-11 pm daily; varies by store, confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "state-emporia-complex-cp",
    "name": "State Emporia Complex (Baba Kharak Singh Marg)",
    "kind": "mall",
    "area": "Connaught Place, Central Delhi",
    "goodFor": [
      "handloom",
      "sarees",
      "handicrafts",
      "ethnic wear"
    ],
    "why": "Row of state government emporia selling regional sarees, fabrics, jewellery and crafts at fixed prices. Good for authentic Kanjeevaram, Bengal cotton, Rajasthani items.",
    "priceLevel": "₹₹",
    "priceNote": "Not found",
    "tips": [
      "Fixed prices",
      "Individual emporia hours vary and some close Sundays",
      "Quieter than Janpath"
    ],
    "hours": "Roughly 10 am-6/7 pm in many emporia; varies by state emporium, confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "anokhi-khan-market",
    "name": "Anokhi (Khan Market)",
    "kind": "shop",
    "area": "32 Khan Market, Delhi",
    "goodFor": [
      "ethnic wear",
      "block print",
      "fusion",
      "cotton"
    ],
    "why": "Jaipur-based label selling block-printed kurtas, dresses and fusion wear, mainly for women, in soft cottons.",
    "priceLevel": "₹₹₹",
    "priceNote": null,
    "tips": [
      "Fixed prices.",
      "Soft cottons and block prints; good for winter layering (cotton-blend)."
    ],
    "hours": "10:30 am-8 pm daily, last entry 7:45 pm",
    "website": "https://www.anokhi.com/delhi/delhi-khan-market/",
    "phone": "011 24603423",
    "instagram": null,
    "reelAppeal": false,
    "confidence": "high"
  },
  {
    "id": "antique-silver-jewellery-dariba",
    "name": "Antique Silver Jewellery (Dariba Kalan)",
    "kind": "shop",
    "area": "Dariba Kalan, Chandni Chowk",
    "goodFor": [
      "jewellery",
      "oxidised",
      "silver"
    ],
    "why": "Named in a magicpin guide as strong in minimalist, mostly oxidised silver with traditional elements. Suits Gen-Z oxidised/boho taste.",
    "priceLevel": "₹₹",
    "priceNote": "Not found",
    "tips": [
      "Address differs between listings; verify on Maps before going.",
      "Insist on hallmark/92.5 stamp; many Dariba shops sell costume jewellery.",
      "Sunday often closed in Dariba; confirm."
    ],
    "hours": "Not confirmed; typical Dariba hours, Sunday likely closed",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "apala-hkv",
    "name": "Apala",
    "kind": "shop",
    "area": "6, near Deer Park, Hauz Khas Village",
    "goodFor": [
      "silver jewellery",
      "statement jewellery"
    ],
    "why": "Established silver jewellery label with a store in Hauz Khas Village; statement and designer silver, some pieces gold-layered per reviews. Premium-priced.",
    "priceLevel": "₹₹₹",
    "priceNote": "Premium; no current price list found.",
    "tips": [
      "Premium pricing; browse first and compare with other HKV silver shops.",
      "Confirm it is open and hours before going."
    ],
    "hours": "Verify",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "central-cottage-industries-emporium",
    "name": "Central Cottage Industries Emporium",
    "kind": "shop",
    "area": "Janpath, Connaught Place",
    "goodFor": [
      "handloom",
      "sarees",
      "handicrafts",
      "ethnic wear"
    ],
    "why": "Government-run emporium opposite Janpath metro for fixed-price handloom sarees, stoles, craft jewellery and gifts. Good for authentic items without bargaining. Reports exist of depleted stock.",
    "priceLevel": "₹₹₹",
    "priceNote": "Fixed price; not found",
    "tips": [
      "Fixed price, no bargaining",
      "Hours and Sunday status conflict between sources; call first",
      "Good as a quality benchmark before street buying"
    ],
    "hours": "About 10/11 am-7 pm; Sunday status conflicts between sources, so call first",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "find-stalk-love-sarojini",
    "name": "Find Stalk Love",
    "kind": "shop",
    "area": "Shop 172, Sarojini Nagar Market",
    "goodFor": [
      "thrift",
      "curated",
      "western wear"
    ],
    "why": "Well-regarded curated thrift store in Sarojini Nagar Market with a large collection incl. plus sizes per LBB.",
    "priceLevel": "₹",
    "priceNote": "Items from about Rs 299 per LBB.",
    "tips": [
      "Reported open all week 11 am-7 pm; confirm before going."
    ],
    "hours": "11 am-7 pm daily (Outlook Traveller)",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "huckleberry-hangers-hkv",
    "name": "Huckleberry Hangers",
    "kind": "shop",
    "area": "50 E, Ground Floor, Hauz Khas Village",
    "goodFor": [
      "thrift",
      "vintage",
      "boots",
      "western wear"
    ],
    "why": "Queer-owned shop in HKV selling a mix of export-surplus and vintage-style pieces, size-inclusive, known for boots and footwear.",
    "priceLevel": "₹₹",
    "priceNote": "Roughly Rs 600-700 per item onwards; boots about Rs 2,500-5,000 (Time Out/LBB).",
    "tips": [
      "Hours listed as noon-9:30 pm daily; confirm before going."
    ],
    "hours": "Daily 12 noon-9:30 pm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "kanchan-fashion-nai-sarak",
    "name": "Kanchan Fashion (Nai Sarak)",
    "kind": "shop",
    "area": "Nai Sarak, Chandni Chowk",
    "goodFor": [
      "lehengas",
      "ethnic wear",
      "sarees"
    ],
    "why": "Large Chandni Chowk lehenga store (First Floor, Shop 773, Nai Sarak) claiming 10,000+ designs. Useful for festive/wedding-guest lehengas. Most sources are the shop's own marketing.",
    "priceLevel": "₹₹₹",
    "priceNote": "Sources conflict: WeddingWire 'from ~₹15,000'; WedMeGood ₹2-15 lakh (bridal). Ask in store.",
    "tips": [
      "Mostly bridal/heavy lehengas; check for lighter festive options.",
      "Sunday opening and hours come from the shop's own blog; confirm before going.",
      "First floor; weekdays are less crowded."
    ],
    "hours": "About 10:30 am-8 pm per own blog; confirm",
    "website": "https://www.kanchanfashion.com",
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "malhotras-lajpat",
    "name": "Malhotra's Indian Heritage",
    "kind": "shop",
    "area": "J-13, Central Market, Lajpat Nagar",
    "goodFor": [
      "lehengas",
      "bridal",
      "sarees"
    ],
    "why": "Long-standing (40+ years) bridal/ethnic wear store in Central Market, recommended for lehengas and occasion wear.",
    "priceLevel": "₹₹₹",
    "priceNote": "Listings conflict (bridal lehengas reported from ~₹15,000; other listings far lower); ask in store.",
    "tips": [
      "Bridal-focused; ask for budget options for guest/festive wear.",
      "Confirm hours; Monday is the market's usual off day."
    ],
    "hours": "One listing: 10:30 am-9 pm; market's weekly off is usually Monday; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "nykaa-luxe-ambience-vk",
    "name": "Nykaa Luxe, Ambience Mall Vasant Kunj",
    "kind": "shop",
    "area": "Ambience Mall, Nelson Mandela Marg, Vasant Kunj, New Delhi",
    "goodFor": [
      "makeup",
      "skincare",
      "premium beauty"
    ],
    "why": "Premium multi-brand beauty store; Nykaa's own store page puts it at Unit UG/19/2 in Ambience Mall. Good for swatching prestige makeup and skincare and getting try-ons.",
    "priceLevel": "₹₹₹",
    "priceNote": "Prestige beauty pricing; no verified figures.",
    "tips": [
      "Not at DLF Emporio per Nykaa's page.",
      "Check Nykaa app for in-store offers."
    ],
    "hours": "Follows Ambience Mall hours; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "ogaan-hkv",
    "name": "Ogaan (Hauz Khas Village)",
    "kind": "shop",
    "area": "H-2, Hauz Khas Village, Delhi",
    "goodFor": [
      "designer wear",
      "ethnic wear",
      "jewellery"
    ],
    "why": "Multi-designer boutique in HKV for artisanal clothing and jewellery.",
    "priceLevel": "₹₹₹₹",
    "priceNote": null,
    "tips": [
      "Higher-end; browse for inspiration."
    ],
    "hours": "About 10 am-8 pm daily per directory listings; confirm",
    "website": null,
    "phone": "+91 97119 91998",
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "pernias-pop-up-defence-colony",
    "name": "Pernia's Pop-Up Studio (Defence Colony)",
    "kind": "shop",
    "area": "A-287, Second Floor, Defence Colony, Delhi",
    "goodFor": [
      "ethnic wear",
      "sarees",
      "lehengas",
      "oxidised jewellery",
      "designer wear"
    ],
    "why": "Multi-designer studio for Indian women's wear, sarees, dresses and accessories. Good for festive/party looks and oxidised jewellery.",
    "priceLevel": "₹₹₹₹",
    "priceNote": "Designer pricing.",
    "tips": [
      "Check the brand's store page and WhatsApp/chat ahead to confirm the store is open and book a visit.",
      "It is a second-floor studio, not a walk-in shopfront."
    ],
    "hours": "Flexible timings per store page; call/WhatsApp or book ahead to confirm",
    "website": "https://www.perniaspopupshop.com/store/defense-delhi-store",
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "medium"
  },
  {
    "id": "revival-hkv",
    "name": "Revival",
    "kind": "shop",
    "area": "Hauz Khas Village (Mia Bella Building, 50 E), South Delhi",
    "goodFor": [
      "thrift",
      "dresses"
    ],
    "why": "First-floor Hauz Khas Village store listed by Cosmopolitan India for dresses; reportedly sources factory rejects rather than pre-loved pieces.",
    "priceLevel": "₹₹",
    "priceNote": "Price not found.",
    "tips": [
      "First floor shop; look for the Mia Bella building",
      "Better for summer dresses than winter pieces; check winter stock"
    ],
    "hours": "Not confirmed; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": false,
    "confidence": "low"
  },
  {
    "id": "shop-with-love-hkv",
    "name": "Shop With Love",
    "kind": "shop",
    "area": "Hauz Khas Village, Delhi",
    "goodFor": [
      "thrift",
      "cottagecore",
      "streetwear",
      "accessories"
    ],
    "why": "Thrift store with cottagecore, graphic streetwear and Y2K-leaning pieces; started as an Instagram thrift brand.",
    "priceLevel": "₹₹",
    "priceNote": null,
    "tips": [
      "Hauz Khas listings place it at Ground Floor, 11A, near Deer Park; confirm on Maps.",
      "Hours reported as 11 am-8 pm daily by Time Out; confirm."
    ],
    "hours": "Daily 11 am-8 pm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "silver-world-janpath",
    "name": "Silver World",
    "kind": "shop",
    "area": "9 Janpath Bhawan, Janpath, Central Delhi",
    "goodFor": [
      "jewellery",
      "oxidised",
      "silver"
    ],
    "why": "LBB describes it as a rare pure-silver store in Janpath with oxidised and sterling silver pieces.",
    "priceLevel": "₹₹",
    "priceNote": "One LBB reviewer spent ₹1,500+; no price list.",
    "tips": [
      "Ask about silver purity/hallmark.",
      "Compare with street stalls before buying."
    ],
    "hours": "About 10:45 am-8:30 pm per one listing; confirm",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "low"
  },
  {
    "id": "hudson-lane",
    "name": "Hudson Lane (cafes)",
    "kind": "reel-spot",
    "area": "Near DU North Campus, North Delhi",
    "goodFor": [
      "cafes",
      "aesthetic",
      "reels"
    ],
    "why": "Student cafe strip near DU North Campus with popular cafes such as Big Yellow Door, Sambookas, Bella Rossa and Cantino (live music/bar). Pair with Kamla Nagar shopping.",
    "priceLevel": "₹₹",
    "priceNote": "Roughly Rs 1,200-1,700 for two per guides (indicative).",
    "tips": [
      "Nearest metro GTB Nagar",
      "Go afternoon for light",
      "Weekends crowded"
    ],
    "hours": "Cafes typically midday to late night; varies",
    "website": null,
    "phone": null,
    "instagram": null,
    "reelAppeal": true,
    "confidence": "medium"
  },
  {
    "id": "kawai-fuku-hkv",
    "name": "Kawai Fuku",
    "kind": "reel-spot",
    "area": "16 Hauz Khas Village, Delhi",
    "goodFor": [
      "thrift",
      "Y2K",
      "vintage",
      "western wear"
    ],
    "why": "Japanese-inspired vintage/Y2K thrift store with pastel knits, pleated skirts, swing dresses, sequinned tops and oversized shirts. Drops are announced on Instagram and can sell out fast.",
    "priceLevel": "₹₹",
    "priceNote": "From ~₹450 per LBB.",
    "tips": [
      "Follow their Instagram (@kawai_fuku) for drop dates; confirm hours there.",
      "Go in the afternoon to evening."
    ],
    "hours": "Daily 12:30 pm-12 midnight per Time Out/LBB (undated listings; confirm on Instagram)",
    "website": null,
    "phone": null,
    "instagram": "@kawai_fuku",
    "reelAppeal": true,
    "confidence": "medium"
  }
];
