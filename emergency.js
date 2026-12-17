/* =====================================================================
   data/emergency.js  –  ALL emergency contacts live in this one file.
   Edit the numbers below, save, and refresh the browser.
   (It is a .js file instead of .json so it also works when you open
   index.html by double-clicking it. Browsers block .json loading that way.)
   Keep the structure the same: commas between items, quotes around text.
   ===================================================================== */
window.EMERGENCY_DATA = {
  "_note": [
    "Edit this file to change the Emergency page and the Emergency pop-up. Keep the same structure.",
    "category: must match one of the names in 'categories' below.",
    "alsoIn: (optional) extra categories this contact should ALSO appear under when filtering.",
    "distance: text like '1.2 km' or '800 m', or null if unknown. The 'Sort by distance' button uses it.",
    "open24x7: true, or null when not confirmed. The 24x7 badge only shows for true.",
    "mapLink: a link that opens in a new tab for the Directions button, or null to hide the button.",
    "modalOrder: 1 to 5 marks the contacts shown in the Emergency pop-up (top-bar button).",
    "placeholder: true shows a 'Placeholder' tag and turns the Call button off until you add a real number."
  ],
  "lastUpdated": "2026-12-15",
  "categories": [
    {
      "name": "National Helplines",
      "short": "National"
    },
    {
      "name": "Hospitals",
      "short": "Hospitals"
    },
    {
      "name": "Police",
      "short": "Police"
    },
    {
      "name": "Campus",
      "short": "Campus"
    },
    {
      "name": "Pharmacy",
      "short": "Pharmacy"
    },
    {
      "name": "Women and Child Safety",
      "short": "Women and Child"
    }
  ],
  "contacts": [
    {
      "id": "national-112",
      "name": "All-in-one Emergency",
      "category": "National Helplines",
      "phone": "112",
      "altPhones": [],
      "address": null,
      "distance": null,
      "open24x7": true,
      "mapLink": null,
      "note": "Police, fire and ambulance in one number",
      "alsoIn": [],
      "modalOrder": 1,
      "placeholder": false
    },
    {
      "id": "national-108",
      "name": "Ambulance",
      "category": "National Helplines",
      "phone": "108",
      "altPhones": [],
      "address": null,
      "distance": null,
      "open24x7": true,
      "mapLink": null,
      "note": "National ambulance service",
      "alsoIn": [
        "Hospitals"
      ],
      "modalOrder": 2,
      "placeholder": false
    },
    {
      "id": "national-100",
      "name": "Police",
      "category": "National Helplines",
      "phone": "100",
      "altPhones": [],
      "address": null,
      "distance": null,
      "open24x7": true,
      "mapLink": null,
      "note": "National police helpline",
      "alsoIn": [
        "Police"
      ],
      "modalOrder": 3,
      "placeholder": false
    },
    {
      "id": "national-101",
      "name": "Fire Brigade",
      "category": "National Helplines",
      "phone": "101",
      "altPhones": [
        "9922501478"
      ],
      "address": null,
      "distance": null,
      "open24x7": true,
      "mapLink": "https://www.google.com/maps/search/?api=1&query=Fire%20Brigade%20Rahatani",
      "note": "101 is the national number. 9922501478 is the Rahatani Fire Brigade.",
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "women-1091",
      "name": "Women Helpline",
      "category": "Women and Child Safety",
      "phone": "1091",
      "altPhones": [],
      "address": null,
      "distance": null,
      "open24x7": true,
      "mapLink": null,
      "note": "National women helpline",
      "alsoIn": [
        "National Helplines"
      ],
      "modalOrder": 5,
      "placeholder": false
    },
    {
      "id": "child-1098",
      "name": "Childline",
      "category": "Women and Child Safety",
      "phone": "1098",
      "altPhones": [],
      "address": null,
      "distance": null,
      "open24x7": true,
      "mapLink": null,
      "note": "National helpline for children in need of help",
      "alsoIn": [
        "National Helplines"
      ],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "campus-igi-ambulance",
      "name": "IGI Ambulance",
      "category": "Campus",
      "phone": "020-67103991",
      "altPhones": [
        "8459654518",
        "9595930784"
      ],
      "address": null,
      "distance": null,
      "open24x7": null,
      "mapLink": null,
      "note": "Campus ambulance",
      "alsoIn": [],
      "modalOrder": 4,
      "placeholder": false
    },
    {
      "id": "campus-security",
      "name": "[Campus security desk]",
      "category": "Campus",
      "phone": "0000000000",
      "altPhones": [],
      "address": null,
      "distance": null,
      "open24x7": null,
      "mapLink": null,
      "note": "Placeholder. Add the real security desk number.",
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": true
    },
    {
      "id": "campus-sarp-mitra",
      "name": "Sarp Mitra (Snake Catcher)",
      "category": "Campus",
      "phone": "9552802277",
      "altPhones": [
        "7350532729"
      ],
      "address": null,
      "distance": null,
      "open24x7": null,
      "mapLink": null,
      "note": "Snake rescue",
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "hospital-aditya-birla",
      "name": "Aditya Birla Hospital",
      "category": "Hospitals",
      "phone": "020-30717777",
      "altPhones": [
        "9881123033"
      ],
      "address": null,
      "distance": null,
      "open24x7": null,
      "mapLink": "https://www.google.com/maps/search/?api=1&query=Aditya%20Birla%20Hospital",
      "note": "Your sheet also lists '653', which may be an extension. Please verify.",
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "hospital-life-point",
      "name": "Life Point Hospital",
      "category": "Hospitals",
      "phone": "7447477993",
      "altPhones": [
        "9049000531"
      ],
      "address": "Wakad",
      "distance": null,
      "open24x7": null,
      "mapLink": "https://www.google.com/maps/search/?api=1&query=Life%20Point%20Hospital%20Wakad",
      "note": null,
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "hospital-golden-care",
      "name": "Golden Care Hospital",
      "category": "Hospitals",
      "phone": "7775002255",
      "altPhones": [],
      "address": "Wakad",
      "distance": null,
      "open24x7": null,
      "mapLink": "https://www.google.com/maps/search/?api=1&query=Golden%20Care%20Hospital%20Wakad",
      "note": null,
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "hospital-swarn",
      "name": "Swarn Hospital",
      "category": "Hospitals",
      "phone": "9359437647",
      "altPhones": [],
      "address": "Wakad",
      "distance": null,
      "open24x7": null,
      "mapLink": "https://www.google.com/maps/search/?api=1&query=Swarn%20Hospital%20Wakad",
      "note": null,
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "police-wakad-hinjewadi",
      "name": "Wakad & Hinjewadi Police",
      "category": "Police",
      "phone": "020-27261120",
      "altPhones": [
        "020-27261130"
      ],
      "address": "Wakad and Hinjewadi",
      "distance": null,
      "open24x7": null,
      "mapLink": "https://www.google.com/maps/search/?api=1&query=Wakad%20Police%20Station",
      "note": "Your sheet says '020-27261120 / 30'. The second number is assumed to be 020-27261130. Please verify.",
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "police-station-2",
      "name": "Police Station (name to confirm)",
      "category": "Police",
      "phone": "020-22934622",
      "altPhones": [],
      "address": null,
      "distance": null,
      "open24x7": null,
      "mapLink": null,
      "note": "Your sheet lists this number without a station name. Please add it.",
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": false
    },
    {
      "id": "pharmacy-placeholder",
      "name": "[Pharmacy name]",
      "category": "Pharmacy",
      "phone": "0000000000",
      "altPhones": [],
      "address": null,
      "distance": null,
      "open24x7": null,
      "mapLink": null,
      "note": "Placeholder. Add your nearest medical store here.",
      "alsoIn": [],
      "modalOrder": null,
      "placeholder": true
    }
  ]
};
