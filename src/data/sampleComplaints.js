// Sample Initial Complaints Dataset for UniFix 2.0 (Chitkara University)
export const initialComplaints = [
  {
    id: 1,
    studentName: "Aarav Sharma",
    studentEmail: "aarav.sharma@chitkara.edu.in",
    title: "Wi-Fi disconnecting frequently in Hostel Block 3",
    category: "Wi-Fi & Internet",
    location: "Hostel Block 3, 2nd Floor Corridor",
    priority: "High",
    department: "IT Support",
    description: "The access point (AP-HB3-2F) disconnects every 10 minutes and speeds drop below 1 Mbps during evening peak hours. Affects online assignments and lab portal access.",
    status: "In Progress",
    upvotes: 24,
    upvotedBy: ["priya.verma@chitkara.edu.in", "student@chitkara.edu.in"],
    date: "24 Feb 2025, 10:30 AM",
    timeline: [
      { status: "Pending", timestamp: "24 Feb 2025, 10:30 AM", note: "Ticket lodged by student.", actor: "Aarav Sharma" },
      { status: "Under Review", timestamp: "24 Feb 2025, 01:15 PM", note: "Forwarded to Network Operations Center (NOC).", actor: "Campus Admin" },
      { status: "In Progress", timestamp: "24 Feb 2025, 03:45 PM", note: "Firmware update scheduled for router AP-HB3-2F.", actor: "Er. Manpreet (IT)" }
    ]
  },
  {
    id: 2,
    studentName: "Priya Verma",
    studentEmail: "priya.verma@chitkara.edu.in",
    title: "Broken ceiling fan sparking in Galileo Block 304",
    category: "Electricity & Lights",
    location: "Galileo Block, Room 304 (Lecture Hall)",
    priority: "High",
    department: "Electrical Maintenance",
    description: "Ceiling fan #3 is wobbling violently, making a buzzing sound, and small sparks were observed near the regulator junction box.",
    status: "Pending",
    upvotes: 18,
    upvotedBy: ["aarav.sharma@chitkara.edu.in"],
    date: "24 Feb 2025, 09:15 AM",
    timeline: [
      { status: "Pending", timestamp: "24 Feb 2025, 09:15 AM", note: "Ticket created and prioritized due to electrical safety.", actor: "Priya Verma" }
    ]
  },
  {
    id: 3,
    studentName: "Rohan Gupta",
    studentEmail: "rohan.gupta@chitkara.edu.in",
    title: "Continuous water pipe leakage near Newton Block water cooler",
    category: "Water Leakage",
    location: "Newton Block A, Ground Floor Near Water Cooler",
    priority: "High",
    department: "Plumbing & Sanitation",
    description: "Water valve inlet pipe is broken and leaking continuously. Water pooling on the tile floor creates a severe slipping hazard near the stairs.",
    status: "In Progress",
    upvotes: 31,
    upvotedBy: ["student@chitkara.edu.in", "ananya.patel@chitkara.edu.in"],
    date: "23 Feb 2025, 02:45 PM",
    timeline: [
      { status: "Pending", timestamp: "23 Feb 2025, 02:45 PM", note: "Issue lodged with high priority alert.", actor: "Rohan Gupta" },
      { status: "Under Review", timestamp: "23 Feb 2025, 03:10 PM", note: "Estate office verified slipping hazard.", actor: "Estate Care Officer" },
      { status: "In Progress", timestamp: "23 Feb 2025, 04:00 PM", note: "Plumber deployed with replacement gasket and pipe joint.", actor: "Plumbing Team" }
    ]
  },
  {
    id: 4,
    studentName: "Ananya Patel",
    studentEmail: "ananya.patel@chitkara.edu.in",
    title: "Sanitation and tap clogging in Turing Block 1st floor",
    category: "Cleanliness & Sanitation",
    location: "Turing Block, 1st Floor East Wing Washroom",
    priority: "Medium",
    department: "Plumbing & Sanitation",
    description: "Washroom taps are clogged with limescale, and regular daily sanitation has not been completed today.",
    status: "Resolved",
    upvotes: 12,
    upvotedBy: [],
    date: "22 Feb 2025, 11:20 AM",
    timeline: [
      { status: "Pending", timestamp: "22 Feb 2025, 11:20 AM", note: "Reported by student.", actor: "Ananya Patel" },
      { status: "In Progress", timestamp: "22 Feb 2025, 01:00 PM", note: "Deep cleaning crew assigned.", actor: "Sanitation Supervisor" },
      { status: "Resolved", timestamp: "22 Feb 2025, 04:30 PM", note: "Taps unclogged and full sanitization completed.", actor: "Sanitation Supervisor" }
    ]
  },
  {
    id: 5,
    studentName: "Kabir Singh",
    studentEmail: "kabir.singh@chitkara.edu.in",
    title: "Damaged classroom chairs with exposed screws",
    category: "Furniture & Classrooms",
    location: "Tesla Block, LH-201",
    priority: "Medium",
    department: "General Maintenance",
    description: "Row 4 desk chairs have cracked wooden armrests and exposed screws that caught a student's sweater.",
    status: "Pending",
    upvotes: 8,
    upvotedBy: [],
    date: "23 Feb 2025, 04:10 PM",
    timeline: [
      { status: "Pending", timestamp: "23 Feb 2025, 04:10 PM", note: "Reported by Kabir Singh.", actor: "Kabir Singh" }
    ]
  },
  {
    id: 6,
    studentName: "Simran Kaur",
    studentEmail: "simran.kaur@chitkara.edu.in",
    title: "Dark pathway: streetlights out between Library and Food Court",
    category: "Electricity & Lights",
    location: "Campus Central Pathway, Library to Food Court",
    priority: "High",
    department: "Electrical Maintenance",
    description: "Two consecutive LED pole lamps are out at night, making the walkway very dark and unsafe for students returning from the library.",
    status: "Under Review",
    upvotes: 42,
    upvotedBy: ["aarav.sharma@chitkara.edu.in", "student@chitkara.edu.in"],
    date: "21 Feb 2025, 08:30 PM",
    timeline: [
      { status: "Pending", timestamp: "21 Feb 2025, 08:30 PM", note: "Reported by Simran Kaur.", actor: "Simran Kaur" },
      { status: "Under Review", timestamp: "22 Feb 2025, 09:00 AM", note: "Security staff confirmed dark pathway. Work order drafted.", actor: "Campus Security Desk" }
    ]
  },
  {
    id: 7,
    studentName: "Vikram Malhotra",
    studentEmail: "vikram.malhotra@chitkara.edu.in",
    title: "AC unit blowing warm air in Computer Lab 4",
    category: "Hostel Maintenance",
    location: "Edison Block, Computer Lab 4",
    priority: "Medium",
    department: "Hostel Facilities",
    description: "Split AC unit #2 compressor isn't kicking on, resulting in high temperatures during practical exams.",
    status: "In Progress",
    upvotes: 15,
    upvotedBy: [],
    date: "24 Feb 2025, 11:00 AM",
    timeline: [
      { status: "Pending", timestamp: "24 Feb 2025, 11:00 AM", note: "Reported by student Vikram Malhotra.", actor: "Vikram Malhotra" },
      { status: "In Progress", timestamp: "24 Feb 2025, 01:30 PM", note: "HVAC technician refilling refrigerant.", actor: "HVAC Unit" }
    ]
  },
  {
    id: 8,
    studentName: "Neha Joshi",
    studentEmail: "neha.joshi@chitkara.edu.in",
    title: "Water dispenser 20L bottle empty in Central Library",
    category: "Water Leakage",
    location: "Central Library, 2nd Floor Reading Room",
    priority: "Low",
    department: "Plumbing & Sanitation",
    description: "Drinking water dispenser has been empty for several hours. Students studying for exams have to walk to ground floor.",
    status: "Resolved",
    upvotes: 11,
    upvotedBy: [],
    date: "20 Feb 2025, 03:00 PM",
    timeline: [
      { status: "Pending", timestamp: "20 Feb 2025, 03:00 PM", note: "Logged by Neha Joshi.", actor: "Neha Joshi" },
      { status: "Resolved", timestamp: "20 Feb 2025, 03:45 PM", note: "Fresh RO water can placed by library support.", actor: "Library Caretaker" }
    ]
  }
];

export const campusAnnouncements = [
  {
    id: 1,
    title: "Scheduled Wi-Fi Maintenance & Upgrades",
    date: "Today, 11:00 PM - 02:00 AM",
    description: "Network backbone in Newton and Turing blocks will undergo optic fiber maintenance. Minor interruptions expected.",
    type: "info"
  },
  {
    id: 2,
    title: "Rapid Response Unit Activated for Water Safety",
    date: "23 Feb 2025",
    description: "Plumbing teams have inspected 42 water stations across campus blocks following student reports.",
    type: "success"
  },
  {
    id: 3,
    title: "Hostel Air Cooler & Fan Inspections",
    date: "21 Feb 2025",
    description: "Electrical audit across all hostel rooms begins Monday. Please keep rooms accessible for verified technicians.",
    type: "warning"
  }
];
