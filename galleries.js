// ============================================================================
// BEYOND VIEWS — R2 PHOTO GALLERIES & HERO CONFIGURATION
// Bucket custom domain: https://media.beyondviews.co.uk
//
// HOW TO ADD YOUR R2 PHOTOS:
// 1. Upload web-sized photos (e.g. 2048px wide JPG/WebP) into a folder in your
//    Cloudflare R2 bucket `beyondviews`, such as `mauritius-2026/01.jpg`.
// 2. Add or edit an entry in GALLERIES below with the folder path and filenames.
// 3. Optionally set HERO_CONFIG.imageUrl to any R2 photo URL for a custom hero!
// ============================================================================

var MEDIA_BASE = "https://media.beyondviews.co.uk";

var HERO_CONFIG = {
  eyebrow: "4K Travel Films · Driving Timelapses · Wildlife & Photography",
  title: "Beyond the Ordinary View",
  subtitle: "From 5.3K coastal road trips across Mauritius and snowy sleigh rides in the Tatra Mountains to volcanic Lanzarote waves, steam trains, and Norfolk night skies.",
  featuredVideoId: "OyPZyYy5a1c",
  featuredVideoLabel: "Watch Featured Film: Mauritius 127 km Grand Tour (5.3K)",
  // Optional: replace "" with "https://media.beyondviews.co.uk/mauritius-2026/hero.jpg" once uploaded
  heroImageUrl: ""
};

var GALLERIES = [
  {
    id: "mauritius-2026",
    hub: "mauritius",
    title: "Mauritius — Lagoons, Coast & Île au Phare",
    location: "Mauritius",
    date: "2025 – 2026",
    description: "Turquoise lagoons at Pereybere and Mont Choisy, coastal roads after tropical rainstorms, and the abandoned lighthouse island.",
    folder: "mauritius-2026",
    coverYtId: "3XPHjM-iFZM",
    // Add your uploaded R2 filenames here, e.g. ["01.jpg", "02.jpg", "03.jpg"]
    // Or objects with captions: [{ file: "01.jpg", caption: "Pereybere Beach at golden hour" }]
    photos: []
  },
  {
    id: "poland-2026",
    hub: "poland",
    title: "Zakopane & Tatra Mountains in Winter",
    location: "Poland",
    date: "February – March 2026",
    description: "Snow-covered pine forests, horse-drawn sleigh trails, and hiking Kościeliska Valley in the High Tatras.",
    folder: "poland-2026",
    coverYtId: "LUJ-C8uyMBg",
    photos: []
  },
  {
    id: "lanzarote-2024",
    hub: "lanzarote",
    title: "Lanzarote — Volcanic Roads & Atlantic Swell",
    location: "Canary Islands, Spain",
    date: "2022 – 2024",
    description: "Driving the Timanfaya LZ-67 lava fields, giant Atlantic rollers at Tenesar and La Santa, and underwater GoPro rockpools.",
    folder: "lanzarote",
    coverYtId: "2IGE8ttM3ZQ",
    photos: []
  },
  {
    id: "turkey-2025",
    hub: "turkey",
    title: "Ephesus, Göcek & Fethiye Coast",
    location: "Turkey",
    date: "May 2025",
    description: "Mountain drives from Selçuk to the Turquoise Coast, thermal river mud baths in Dalaman, and Mediterranean starry skies.",
    folder: "turkey-2025",
    coverYtId: "a252D54bFkw",
    photos: []
  },
  {
    id: "black-forest-2024",
    hub: "europe-roadtrips",
    title: "Black Forest & Cross-Channel Road Trip",
    location: "Germany, France & Belgium",
    date: "October 2024",
    description: "1,500+ miles across Europe: Weilburg river valleys, Titisee, Menzenschwander waterfalls, and Germany's longest single-loop cable car.",
    folder: "black-forest-2024",
    coverYtId: "kiiV_P4uNvI",
    photos: []
  },
  {
    id: "uk-wildlife-sky",
    hub: "wildlife-nightsky",
    title: "Norfolk Night Skies, Wildlife & Ragdoll Cats",
    location: "Norfolk & Great Britain",
    date: "2020 – 2026",
    description: "Aurora Borealis displays over Grimston, Perseid meteor star trails, garden hedgehogs, nesting blue tits, and Smartie & Mittens.",
    folder: "wildlife-nightsky",
    coverYtId: "ZTws_YlVYE8",
    photos: []
  }
];
