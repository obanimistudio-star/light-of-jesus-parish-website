const events = [
  {
    id: 5,
    title: "Crossover Service 2026–2027",
    date: "31 December 2026",
    time: "9:30 PM (UK time)",
    startsAt: "2026-12-31T21:30:00Z",
    // Retain the overnight announcement into New Year's Day; not a service end time.
    displayUntil: "2027-01-01T06:00:00Z",
    type: "Special Service",
    location: "Millennium Hall, Church Street, Purton, Swindon SN5 4DT",
    description: "You are all welcome to cross over with us into 2027! Join us for prayer, thanksgiving and worship with VSE Shina Akomolafe, Shepherd in Charge.",
    priority: "Important",
    flyer: "flyers/crossover-2026-12-31.jpeg",
    flyerAlt: "Crossover Service 2026–2027, Thursday 31 December 2026, 9:30 PM, Millennium Hall, Church Street, Purton, Swindon SN5 4DT. VSE Shina Akomolafe, Shepherd in Charge. Everyone welcome.",
    flyerWidth: 832,
    flyerHeight: 1248,
  },
  {
    id: 4,
    title: "Sunday Thanksgiving Service",
    date: "20 September 2026",
    time: "10:00 AM",
    type: "Sunday Worship",
    location: "Millennium Hall, Church St, Purton, Swindon SN5 4DT",
    description:
      "Join us for Sunday Thanksgiving Service at The Light of Jesus Parish.",
    hymns: [
      "541 — Mo ti sina sinu ese",
      "384 — E je ka f’ope fun baba",
      "239 — Ojo emi mimo yi o ro",
      "289 — Aye ekun f’ayo",
      "623 — Wo ise na ti o pe mi si",
      "612 — Ijinle ise l’oluwa ran",
      "429 — Ma sise lo mase wa isinmi",
    ],
    lessons: [
      "Numbers 11:10–26",
      "1 Corinthians 12:1–14",
    ],
    priority: "Important",
  },


  {
    id: 1,
    title: "Regular Choir Practice",
    date: "29 August 2026",
    time: "2:00 PM",
    type: "Rehearsal",
    location: "Choir Meeting Room",
    description: "Our regular Saturday choir rehearsal and fellowship.",
    priority: "Important",
  },

  {
    id: 2,
    title: "Choir Rehearsal",
    date: "5 September 2026",
    time: "2:00 PM",
    type: "Rehearsal",
    location: "Choir Meeting Room",
    description:
      "Regular Saturday choir rehearsal. All choir members are encouraged to join promptly.",
    priority: "Important",
  },

  {
    id: 3,
    title: "Previous Choir Rehearsal",
    date: "22 August 2026",
    time: "2:00 PM",
    type: "Rehearsal",
    location: "Choir Meeting Room",
    description: "This rehearsal has been completed.",
    priority: "General",
  },
];

export default events;
